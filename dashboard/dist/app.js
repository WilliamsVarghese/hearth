(()=>{var n1=Object.create;var P0=Object.defineProperty;var i1=Object.getOwnPropertyDescriptor;var s1=Object.getOwnPropertyNames;var r1=Object.getPrototypeOf,o1=Object.prototype.hasOwnProperty;var Ui=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var l1=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of s1(e))!o1.call(t,i)&&i!==a&&P0(t,i,{get:()=>e[i],enumerable:!(n=i1(e,i))||n.enumerable});return t};var vc=(t,e,a)=>(a=t!=null?n1(r1(t)):{},l1(e||!t||!t.__esModule?P0(a,"default",{value:t,enumerable:!0}):a,t));var W0=Ui(Oe=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rp=Symbol.for("react.transitional.element"),u1=Symbol.for("react.portal"),c1=Symbol.for("react.fragment"),f1=Symbol.for("react.strict_mode"),d1=Symbol.for("react.profiler"),h1=Symbol.for("react.consumer"),p1=Symbol.for("react.context"),m1=Symbol.for("react.forward_ref"),g1=Symbol.for("react.suspense"),x1=Symbol.for("react.memo"),F0=Symbol.for("react.lazy"),_1=Symbol.for("react.activity"),y1=Symbol.for("react.view_transition"),U0=Symbol.iterator;function v1(t){return t===null||typeof t!="object"?null:(t=U0&&t[U0]||t["@@iterator"],typeof t=="function"?t:null)}var z0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},k0=Object.assign,H0={};function wr(t,e,a){this.props=t,this.context=e,this.refs=H0,this.updater=a||z0}wr.prototype.isReactComponent={};wr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};wr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function V0(){}V0.prototype=wr.prototype;function op(t,e,a){this.props=t,this.context=e,this.refs=H0,this.updater=a||z0}var lp=op.prototype=new V0;lp.constructor=op;k0(lp,wr.prototype);lp.isPureReactComponent=!0;var O0=Array.isArray;function sp(){}var yt={H:null,A:null,T:null,S:null},G0=Object.prototype.hasOwnProperty;function up(t,e,a){var n=a.ref;return{$$typeof:rp,type:t,key:e,ref:n!==void 0?n:null,props:a}}function S1(t,e){return up(t.type,e,t.props)}function cp(t){return typeof t=="object"&&t!==null&&t.$$typeof===rp}function M1(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var N0=/\/+/g;function ip(t,e){return typeof t=="object"&&t!==null&&t.key!=null?M1(""+t.key):e.toString(36)}function b1(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(sp,sp):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Er(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case rp:case u1:r=!0;break;case F0:return r=t._init,Er(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+ip(t,0):n,O0(i)?(a="",r!=null&&(a=r.replace(N0,"$&/")+"/"),Er(i,e,a,"",function(u){return u})):i!=null&&(cp(i)&&(i=S1(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(N0,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(O0(t))for(var l=0;l<t.length;l++)n=t[l],s=o+ip(n,l),r+=Er(n,e,a,s,i);else if(l=v1(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+ip(n,l++),r+=Er(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return Er(b1(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function Sc(t,e,a){if(t==null)return t;var n=[],i=0;return Er(t,n,"","",function(s){return e.call(a,s,i++)}),n}function C1(t){if(t._status===-1){var e=t._result,a=e();a.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var B0=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function q0(t){var e=yt.T,a={};a.types=e!==null?e.types:null,yt.T=a;try{var n=t(),i=yt.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(sp,B0)}catch(s){B0(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),yt.T=e}}function X0(t){var e=yt.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else q0(X0.bind(null,t))}var T1={map:Sc,forEach:function(t,e,a){Sc(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Sc(t,function(){e++}),e},toArray:function(t){return Sc(t,function(e){return e})||[]},only:function(t){if(!cp(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Oe.Activity=_1;Oe.Children=T1;Oe.Component=wr;Oe.Fragment=c1;Oe.Profiler=d1;Oe.PureComponent=op;Oe.StrictMode=f1;Oe.Suspense=g1;Oe.ViewTransition=y1;Oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=yt;Oe.__COMPILER_RUNTIME={__proto__:null,c:function(t){return yt.H.useMemoCache(t)}};Oe.addTransitionType=X0;Oe.cache=function(t){return function(){return t.apply(null,arguments)}};Oe.cacheSignal=function(){return null};Oe.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=k0({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!G0.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return up(t.type,i,n)};Oe.createContext=function(t){return t={$$typeof:p1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:h1,_context:t},t};Oe.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)G0.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return up(t,s,i)};Oe.createRef=function(){return{current:null}};Oe.forwardRef=function(t){return{$$typeof:m1,render:t}};Oe.isValidElement=cp;Oe.lazy=function(t){return{$$typeof:F0,_payload:{_status:-1,_result:t},_init:C1}};Oe.memo=function(t,e){return{$$typeof:x1,type:t,compare:e===void 0?null:e}};Oe.startTransition=q0;Oe.unstable_useCacheRefresh=function(){return yt.H.useCacheRefresh()};Oe.use=function(t){return yt.H.use(t)};Oe.useActionState=function(t,e,a){return yt.H.useActionState(t,e,a)};Oe.useCallback=function(t,e){return yt.H.useCallback(t,e)};Oe.useContext=function(t){return yt.H.useContext(t)};Oe.useDebugValue=function(){};Oe.useDeferredValue=function(t,e){return yt.H.useDeferredValue(t,e)};Oe.useEffect=function(t,e){return yt.H.useEffect(t,e)};Oe.useEffectEvent=function(t){return yt.H.useEffectEvent(t)};Oe.useId=function(){return yt.H.useId()};Oe.useImperativeHandle=function(t,e,a){return yt.H.useImperativeHandle(t,e,a)};Oe.useInsertionEffect=function(t,e){return yt.H.useInsertionEffect(t,e)};Oe.useLayoutEffect=function(t,e){return yt.H.useLayoutEffect(t,e)};Oe.useMemo=function(t,e){return yt.H.useMemo(t,e)};Oe.useOptimistic=function(t,e){return yt.H.useOptimistic(t,e)};Oe.useReducer=function(t,e,a){return yt.H.useReducer(t,e,a)};Oe.useRef=function(t){return yt.H.useRef(t)};Oe.useState=function(t){return yt.H.useState(t)};Oe.useSyncExternalStore=function(t,e,a){return yt.H.useSyncExternalStore(t,e,a)};Oe.useTransition=function(){return yt.H.useTransition()};Oe.version="19.3.1"});var Ir=Ui((JD,Y0)=>{"use strict";Y0.exports=W0()});var n_=Ui(At=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function pp(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<Mc(i,e))t[n]=e,t[a]=i,a=n;else break e}}function Bn(t){return t.length===0?null:t[0]}function Cc(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>Mc(o,a))l<i&&0>Mc(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>Mc(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function Mc(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}At.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Z0=performance,At.unstable_now=function(){return Z0.now()}):(fp=Date,K0=fp.now(),At.unstable_now=function(){return fp.now()-K0});var Z0,fp,K0,oi=[],Oi=[],L1=1,sn=null,fa=3,mp=!1,cl=!1,fl=!1,gp=!1,j0=typeof setTimeout=="function"?setTimeout:null,$0=typeof clearTimeout=="function"?clearTimeout:null,J0=typeof setImmediate<"u"?setImmediate:null;function bc(t){for(var e=Bn(Oi);e!==null;){if(e.callback===null)Cc(Oi);else if(e.startTime<=t)Cc(Oi),e.sortIndex=e.expirationTime,pp(oi,e);else break;e=Bn(Oi)}}function xp(t){if(fl=!1,bc(t),!cl)if(Bn(oi)!==null)cl=!0,Dr||(Dr=!0,Rr());else{var e=Bn(Oi);e!==null&&_p(xp,e.startTime-t)}}var Dr=!1,dl=-1,e_=5,t_=-1;function a_(){return gp?!0:!(At.unstable_now()-t_<e_)}function dp(){if(gp=!1,Dr){var t=At.unstable_now();t_=t;var e=!0;try{e:{cl=!1,fl&&(fl=!1,$0(dl),dl=-1),mp=!0;var a=fa;try{t:{for(bc(t),sn=Bn(oi);sn!==null&&!(sn.expirationTime>t&&a_());){var n=sn.callback;if(typeof n=="function"){sn.callback=null,fa=sn.priorityLevel;var i=n(sn.expirationTime<=t);if(t=At.unstable_now(),typeof i=="function"){sn.callback=i,bc(t),e=!0;break t}sn===Bn(oi)&&Cc(oi),bc(t)}else Cc(oi);sn=Bn(oi)}if(sn!==null)e=!0;else{var s=Bn(Oi);s!==null&&_p(xp,s.startTime-t),e=!1}}break e}finally{sn=null,fa=a,mp=!1}e=void 0}}finally{e?Rr():Dr=!1}}}var Rr;typeof J0=="function"?Rr=function(){J0(dp)}:typeof MessageChannel<"u"?(hp=new MessageChannel,Q0=hp.port2,hp.port1.onmessage=dp,Rr=function(){Q0.postMessage(null)}):Rr=function(){j0(dp,0)};var hp,Q0;function _p(t,e){dl=j0(function(){t(At.unstable_now())},e)}At.unstable_IdlePriority=5;At.unstable_ImmediatePriority=1;At.unstable_LowPriority=4;At.unstable_NormalPriority=3;At.unstable_Profiling=null;At.unstable_UserBlockingPriority=2;At.unstable_cancelCallback=function(t){t.callback=null};At.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):e_=0<t?Math.floor(1e3/t):5};At.unstable_getCurrentPriorityLevel=function(){return fa};At.unstable_next=function(t){switch(fa){case 1:case 2:case 3:var e=3;break;default:e=fa}var a=fa;fa=e;try{return t()}finally{fa=a}};At.unstable_requestPaint=function(){gp=!0};At.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=fa;fa=t;try{return e()}finally{fa=a}};At.unstable_scheduleCallback=function(t,e,a){var n=At.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:L1++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,pp(Oi,t),Bn(oi)===null&&t===Bn(Oi)&&(fl?($0(dl),dl=-1):fl=!0,_p(xp,a-n))):(t.sortIndex=i,pp(oi,t),cl||mp||(cl=!0,Dr||(Dr=!0,Rr()))),t};At.unstable_shouldYield=a_;At.unstable_wrapCallback=function(t){var e=fa;return function(){var a=fa;fa=e;try{return t.apply(this,arguments)}finally{fa=a}}}});var s_=Ui((jD,i_)=>{"use strict";i_.exports=n_()});var l_=Ui(da=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A1=Ir();function o_(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ni(){}var ya={d:{f:Ni,r:function(){throw Error(o_(522))},D:Ni,C:Ni,L:Ni,m:Ni,X:Ni,S:Ni,M:Ni},p:0,findDOMNode:null},E1=Symbol.for("react.portal"),w1=Symbol.for("react.recoverable"),r_=Symbol.for("react.optimistic_key");function I1(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:E1,key:n==null?null:n===r_?r_:""+n,children:t,containerInfo:e,implementation:a}}var hl=A1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Tc(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}da.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ya;da.browser=function(t){return{$$typeof:w1,_reason:t}};da.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(o_(299));return I1(t,e,null,a)};da.flushSync=function(t){var e=hl.T,a=ya.p;try{if(hl.T=null,ya.p=2,t)return t()}finally{hl.T=e,ya.p=a,ya.d.f()}};da.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,ya.d.C(t,e))};da.prefetchDNS=function(t){typeof t=="string"&&ya.d.D(t)};da.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=Tc(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?ya.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&ya.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};da.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=Tc(e.as,e.crossOrigin);ya.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&ya.d.M(t)};da.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=Tc(a,e.crossOrigin);ya.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};da.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=Tc(e.as,e.crossOrigin);ya.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else ya.d.m(t)};da.requestFormReset=function(t){ya.d.r(t)};da.unstable_batchedUpdates=function(t,e){return t(e)};da.useFormState=function(t,e,a){return hl.H.useFormState(t,e,a)};da.useFormStatus=function(){return hl.H.useHostTransitionStatus()};da.version="19.3.1"});var f_=Ui((eP,c_)=>{"use strict";function u_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u_)}catch(t){console.error(t)}}u_(),c_.exports=l_()});var QM=Ui(od=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wt=s_(),Jy=Ir(),R1=f_();function Y(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Qy(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function eu(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function jy(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function $y(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function d_(t){if(eu(t)!==t)throw Error(Y(188))}function D1(t){var e=t.alternate;if(!e){if(e=eu(t),e===null)throw Error(Y(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return d_(i),t;if(s===n)return d_(i),e;s=s.sibling}throw Error(Y(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(Y(189))}}if(a.alternate!==n)throw Error(Y(190))}if(a.tag!==3)throw Error(Y(188));return a.stateNode.current===a?t:e}function ev(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=ev(t),e!==null)return e;t=t.sibling}return null}function Pa(t,e,a,n,i,s){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,n,i,s)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&Pa(t.child,e,a,n,i,s))return!0;t=t.sibling}return!1}function $s(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function h_(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function tv(t){var e=[null,null],a=$s(t);return a===null||av(e,t,a.child,{foundSelf:!1}),e}function av(t,e,a,n){for(;a!==null;){if(a===e)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&av(t,e,a.child,n))return!0;a=a.sibling}return!1}function Xt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(Y(559))}}var zr=null,Jp=null;function P1(t,e,a){return t===a?!0:t===e?(zr=t,!0):!1}function U1(t,e,a){return t===a?(Jp=t,!1):t===e?(Jp!==null&&(zr=t),!0):!1}function p_(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Qp(t,e,a){for(var n=0,i=t;i;i=a(i))n++;i=0;for(var s=e;s;s=a(s))i++;for(;0<n-i;)t=a(t),n--;for(;0<i-n;)e=a(e),i--;for(;n--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var xt=Object.assign,O1=Symbol.for("react.element"),Lc=Symbol.for("react.transitional.element"),vl=Symbol.for("react.portal"),kr=Symbol.for("react.fragment"),nv=Symbol.for("react.strict_mode"),jp=Symbol.for("react.profiler"),iv=Symbol.for("react.consumer"),Gn=Symbol.for("react.context"),og=Symbol.for("react.forward_ref"),$p=Symbol.for("react.suspense"),em=Symbol.for("react.suspense_list"),lg=Symbol.for("react.memo"),ki=Symbol.for("react.lazy");Symbol.for("react.scope");var tm=Symbol.for("react.activity"),N1=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var B1=Symbol.for("react.memo_cache_sentinel"),am=Symbol.for("react.view_transition"),F1=Symbol.for("react.recoverable"),m_=Symbol.iterator;function pl(t){return t===null||typeof t!="object"?null:(t=m_&&t[m_]||t["@@iterator"],typeof t=="function"?t:null)}var z1=Symbol.for("react.client.reference");function nm(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===z1?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case kr:return"Fragment";case jp:return"Profiler";case nv:return"StrictMode";case $p:return"Suspense";case em:return"SuspenseList";case tm:return"Activity";case am:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case vl:return"Portal";case Gn:return t.displayName||"Context";case iv:return(t._context.displayName||"Context")+".Consumer";case og:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case lg:return e=t.displayName||null,e!==null?e:nm(t.type)||"Memo";case ki:e=t._payload,t=t._init;try{return nm(t(e))}catch{}}return null}var Sl=Array.isArray,Ie=Jy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,at=R1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ks={pending:!1,data:null,method:null,action:null},im=[],Hr=-1;function Jn(t){return{current:t}}function sa(t){0>Hr||(t.current=im[Hr],im[Hr]=null,Hr--)}function Mt(t,e){Hr++,im[Hr]=t.current,t.current=e}var Yn=Jn(null),Fl=Jn(null),Ki=Jn(null),hf=Jn(null);function pf(t,e){switch(Mt(Ki,e),Mt(Fl,t),Mt(Yn,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?wy(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=wy(e),t=LM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}sa(Yn),Mt(Yn,t)}function oo(){sa(Yn),sa(Fl),sa(Ki)}function sm(t){var e=t.memoizedState;e!==null&&(_o._currentValue=e.memoizedState,Mt(hf,t)),e=Yn.current;var a=LM(e,t.type);e!==a&&(Mt(Fl,t),Mt(Yn,a))}function mf(t){Fl.current===t&&(sa(Yn),sa(Fl)),hf.current===t&&(sa(hf),_o._currentValue=ks)}var yp,g_;function Fi(t){if(yp===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);yp=e&&e[1]||"",g_=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yp+t+g_}var vp=!1;function Sp(t,e){if(!t||vp)return"";vp=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(x){var d=x}Reflect.construct(t,[],h)}else{try{h.call()}catch(x){d=x}h=!1;try{var p=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),h=!0,new t}finally{h&&(p!==void 0?Object.defineProperty(t.prototype,"props",p):delete t.prototype.props)}}}else{try{throw Error()}catch(x){d=x}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(x){if(x&&d&&typeof x.stack=="string")return[x.stack,d.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var f=`
`+l[n].replace(" at new "," at ");return t.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",t.displayName)),f}while(1<=n&&0<=i);break}}}finally{vp=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Fi(a):""}function k1(t,e){switch(t.tag){case 26:case 27:case 5:return Fi(t.type);case 16:return Fi("Lazy");case 13:return t.child!==e&&e!==null?Fi("Suspense Fallback"):Fi("Suspense");case 19:return Fi("SuspenseList");case 0:case 15:return Sp(t.type,!1);case 11:return Sp(t.type.render,!1);case 1:return Sp(t.type,!0);case 31:return Fi("Activity");case 30:return Fi("ViewTransition");default:return""}}function x_(t){try{var e="",a=null;do e+=k1(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var rm=Object.prototype.hasOwnProperty,ug=Wt.unstable_scheduleCallback,Mp=Wt.unstable_cancelCallback,H1=Wt.unstable_shouldYield,V1=Wt.unstable_requestPaint,qa=Wt.unstable_now,G1=Wt.unstable_getCurrentPriorityLevel,sv=Wt.unstable_ImmediatePriority,rv=Wt.unstable_UserBlockingPriority,gf=Wt.unstable_NormalPriority,q1=Wt.unstable_LowPriority,ov=Wt.unstable_IdlePriority,X1=Wt.log,W1=Wt.unstable_setDisableYieldValue,tu=null,Xa=null;function Gi(t){if(typeof X1=="function"&&W1(t),Xa&&typeof Xa.setStrictMode=="function")try{Xa.setStrictMode(tu,t)}catch{}}var Wa=Math.clz32?Math.clz32:K1,Y1=Math.log,Z1=Math.LN2;function K1(t){return t>>>=0,t===0?32:31-(Y1(t)/Z1|0)|0}var Ac=256,Ec=262144,wc=4194304;function Os(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Vf(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=Os(n):(r&=o,r!==0?i=Os(r):a||(a=o&~t,a!==0&&(i=Os(a))))):(o=n&~s,o!==0?i=Os(o):r!==0?i=Os(r):a||(a=n&~t,a!==0&&(i=Os(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function au(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function lv(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var n=31-Wa(a),i=1<<n;e|=t[n],a&=~i}return e}function J1(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uv(){var t=wc;return wc<<=1,(wc&62914560)===0&&(wc=4194304),t}function bp(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function nu(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Q1(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var f=31-Wa(a),h=1<<f;o[f]=0,l[f]=-1;var d=u[f];if(d!==null)for(u[f]=null,f=0;f<d.length;f++){var p=d[f];p!==null&&(p.lane&=-536870913)}a&=~h}n!==0&&cv(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function cv(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Wa(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function fv(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-Wa(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function dv(t,e){var a=e&-e;return a=(a&42)!==0?1:cg(a),(a&(t.suspendedLanes|e))!==0?0:a}function cg(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function fg(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function hv(){var t=at.p;return t!==0?t:(t=window.event,t===void 0?32:ZM(t.type))}function __(t,e){var a=at.p;try{return at.p=t,e()}finally{at.p=a}}var vi=Math.random().toString(36).slice(2),na="__reactFiber$"+vi,Ua="__reactProps$"+vi,So="__reactContainer$"+vi,y_="__reactEvents$"+vi,j1="__reactListeners$"+vi,$1="__reactHandles$"+vi,v_="__reactResources$"+vi,iu="__reactMarker$"+vi,xf="__reactLoad$"+vi;function Gf(t){delete t[na],delete t[Ua],delete t[j1],delete t[$1]}function Fs(t){var e;if(e=t[na])return e;for(var a=t.parentNode;a;){if(e=a[So]||a[na]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=By(t);t!==null;){if(a=t[na])return a;t=By(t)}return e}t=a,a=t.parentNode}return null}function Mo(t){if(t=t[na]||t[So]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Ml(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(Y(33))}function Qr(t){var e=t[v_];return e||(e=t[v_]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function $t(t){t[iu]=!0}function pv(t){t[xf]=void 0}var mv=new Set,gv={};function er(t,e){lo(t,e),lo(t+"Capture",e)}function lo(t,e){for(gv[t]=e,t=0;t<e.length;t++)mv.add(e[t])}var eT=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),S_={},M_={};function tT(t){return rm.call(M_,t)?!0:rm.call(S_,t)?!1:eT.test(t)?M_[t]=!0:(S_[t]=!0,!1)}var et=!1;function b_(){var t=et;return et=!1,t}function Yc(t,e,a){if(tT(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function Ic(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function li(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,n)}}function ka(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function xv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function aT(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function om(t){if(!t._valueTracker){var e=xv(t)?"checked":"value";t._valueTracker=aT(t,e,""+t[e])}}function _v(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=xv(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}var nT=/[\n"\\]/g;function cn(t){return t.replace(nT,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function lm(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+ka(e)):t.value!==""+ka(e)&&(t.value=""+ka(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?r==="number"&&t.value==e?Cp(t,ka(t.value)):Cp(t,ka(e)):a!=null?Cp(t,ka(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+ka(o):t.removeAttribute("name")}function yv(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){om(t);return}a=a!=null?""+ka(a):"",e=e!=null?""+ka(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),om(t)}function Cp(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function jr(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+ka(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function vv(t,e,a){if(e!=null&&(e=""+ka(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+ka(a):""}function Sv(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(Y(92));if(Sl(n)){if(1<n.length)throw Error(Y(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=ka(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),om(t)}function uo(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var iT=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function C_(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||iT.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function Mv(t,e,a){if(e!=null&&typeof e!="object")throw Error(Y(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="",et=!0);for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&(C_(t,i,n),et=!0)}else for(var s in e)e.hasOwnProperty(s)&&C_(t,s,e[s])}function dg(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var sT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),rT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zc(t){return rT.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function qn(){}var um=null;function hg(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Vr=null,$r=null;function T_(t){var e=Mo(t);if(e&&(t=e.stateNode)){var a=t[Ua]||null;e:switch(t=e.stateNode,e.type){case"input":if(lm(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+cn(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[Ua]||null;if(!i)throw Error(Y(90));lm(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&_v(n)}break e;case"textarea":vv(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&jr(t,!!a.multiple,e,!1)}}}var Tp=!1;function bv(t,e,a){if(Tp)return t(e,a);Tp=!0;try{var n=t(e);return n}finally{if(Tp=!1,(Vr!==null||$r!==null)&&(nd(),Vr&&(e=Vr,t=$r,$r=Vr=null,T_(e),t)))for(e=0;e<t.length;e++)T_(t[e])}}function zl(t,e){var a=t.stateNode;if(a===null)return null;var n=a[Ua]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(Y(231,e,typeof a));return a}var pi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),cm=!1;if(pi)try{Pr={},Object.defineProperty(Pr,"passive",{get:function(){cm=!0}}),window.addEventListener("test",Pr,Pr),window.removeEventListener("test",Pr,Pr)}catch{cm=!1}var Pr,qi=null,pg=null,Kc=null;function Cv(){if(Kc)return Kc;var t,e=pg,a=e.length,n,i="value"in qi?qi.value:qi.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return Kc=i.slice(t,1<n?1-n:void 0)}function Jc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Rc(){return!0}function L_(){return!1}function ba(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Rc:L_,this.isPropagationStopped=L_,this}return xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Rc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Rc)},persist:function(){},isPersistent:Rc}),e}var cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qf=ba(cs),su=xt({},cs,{view:0,detail:0}),oT=ba(su),Lp,Ap,ml,Xf=xt({},su,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mg,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ml&&(ml&&t.type==="mousemove"?(Lp=t.screenX-ml.screenX,Ap=t.screenY-ml.screenY):Ap=Lp=0,ml=t),Lp)},movementY:function(t){return"movementY"in t?t.movementY:Ap}}),A_=ba(Xf),lT=xt({},Xf,{dataTransfer:0}),uT=ba(lT),cT=xt({},su,{relatedTarget:0}),Ep=ba(cT),fT=xt({},cs,{animationName:0,elapsedTime:0,pseudoElement:0}),dT=ba(fT),hT=xt({},cs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),pT=ba(hT),mT=xt({},cs,{data:0}),E_=ba(mT),gT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_T={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yT(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=_T[t])?!!e[t]:!1}function mg(){return yT}var vT=xt({},su,{key:function(t){if(t.key){var e=gT[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Jc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?xT[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mg,charCode:function(t){return t.type==="keypress"?Jc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Jc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ST=ba(vT),MT=xt({},Xf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),w_=ba(MT),bT=xt({},cs,{submitter:0}),CT=ba(bT),TT=xt({},su,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mg}),LT=ba(TT),AT=xt({},cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),ET=ba(AT),wT=xt({},Xf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),IT=ba(wT),RT=xt({},cs,{newState:0,oldState:0,source:0}),DT=ba(RT),PT=[9,13,27,32],gg=pi&&"CompositionEvent"in window,Tl=null;pi&&"documentMode"in document&&(Tl=document.documentMode);var UT=pi&&"TextEvent"in window&&!Tl,Tv=pi&&(!gg||Tl&&8<Tl&&11>=Tl),I_=" ",R_=!1;function Lv(t,e){switch(t){case"keyup":return PT.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Av(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Gr=!1;function OT(t,e){switch(t){case"compositionend":return Av(e);case"keypress":return e.which!==32?null:(R_=!0,I_);case"textInput":return t=e.data,t===I_&&R_?null:t;default:return null}}function NT(t,e){if(Gr)return t==="compositionend"||!gg&&Lv(t,e)?(t=Cv(),Kc=pg=qi=null,Gr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Tv&&e.locale!=="ko"?null:e.data;default:return null}}var BT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function D_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!BT[t.type]:e==="textarea"}function Ev(t,e,a,n){Vr?$r?$r.push(n):$r=[n]:Vr=n,e=zf(e,"onChange"),0<e.length&&(a=new qf("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Ll=null,kl=null;function FT(t){bM(t,0)}function Wf(t){var e=Ml(t);if(_v(e))return t}function P_(t,e){if(t==="change")return e}var wv=!1;pi&&(pi?(Pc="oninput"in document,Pc||(wp=document.createElement("div"),wp.setAttribute("oninput","return;"),Pc=typeof wp.oninput=="function"),Dc=Pc):Dc=!1,wv=Dc&&(!document.documentMode||9<document.documentMode));var Dc,Pc,wp;function U_(){Ll&&(Ll.detachEvent("onpropertychange",Iv),kl=Ll=null)}function Iv(t){if(t.propertyName==="value"&&Wf(kl)){var e=[];Ev(e,kl,t,hg(t)),bv(FT,e)}}function zT(t,e,a){t==="focusin"?(U_(),Ll=e,kl=a,Ll.attachEvent("onpropertychange",Iv)):t==="focusout"&&U_()}function kT(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wf(kl)}function HT(t,e){if(t==="click")return Wf(e)}function VT(t,e){if(t==="input"||t==="change")return Wf(e)}function GT(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Za=typeof Object.is=="function"?Object.is:GT;function Hl(t,e){if(Za(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!rm.call(e,i)||!Za(t[i],e[i]))return!1}return!0}function fm(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function O_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function N_(t,e){var a=O_(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=O_(a)}}function Rv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Rv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Dv(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=fm(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=fm(t.document)}return e}function xg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var qT=pi&&"documentMode"in document&&11>=document.documentMode,qr=null,dm=null,Al=null,hm=!1;function B_(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;hm||qr==null||qr!==fm(n)||(n=qr,"selectionStart"in n&&xg(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Al&&Hl(Al,n)||(Al=n,n=zf(dm,"onSelect"),0<n.length&&(e=new qf("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=qr)))}function Ps(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Xr={animationend:Ps("Animation","AnimationEnd"),animationiteration:Ps("Animation","AnimationIteration"),animationstart:Ps("Animation","AnimationStart"),transitionrun:Ps("Transition","TransitionRun"),transitionstart:Ps("Transition","TransitionStart"),transitioncancel:Ps("Transition","TransitionCancel"),transitionend:Ps("Transition","TransitionEnd")},Ip={},Pv={};pi&&(Pv=document.createElement("div").style,"AnimationEvent"in window||(delete Xr.animationend.animation,delete Xr.animationiteration.animation,delete Xr.animationstart.animation),"TransitionEvent"in window||delete Xr.transitionend.transition);function tr(t){if(Ip[t])return Ip[t];if(!Xr[t])return t;var e=Xr[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in Pv)return Ip[t]=e[a];return t}var Uv=tr("animationend"),Ov=tr("animationiteration"),Nv=tr("animationstart"),XT=tr("transitionrun"),WT=tr("transitionstart"),YT=tr("transitioncancel"),Bv=tr("transitionend"),Fv=new Map,pm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");pm.push("scrollEnd");function An(t,e){Fv.set(t,e),er(e,[t])}var ZT=0;function mi(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ln.identifierPrefix;var a=ZT++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function F_(t){if(t==null||typeof t=="string")return t;var e=null,a=ro;if(a!==null)for(var n=0;n<a.length;n++){var i=t[a[n]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function Si(t,e){return t=F_(t),e=F_(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var _f=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},on=[],Wr=0,_g=0;function Yf(){for(var t=Wr,e=_g=Wr=0;e<t;){var a=on[e];on[e++]=null;var n=on[e];on[e++]=null;var i=on[e];on[e++]=null;var s=on[e];if(on[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&zv(a,i,s)}}function Zf(t,e,a,n){on[Wr++]=t,on[Wr++]=e,on[Wr++]=a,on[Wr++]=n,_g|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function yg(t,e,a,n){return Zf(t,e,a,n),yf(t)}function ar(t,e){return Zf(t,null,null,e),yf(t)}function zv(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-Wa(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function yf(t){if(50<Bl)throw Bl=0,of=null,Error(Y(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Yr={};function KT(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ra(t,e,a,n){return new KT(t,e,a,n)}function vg(t){return t=t.prototype,!(!t||!t.isReactComponent)}function di(t,e){var a=t.alternate;return a===null?(a=Ra(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function kv(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Qc(t,e,a,n,i,s){var r=0;if(n=t,typeof n=="function")vg(n)&&(r=1);else if(typeof n=="string")r=SA(t,a,Yn.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(n){case tm:return t=Ra(31,a,e,i),t.elementType=tm,t.lanes=s,t;case kr:return Hs(a.children,i,s,e);case nv:r=8,i|=24;break;case jp:return t=Ra(12,a,e,i|2),t.elementType=jp,t.lanes=s,t;case $p:return t=Ra(13,a,e,i),t.elementType=$p,t.lanes=s,t;case em:return t=Ra(19,a,e,i),t.elementType=em,t.lanes=s,t;case N1:case am:return t=i|32,t=Ra(30,a,e,t),t.elementType=am,t.lanes=s,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Gn:r=10;break e;case iv:r=9;break e;case og:r=11;break e;case lg:r=14;break e;case ki:r=16,n=null;break e}r=29,a=Error(Y(130,t===null?"null":typeof t,"")),n=null}return e=Ra(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function Hs(t,e,a,n){return t=Ra(7,t,n,e),t.lanes=a,t}function Rp(t,e,a){return t=Ra(6,t,null,e),t.lanes=a,t}function Hv(t){var e=Ra(18,null,null,0);return e.stateNode=t,e}function Dp(t,e,a){return e=Ra(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var z_=new WeakMap;function fn(t,e){if(typeof t=="object"&&t!==null){var a=z_.get(t);return a!==void 0?a:(e={value:t,source:e,stack:x_(e)},z_.set(t,e),e)}return{value:t,source:e,stack:x_(e)}}var Zr=[],Kr=0,vf=null,Vl=0,ln=[],un=0,ss=null,Xn=1,Wn="";function ci(t,e){Zr[Kr++]=Vl,Zr[Kr++]=vf,vf=t,Vl=e}function Vv(t,e,a){ln[un++]=Xn,ln[un++]=Wn,ln[un++]=ss,ss=t;var n=Xn;t=Wn;var i=32-Wa(n)-1;n&=~(1<<i),a+=1;var s=32-Wa(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,Xn=1<<32-Wa(e)+i|a<<i|n,Wn=s+t}else Xn=1<<s|a<<i|n,Wn=t}function Kf(t){t.return!==null&&(ci(t,1),Vv(t,1,0))}function Sg(t){for(;t===vf;)vf=Zr[--Kr],Zr[Kr]=null,Vl=Zr[--Kr],Zr[Kr]=null;for(;t===ss;)ss=ln[--un],ln[un]=null,Wn=ln[--un],ln[un]=null,Xn=ln[--un],ln[un]=null}function Gv(t,e){ln[un++]=Xn,ln[un++]=Wn,ln[un++]=ss,Xn=e.id,Wn=e.overflow,ss=t}var ea=null,St=null,qe=!1,Ji=null,dn=!1,mm=Error(Y(519));function rs(t){var e=Error(Y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Gl(fn(e,t)),mm}function k_(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[na]=t,e[Ua]=n,a){case"dialog":We("cancel",e),We("close",e);break;case"iframe":case"object":case"embed":We("load",e);break;case"video":case"audio":for(a=0;a<Yl.length;a++)We(Yl[a],e);break;case"source":We("error",e);break;case"img":case"image":case"link":We("error",e),We("load",e);break;case"details":We("toggle",e);break;case"input":We("invalid",e),yv(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":We("invalid",e);break;case"textarea":We("invalid",e),Sv(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||TM(e.textContent,a)?(n.popover!=null&&(We("beforetoggle",e),We("toggle",e)),n.onScroll!=null&&We("scroll",e),n.onScrollEnd!=null&&We("scrollend",e),n.onClick!=null&&(e.onclick=qn),e=!0):e=!1,e||rs(t,!0)}function Sf(t){for(ea=t.return;ea;)switch(ea.tag){case 5:case 31:case 13:dn=!1;return;case 27:case 3:dn=!0;return;default:ea=ea.return}}function Ur(t){if(t!==ea)return!1;if(!qe)return Sf(t),qe=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||$m(t.type,t.memoizedProps)),a=!a),a&&St&&rs(t),Sf(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(317));St=Ny(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(317));St=Ny(t)}else e===27?(e=St,fs(t.type)?(t=ng,ng=null,St=t):St=e):St=ea?hn(t.stateNode.nextSibling):null;return!0}function Xs(){St=ea=null,qe=!1}function Pp(){var t=Ji;return t!==null&&(wa===null?wa=t:wa.push.apply(wa,t),Ji=null),t}function Gl(t){Ji===null?Ji=[t]:Ji.push(t)}var gm=Jn(null),nr=null,fi=null;function Xi(t,e,a){Mt(gm,e._currentValue),e._currentValue=a}function hi(t){t._currentValue=gm.current,sa(gm)}function jc(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function xm(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),jc(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(Y(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),jc(r,a,t),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,r=i.alternate,r!==null&&(r.lanes|=a),jc(i.return,a,t),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Ws(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(Y(387));if(r=r.memoizedProps,r!==null){var o=i.type;Za(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===hf.current){if(r=i.alternate,r===null)throw Error(Y(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(_o):t=[_o])}i=i.return}return t!==null&&xm(e,t,a,n),e.flags|=262144,t!==null}function Mf(t){for(t=t.firstContext;t!==null;){if(!Za(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ys(t){nr=t,fi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ia(t){return qv(nr,t)}function Uc(t,e){return nr===null&&Ys(t),qv(t,e)}function qv(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},fi===null){if(t===null)throw Error(Y(308));fi=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else fi=fi.next=e;return a}var JT=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},QT=Wt.unstable_scheduleCallback,jT=Wt.unstable_NormalPriority,kt={$$typeof:Gn,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Mg(){return{controller:new JT,data:new Map,refCount:0}}function ru(t){t.refCount--,t.refCount===0&&QT(jT,function(){t.controller.abort()})}function H_(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var n=e[t];a.indexOf(n)===-1&&a.push(n)}}}var bl=null;function $T(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var El=null,_m=0,Zs=0,eo=null;function eL(t,e){if(El===null){var a=El=[];_m=0,Zs=Jg(),eo={status:"pending",value:void 0,then:function(n){a.push(n)}}}return _m++,e.then(V_,V_),e}function V_(){if(--_m===0&&(bl=null,El!==null)){eo!==null&&(eo.status="fulfilled");var t=El;El=null,Zs=0,eo=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function tL(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var G_=Ie.S;Ie.S=function(t,e){if(lM=qa(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&eL(t,e),bl!==null)for(var a=mo;a!==null;)H_(a,bl),a=a.next;if(a=t.types,a!==null){for(var n=mo;n!==null;)H_(n,a),n=n.next;if(Zs!==0){n=bl,n===null&&(n=bl=[]);for(var i=0;i<a.length;i++){var s=a[i];n.indexOf(s)===-1&&n.push(s)}}}G_!==null&&G_(t,e)};var Vs=Jn(null);function bg(){var t=Vs.current;return t!==null?t:gt.pooledCache}function $c(t,e){e===null?Mt(Vs,Vs.current):Mt(Vs,e.pool)}function Xv(){var t=bg();return t===null?null:{parent:kt._currentValue,pool:t}}var bo=Error(Y(460)),Cg=Error(Y(474)),Jf=Error(Y(542)),bf={then:function(){}};function q_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Wv(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(qn,qn),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,W_(t),t===void 0&&!("reason"in e)?Error(Y(600)):t;default:if(typeof e.status=="string")e.then(qn,qn);else{if(t=gt,t!==null&&100<t.shellSuspendCounter)throw Error(Y(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,W_(t),t}throw Gs=e,bo}}function Ns(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Gs=a,bo):a}}var Gs=null;function X_(){if(Gs===null)throw Error(Y(459));var t=Gs;return Gs=null,t}function W_(t){if(t===bo||t===Jf)throw Error(Y(483))}var to=null,ql=0;function Oc(t){var e=ql;return ql+=1,to===null&&(to=[]),Wv(to,t,e)}function Bi(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Nc(t,e){throw e.$$typeof===O1?Error(Y(525)):(t=Object.prototype.toString.call(e),Error(Y(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Yv(t){function e(c,g){if(t){var y=c.deletions;y===null?(c.deletions=[g],c.flags|=16):y.push(g)}}function a(c,g){if(!t)return null;for(;g!==null;)e(c,g),g=g.sibling;return null}function n(c){for(var g=new Map;c!==null;)c.key===null?g.set(c.index,c):g.set(c.key,c),c=c.sibling;return g}function i(c,g){return c=di(c,g),c.index=0,c.sibling=null,c}function s(c,g,y){return c.index=y,t?(y=c.alternate,y!==null?(y=y.index,y<g?(c.flags|=2,g):y):(c.flags|=134217730,g)):(c.flags|=1048576,g)}function r(c){return t&&c.alternate===null&&(c.flags|=134217730),c}function o(c,g,y,_){return g===null||g.tag!==6?(g=Rp(y,c.mode,_),g.return=c,g):(g=i(g,y),g.return=c,g)}function l(c,g,y,_){var T=y.type;return T===kr?(c=f(c,g,y.props.children,_,y.key),Bi(c,y),c):g!==null&&(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===ki&&Ns(T)===g.type)?(g=i(g,y.props),Bi(g,y),g.return=c,g):(g=Qc(y.type,y.key,y.props,null,c.mode,_),Bi(g,y),g.return=c,g)}function u(c,g,y,_){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=Dp(y,c.mode,_),g.return=c,g):(g=i(g,y.children||[]),g.return=c,g)}function f(c,g,y,_,T){return g===null||g.tag!==7?(g=Hs(y,c.mode,_,T),g.return=c,g):(g=i(g,y),g.return=c,g)}function h(c,g,y){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=Rp(""+g,c.mode,y),g.return=c,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Lc:return y=Qc(g.type,g.key,g.props,null,c.mode,y),Bi(y,g),y.return=c,y;case vl:return g=Dp(g,c.mode,y),g.return=c,g;case ki:return g=Ns(g),h(c,g,y)}if(Sl(g)||pl(g))return g=Hs(g,c.mode,y,null),g.return=c,g;if(typeof g.then=="function")return h(c,Oc(g),y);if(g.$$typeof===Gn)return h(c,Uc(c,g),y);Nc(c,g)}return null}function d(c,g,y,_){var T=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return T!==null?null:o(c,g,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Lc:return y.key===T?l(c,g,y,_):null;case vl:return y.key===T?u(c,g,y,_):null;case ki:return y=Ns(y),d(c,g,y,_)}if(Sl(y)||pl(y))return T!==null?null:f(c,g,y,_,null);if(typeof y.then=="function")return d(c,g,Oc(y),_);if(y.$$typeof===Gn)return d(c,g,Uc(c,y),_);Nc(c,y)}return null}function p(c,g,y,_,T){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return c=c.get(y)||null,o(g,c,""+_,T);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Lc:return c=c.get(_.key===null?y:_.key)||null,l(g,c,_,T);case vl:return c=c.get(_.key===null?y:_.key)||null,u(g,c,_,T);case ki:return _=Ns(_),p(c,g,y,_,T)}if(Sl(_)||pl(_))return c=c.get(y)||null,f(g,c,_,T,null);if(typeof _.then=="function")return p(c,g,y,Oc(_),T);if(_.$$typeof===Gn)return p(c,g,y,Uc(g,_),T);Nc(g,_)}return null}function x(c,g,y,_){for(var T=null,L=null,E=g,I=g=0,C=null;E!==null&&I<y.length;I++){E.index>I?(C=E,E=null):C=E.sibling;var M=d(c,E,y[I],_);if(M===null){E===null&&(E=C);break}t&&E&&M.alternate===null&&e(c,E),g=s(M,g,I),L===null?T=M:L.sibling=M,L=M,E=C}if(I===y.length)return a(c,E),qe&&ci(c,I),T;if(E===null){for(;I<y.length;I++)E=h(c,y[I],_),E!==null&&(g=s(E,g,I),L===null?T=E:L.sibling=E,L=E);return qe&&ci(c,I),T}for(E=n(E);I<y.length;I++)C=p(E,c,I,y[I],_),C!==null&&(t&&(M=C.alternate,M!==null&&E.delete(M.key===null?I:M.key)),g=s(C,g,I),L===null?T=C:L.sibling=C,L=C);return t&&E.forEach(function(R){return e(c,R)}),qe&&ci(c,I),T}function v(c,g,y,_){if(y==null)throw Error(Y(151));for(var T=null,L=null,E=g,I=g=0,C=null,M=y.next();E!==null&&!M.done;I++,M=y.next()){E.index>I?(C=E,E=null):C=E.sibling;var R=d(c,E,M.value,_);if(R===null){E===null&&(E=C);break}t&&E&&R.alternate===null&&e(c,E),g=s(R,g,I),L===null?T=R:L.sibling=R,L=R,E=C}if(M.done)return a(c,E),qe&&ci(c,I),T;if(E===null){for(;!M.done;I++,M=y.next())M=h(c,M.value,_),M!==null&&(g=s(M,g,I),L===null?T=M:L.sibling=M,L=M);return qe&&ci(c,I),T}for(E=n(E);!M.done;I++,M=y.next())M=p(E,c,I,M.value,_),M!==null&&(t&&(C=M.alternate,C!==null&&E.delete(C.key===null?I:C.key)),g=s(M,g,I),L===null?T=M:L.sibling=M,L=M);return t&&E.forEach(function(P){return e(c,P)}),qe&&ci(c,I),T}function m(c,g,y,_){if(typeof y=="object"&&y!==null&&y.type===kr&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Lc:e:{for(var T=y.key;g!==null;){if(g.key===T){if(T=y.type,T===kr){if(g.tag===7){a(c,g.sibling),_=i(g,y.props.children),Bi(_,y),_.return=c,c=_;break e}}else if(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===ki&&Ns(T)===g.type){a(c,g.sibling),_=i(g,y.props),Bi(_,y),_.return=c,c=_;break e}a(c,g);break}else e(c,g);g=g.sibling}y.type===kr?(_=Hs(y.props.children,c.mode,_,y.key),Bi(_,y),_.return=c,c=_):(_=Qc(y.type,y.key,y.props,null,c.mode,_),Bi(_,y),_.return=c,c=_)}return r(c);case vl:e:{for(T=y.key;g!==null;){if(g.key===T)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){a(c,g.sibling),_=i(g,y.children||[]),_.return=c,c=_;break e}else{a(c,g);break}else e(c,g);g=g.sibling}_=Dp(y,c.mode,_),_.return=c,c=_}return r(c);case ki:return y=Ns(y),m(c,g,y,_)}if(Sl(y))return x(c,g,y,_);if(pl(y)){if(T=pl(y),typeof T!="function")throw Error(Y(150));return y=T.call(y),v(c,g,y,_)}if(typeof y.then=="function")return m(c,g,Oc(y),_);if(y.$$typeof===Gn)return m(c,g,Uc(c,y),_);Nc(c,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,g!==null&&g.tag===6?(a(c,g.sibling),_=i(g,y),_.return=c,c=_):(a(c,g),_=Rp(y,c.mode,_),_.return=c,c=_),r(c)):a(c,g)}return function(c,g,y,_){try{ql=0;var T=m(c,g,y,_);return to=null,T}catch(E){if(E===bo||E===Jf)throw E;var L=Ra(29,E,null,c.mode);return L.lanes=_,L.return=c,L}finally{}}}var Ks=Yv(!0),Zv=Yv(!1),Hi=!1;function Tg(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ym(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Qi(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ji(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(tt&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=yf(t),zv(t,null,a),e}return Zf(t,n,e,a),yf(t)}function wl(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,fv(t,a)}}function Up(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var vm=!1;function Il(){if(vm){var t=eo;if(t!==null)throw t}}function Rl(t,e,a,n){vm=!1;var i=t.updateQueue;Hi=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=u:o.next=u,f.lastBaseUpdate=l))}if(s!==null){var h=i.baseState;r=0,f=u=l=null,o=s;do{var d=o.lane&-536870913,p=d!==o.lane;if(p?(Je&d)===d:(n&d)===d){d!==0&&d===Zs&&(vm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,v=o;d=e;var m=a;switch(v.tag){case 1:if(x=v.payload,typeof x=="function"){h=x.call(m,h,d);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=v.payload,d=typeof x=="function"?x.call(m,h,d):x,d==null)break e;h=xt({},h,d);break e;case 2:Hi=!0}}d=o.callback,d!==null&&(t.flags|=64,p&&(t.flags|=8192),p=i.callbacks,p===null?i.callbacks=[d]:p.push(d))}else p={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(u=f=p,l=h):f=f.next=p,r|=d;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;p=o,o=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(!0);f===null&&(l=h),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=f,s===null&&(i.shared.lanes=0),us|=r,t.lanes=r,t.memoizedState=h}}function Kv(t,e){if(typeof t!="function")throw Error(Y(191,t));t.call(e)}function Jv(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Kv(a[t],e)}var os=Jn(null),Cf=Jn(0);function Y_(t,e){t=yi,Mt(Cf,t),Mt(os,e),yi=t|e.baseLanes}function Sm(){Mt(Cf,yi),Mt(os,os.current)}function Lg(){yi=Cf.current,sa(os),sa(Cf)}var la=Jn(null),ha=null;function $i(t){var e=t.alternate;Mt(ra,ra.current&1),Mt(la,t),ha===null&&(e===null||os.current!==null||e.memoizedState!==null)&&(ha=t)}function Mm(t){Mt(ra,ra.current),Mt(la,t),ha===null&&(ha=t)}function Qv(t){t.tag===22?(Mt(ra,ra.current),Mt(la,t),ha===null&&(ha=t)):es()}function es(){Mt(ra,ra.current),Mt(la,la.current)}function Ha(t){sa(la),ha===t&&(ha=null),sa(ra)}var ra=Jn(0);function Xl(t,e){Mt(la,la.current),Mt(ra,e)}function Ag(t){sa(ra),sa(la),ha===t&&(ha=null)}function Tf(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ag(a)||ex(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var gi=0,Fe=null,ht=null,zt=null,Lf=!1,ao=!1,Js=!1,Af=0,Wl=0,no=null,aL=0;function Ut(){throw Error(Y(321))}function Eg(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Za(t[a],e[a]))return!1;return!0}function wg(t,e,a,n,i,s){return gi=s,Fe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ie.H=t===null||t.memoizedState===null?ES:wS,Js=!1,s=a(n,i),Js=!1,ao&&(s=$v(e,a,n,i)),jv(t),s}function jv(t){Ie.H=Ef;var e=ht!==null&&ht.next!==null;if(gi=0,zt=ht=Fe=null,Lf=!1,Wl=0,no=null,e)throw Error(Y(300));t===null||Ht||(t=t.dependencies,t!==null&&Mf(t)&&(Ht=!0))}function $v(t,e,a,n){Fe=t;var i=0;do{if(ao&&(no=null),Wl=0,ao=!1,25<=i)throw Error(Y(301));if(i+=1,zt=ht=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Ie.H=cL,s=e(a,n)}while(ao);return s}function nL(){var t=Ie.H,e=t.useState()[0];return e=typeof e.then=="function"?ou(e):e,t=t.useState()[0],(ht!==null?ht.memoizedState:null)!==t&&(Fe.flags|=1024),e}function Ig(){var t=Af!==0;return Af=0,t}function Rg(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function Dg(t){if(Lf){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Lf=!1}gi=0,zt=ht=Fe=null,ao=!1,Wl=Af=0,no=null}function Ma(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return zt===null?Fe.memoizedState=zt=t:zt=zt.next=t,zt}function Ft(){if(ht===null){var t=Fe.alternate;t=t!==null?t.memoizedState:null}else t=ht.next;var e=zt===null?Fe.memoizedState:zt.next;if(e!==null)zt=e,ht=t;else{if(t===null)throw Fe.alternate===null?Error(Y(467)):Error(Y(310));ht=t,t={memoizedState:ht.memoizedState,baseState:ht.baseState,baseQueue:ht.baseQueue,queue:ht.queue,next:null},zt===null?Fe.memoizedState=zt=t:zt=zt.next=t}return zt}function Qf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ou(t){var e=Wl;return Wl+=1,no===null&&(no=[]),t=Wv(no,t,e),e=Fe,(zt===null?e.memoizedState:zt.next)===null&&(e=e.alternate,Ie.H=e===null||e.memoizedState===null?ES:wS),t}function jf(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ou(t);if(t.$$typeof===F1)return;if(t.$$typeof===Gn)return ia(t)}throw Error(Y(438,String(t)))}function Pg(t){var e=null,a=Fe.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=Fe.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=Qf(),Fe.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=B1;return e.index++,a}function xi(t,e){return typeof e=="function"?e(t):e}function ef(t){var e=Ft();return Ug(e,ht,t)}function Ug(t,e,a){var n=t.queue;if(n===null)throw Error(Y(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,f=!1;do{var h=u.lane&-536870913;if(h!==u.lane?(Je&h)===h:(gi&h)===h){var d=u.revertLane;if(d===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),h===Zs&&(f=!0);else if((gi&d)===d){u=u.next,d===Zs&&(f=!0);continue}else h={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=h,r=s):l=l.next=h,Fe.lanes|=d,us|=d;h=u.action,Js&&a(s,h),s=u.hasEagerState?u.eagerState:a(s,h)}else d={lane:h,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=d,r=s):l=l.next=d,Fe.lanes|=h,us|=h;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!Za(s,t.memoizedState)&&(Ht=!0,f&&(a=eo,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function Op(t){var e=Ft(),a=e.queue;if(a===null)throw Error(Y(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);Za(s,e.memoizedState)||(Ht=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function eS(t,e,a){var n=Fe,i=Ft(),s=qe;if(s){if(a===void 0)throw Error(Y(407));a=a()}else a=e();var r=!Za((ht||i).memoizedState,a);if(r&&(i.memoizedState=a,Ht=!0),i=i.queue,Og(nS.bind(null,n,i,t),[t]),t=i.getSnapshot!==e||r||zt!==null&&(zt.memoizedState.tag&1)!==0,co(t?9:8,{destroy:void 0},aS.bind(null,n,i,a,e),null),t){if(n.flags|=2048,gt===null)throw Error(Y(349));s||(gi&127)!==0||tS(n,e,a)}return a}function tS(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=Fe.updateQueue,e===null?(e=Qf(),Fe.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function aS(t,e,a,n){e.value=a,e.getSnapshot=n,iS(e)&&sS(t)}function nS(t,e,a){return a(function(){iS(e)&&sS(t)})}function iS(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Za(t,a)}catch{return!0}}function sS(t){var e=ar(t,2);e!==null&&Da(e,t,2)}function bm(t){var e=Ma();if(typeof t=="function"){var a=t;if(t=a(),Js){Gi(!0);try{a()}finally{Gi(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xi,lastRenderedState:t},e}function rS(t,e,a,n){return t.baseState=a,Ug(t,ht,typeof n=="function"?n:xi)}function iL(t,e,a,n,i){if(ed(t))throw Error(Y(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Ie.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,oS(e,s)):(s.next=a.next,e.pending=a.next=s)}}function oS(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=Ie.T,r={};r.types=s!==null?s.types:null,Ie.T=r;try{var o=a(i,n),l=Ie.S;l!==null&&l(r,o),Z_(t,e,o)}catch(u){Cm(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Ie.T=s}}else try{s=a(i,n),Z_(t,e,s)}catch(u){Cm(t,e,u)}}function Z_(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){K_(t,e,n)},function(n){return Cm(t,e,n)}):K_(t,e,a)}function K_(t,e,a){e.status="fulfilled",e.value=a,lS(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,oS(t,a)))}function Cm(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,lS(e),e=e.next;while(e!==n)}t.action=null}function lS(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function uS(t,e){return e}function J_(t,e){if(qe){var a=gt.formState;if(a!==null){e:{var n=Fe;if(qe){if(St){t:{for(var i=St,s=dn;i.nodeType!==8;){if(!s){i=null;break t}if(i=hn(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){St=hn(i.nextSibling),n=i.data==="F!";break e}}rs(n)}n=!1}n&&(e=a[0])}}return a=Ma(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:uS,lastRenderedState:e},a.queue=n,a=TS.bind(null,Fe,n),n.dispatch=a,n=bm(!1),s=zg.bind(null,Fe,!1,n.queue),n=Ma(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=iL.bind(null,Fe,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function Q_(t){var e=Ft();return cS(e,ht,t)}function cS(t,e,a){if(e=Ug(t,e,uS)[0],t=ef(xi)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=ou(e)}catch(r){throw r===bo?Jf:r}else n=e;e=Ft();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(Fe.flags|=2048,co(9,{destroy:void 0},sL.bind(null,i,a),null)),[n,s,t]}function sL(t,e){t.action=e}function j_(t){var e=Ft(),a=ht;if(a!==null)return cS(e,a,t);Ft(),e=e.memoizedState,a=Ft();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function co(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=Fe.updateQueue,e===null&&(e=Qf(),Fe.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function fS(){return Ft().memoizedState}function tf(t,e,a,n){var i=Ma();Fe.flags|=t,i.memoizedState=co(1|e,{destroy:void 0},a,n===void 0?null:n)}function $f(t,e,a,n){var i=Ft();n=n===void 0?null:n;var s=i.memoizedState.inst;ht!==null&&n!==null&&Eg(n,ht.memoizedState.deps)?i.memoizedState=co(e,s,a,n):(Fe.flags|=t,i.memoizedState=co(1|e,s,a,n))}function $_(t,e){tf(8390656,8,t,e)}function Og(t,e){$f(2048,8,t,e)}function rL(t){Fe.flags|=4;var e=Fe.updateQueue;if(e===null)e=Qf(),Fe.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function dS(t){var e=Ft().memoizedState;return rL({ref:e,nextImpl:t}),function(){if((tt&2)!==0)throw Error(Y(440));return e.impl.apply(void 0,arguments)}}function hS(t,e){return $f(4,2,t,e)}function pS(t,e){return $f(4,4,t,e)}function mS(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function gS(t,e,a){a=a!=null?a.concat([t]):null,$f(4,4,mS.bind(null,e,t),a)}function Ng(){}function xS(t,e){var a=Ft();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&Eg(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function _S(t,e){var a=Ft();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&Eg(e,n[1]))return n[0];if(n=t(),Js){Gi(!0);try{t()}finally{Gi(!1)}}return a.memoizedState=[n,e],n}function Bg(t,e,a){return a===void 0||(gi&1073741824)!==0&&(Je&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=cM(),Fe.lanes|=t,us|=t,a)}function yS(t,e,a,n){return Za(a,e)?a:os.current!==null?(t=Bg(t,a,n),Za(t,e)||(Ht=!0),t):(gi&106)===0||(gi&1073741824)!==0&&(Je&261930)===0?(Ht=!0,t.memoizedState=a):(t=cM(),Fe.lanes|=t,us|=t,e)}function vS(t,e,a,n,i){var s=at.p;at.p=s!==0&&8>s?s:8;var r=Ie.T,o={};o.types=r!==null?r.types:null,Ie.T=o,zg(t,!1,e,a);try{var l=i(),u=Ie.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=tL(l,n);Dl(t,e,f,Ya(t))}else Dl(t,e,n,Ya(t))}catch(h){Dl(t,e,{then:function(){},status:"rejected",reason:h},Ya())}finally{at.p=s,r!==null&&o.types!==null&&(r.types=o.types),Ie.T=r}}function oL(){}function Tm(t,e,a,n){if(t.tag!==5)throw Error(Y(476));var i=SS(t).queue;vS(t,i,e,ks,a===null?oL:function(){return MS(t),a(n)})}function SS(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:ks,baseState:ks,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xi,lastRenderedState:ks},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xi,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function MS(t){var e=SS(t);e.next===null&&(e=t.alternate.memoizedState),Dl(t,e.next.queue,{},Ya())}function Fg(){return ia(_o)}function bS(){return Ft().memoizedState}function CS(){return Ft().memoizedState}function lL(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Ya();t=Qi(a);var n=ji(e,t,a);n!==null&&(Da(n,e,a),wl(n,e,a)),e={cache:Mg()},t.payload=e;return}e=e.return}}function uL(t,e,a){var n=Ya();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ed(t)?LS(e,a):(a=yg(t,e,a,n),a!==null&&(Da(a,t,n),AS(a,e,n)))}function TS(t,e,a){var n=Ya();Dl(t,e,a,n)}function Dl(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ed(t))LS(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,Za(o,r))return Zf(t,e,i,0),gt===null&&Yf(),!1}catch{}finally{}if(a=yg(t,e,i,n),a!==null)return Da(a,t,n),AS(a,e,n),!0}return!1}function zg(t,e,a,n){if(n={lane:2,revertLane:Jg(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ed(t)){if(e)throw Error(Y(479))}else e=yg(t,a,n,2),e!==null&&Da(e,t,2)}function ed(t){var e=t.alternate;return t===Fe||e!==null&&e===Fe}function LS(t,e){ao=Lf=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function AS(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,fv(t,a)}}var Ef={readContext:ia,use:jf,useCallback:Ut,useContext:Ut,useEffect:Ut,useImperativeHandle:Ut,useLayoutEffect:Ut,useInsertionEffect:Ut,useMemo:Ut,useReducer:Ut,useRef:Ut,useState:Ut,useDebugValue:Ut,useDeferredValue:Ut,useTransition:Ut,useSyncExternalStore:Ut,useId:Ut,useHostTransitionStatus:Ut,useFormState:Ut,useActionState:Ut,useOptimistic:Ut,useMemoCache:Ut,useCacheRefresh:Ut,useEffectEvent:Ut},ES={readContext:ia,use:jf,useCallback:function(t,e){return Ma().memoizedState=[t,e===void 0?null:e],t},useContext:ia,useEffect:$_,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,tf(4194308,4,mS.bind(null,e,t),a)},useLayoutEffect:function(t,e){return tf(4194308,4,t,e)},useInsertionEffect:function(t,e){tf(4,2,t,e)},useMemo:function(t,e){var a=Ma();e=e===void 0?null:e;var n=t();if(Js){Gi(!0);try{t()}finally{Gi(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Ma();if(a!==void 0){var i=a(e);if(Js){Gi(!0);try{a(e)}finally{Gi(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=uL.bind(null,Fe,t),[n.memoizedState,t]},useRef:function(t){var e=Ma();return t={current:t},e.memoizedState=t},useState:function(t){t=bm(t);var e=t.queue,a=TS.bind(null,Fe,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:Ng,useDeferredValue:function(t,e){var a=Ma();return Bg(a,t,e)},useTransition:function(){var t=bm(!1);return t=vS.bind(null,Fe,t.queue,!0,!1),Ma().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=Fe,i=Ma();if(qe){if(a===void 0)throw Error(Y(407));a=a()}else{if(a=e(),gt===null)throw Error(Y(349));(Je&127)!==0||tS(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,$_(nS.bind(null,n,s,t),[t]),n.flags|=2048,co(9,{destroy:void 0},aS.bind(null,n,s,a,e),null),a},useId:function(){var t=Ma(),e=gt.identifierPrefix;if(qe){var a=Wn,n=Xn;a=(n&~(1<<32-Wa(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Af++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=aL++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Fg,useFormState:J_,useActionState:J_,useOptimistic:function(t){var e=Ma();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=zg.bind(null,Fe,!0,a),a.dispatch=e,[t,e]},useMemoCache:Pg,useCacheRefresh:function(){return Ma().memoizedState=lL.bind(null,Fe)},useEffectEvent:function(t){var e=Ma(),a={impl:t};return e.memoizedState=a,function(){if((tt&2)!==0)throw Error(Y(440));return a.impl.apply(void 0,arguments)}}},wS={readContext:ia,use:jf,useCallback:xS,useContext:ia,useEffect:Og,useImperativeHandle:gS,useInsertionEffect:hS,useLayoutEffect:pS,useMemo:_S,useReducer:ef,useRef:fS,useState:function(){return ef(xi)},useDebugValue:Ng,useDeferredValue:function(t,e){var a=Ft();return yS(a,ht.memoizedState,t,e)},useTransition:function(){var t=ef(xi)[0],e=Ft().memoizedState;return[typeof t=="boolean"?t:ou(t),e]},useSyncExternalStore:eS,useId:bS,useHostTransitionStatus:Fg,useFormState:Q_,useActionState:Q_,useOptimistic:function(t,e){var a=Ft();return rS(a,ht,t,e)},useMemoCache:Pg,useCacheRefresh:CS,useEffectEvent:dS},cL={readContext:ia,use:jf,useCallback:xS,useContext:ia,useEffect:Og,useImperativeHandle:gS,useInsertionEffect:hS,useLayoutEffect:pS,useMemo:_S,useReducer:Op,useRef:fS,useState:function(){return Op(xi)},useDebugValue:Ng,useDeferredValue:function(t,e){var a=Ft();return ht===null?Bg(a,t,e):yS(a,ht.memoizedState,t,e)},useTransition:function(){var t=Op(xi)[0],e=Ft().memoizedState;return[typeof t=="boolean"?t:ou(t),e]},useSyncExternalStore:eS,useId:bS,useHostTransitionStatus:Fg,useFormState:j_,useActionState:j_,useOptimistic:function(t,e){var a=Ft();return ht!==null?rS(a,ht,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Pg,useCacheRefresh:CS,useEffectEvent:dS};function Np(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:xt({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Lm={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Ya(),i=Qi(n);i.payload=e,a!=null&&(i.callback=a),e=ji(t,i,n),e!==null&&(Da(e,t,n),wl(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Ya(),i=Qi(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=ji(t,i,n),e!==null&&(Da(e,t,n),wl(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Ya(),n=Qi(a);n.tag=2,e!=null&&(n.callback=e),e=ji(t,n,a),e!==null&&(Da(e,t,a),wl(e,t,a))}};function ey(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!Hl(a,n)||!Hl(i,s):!0}function ty(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&Lm.enqueueReplaceState(e,e.state,null)}function Qs(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=xt({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function IS(t){_f(t)}function RS(t){console.error(t)}function DS(t){_f(t)}function wf(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function ay(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Am(t,e,a){return a=Qi(a),a.tag=3,a.payload={element:null},a.callback=function(){wf(t,e)},a}function PS(t){return t=Qi(t),t.tag=3,t}function US(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){ay(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){ay(e,a,n),typeof i!="function"&&(ts===null?ts=new Set([this]):ts.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function fL(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&Ws(e,a,i,!0),a=la.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ha===null?Bf():a.alternate===null&&Ot===0&&(Ot=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===bf?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Gp(t,n,i)),!1;case 22:return a.flags|=65536,n===bf?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Gp(t,n,i)),!1}throw Error(Y(435,a.tag))}return Gp(t,n,i),Bf(),!1}if(qe)return e=la.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==mm&&(t=Error(Y(422),{cause:n}),Gl(fn(t,a)))):(n!==mm&&(e=Error(Y(423),{cause:n}),Gl(fn(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=fn(n,a),i=Am(t.stateNode,n,i),Up(t,i),Ot!==4&&(Ot=2)),!1;var s=Error(Y(520),{cause:n});if(s=fn(s,a),Nl===null?Nl=[s]:Nl.push(s),Ot!==4&&(Ot=2),e===null)return!0;n=fn(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=Am(a.stateNode,n,t),Up(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(ts===null||!ts.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=PS(i),US(i,t,a,n),Up(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var kg=Error(Y(461)),Ht=!1;function qt(t,e,a,n){e.child=t===null?Zv(e,null,a,n):Ks(e,t.child,a,n)}function ny(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return Ys(e),n=wg(t,e,a,r,s,i),o=Ig(),t!==null&&!Ht?(Rg(t,e,i),_i(t,e,i)):(qe&&o&&Kf(e),e.flags|=1,qt(t,e,n,i),e.child)}function iy(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!vg(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,OS(t,e,s,n,i)):(t=Qc(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!Vg(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:Hl,a(r,n)&&t.ref===e.ref)return _i(t,e,i)}return e.flags|=1,t=di(s,n),t.ref=e.ref,t.return=e,e.child=t}function OS(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(Hl(s,n)&&t.ref===e.ref)if(Ht=!1,e.pendingProps=n=s,Vg(t,i))(t.flags&131072)!==0&&(Ht=!0);else return e.lanes=t.lanes,_i(t,e,i)}return Em(t,e,a,n,i)}function NS(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return sy(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&$c(e,s!==null?s.cachePool:null),s!==null?Y_(e,s):Sm(),Qv(e);else return n=e.lanes=536870912,sy(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?($c(e,s.cachePool),Y_(e,s),es(),e.memoizedState=null):(t!==null&&$c(e,null),Sm(),es());return qt(t,e,i,a),e.child}function Pl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function sy(t,e,a,n,i){var s=bg();return s=s===null?null:{parent:kt._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&$c(e,null),Sm(),Qv(e),t!==null&&Ws(t,e,n,!0),e.childLanes=i,null}function af(t,e){return e=td({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function ry(t,e,a){return Ks(e,t.child,null,a),t=af(e,e.pendingProps),t.flags|=2,Ha(e),e.memoizedState=null,t}function dL(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(qe){if(n.mode==="hidden")return t=af(e,n),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Pl(null,t);if(Mm(e),(t=St)?(t=NM(t,dn),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ss!==null?{id:Xn,overflow:Wn}:null,retryLane:536870912,hydrationErrors:null},a=Hv(t),a.return=e,e.child=a,ea=e,St=null)):t=null,t===null)throw rs(e);return e.lanes=536870912,null}return af(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(Mm(e),i)if(e.flags&256)e.flags&=-257,e=ry(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(Y(558));else if(Ht||Ws(t,e,a,!1),i=(a&t.childLanes)!==0,Ht||i){if(os.current===null){if(n=gt,n!==null&&(r=dv(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,ar(t,r),Da(n,t,r),kg;Bf()}e=ry(t,e,a)}else t=s.treeContext,St=hn(r.nextSibling),ea=e,qe=!0,Ji=null,dn=!1,t!==null&&Gv(e,t),e=af(e,n),e.flags|=134221824;return e}return t=di(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Nr(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(Y(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function Em(t,e,a,n,i){return Ys(e),a=wg(t,e,a,n,void 0,i),n=Ig(),t!==null&&!Ht?(Rg(t,e,i),_i(t,e,i)):(qe&&n&&Kf(e),e.flags|=1,qt(t,e,a,i),e.child)}function oy(t,e,a,n,i,s){return Ys(e),e.updateQueue=null,a=$v(e,n,a,i),jv(t),n=Ig(),t!==null&&!Ht?(Rg(t,e,s),_i(t,e,s)):(qe&&n&&Kf(e),e.flags|=1,qt(t,e,a,s),e.child)}function ly(t,e,a,n,i){if(Ys(e),e.stateNode===null){var s=Yr,r=a.contextType;typeof r=="object"&&r!==null&&(s=ia(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Lm,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},Tg(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?ia(r):Yr,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(Np(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Lm.enqueueReplaceState(s,s.state,null),Rl(e,n,s,i),Il(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=Qs(a,o);s.props=l;var u=s.context,f=a.contextType;r=Yr,typeof f=="object"&&f!==null&&(r=ia(f));var h=a.getDerivedStateFromProps;f=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&ty(e,s,n,r),Hi=!1;var d=e.memoizedState;s.state=d,Rl(e,n,s,i),Il(),u=e.memoizedState,o||d!==u||Hi?(typeof h=="function"&&(Np(e,a,h,n),u=e.memoizedState),(l=Hi||ey(e,a,l,n,d,u,r))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,ym(t,e),r=e.memoizedProps,f=Qs(a,r),s.props=f,h=e.pendingProps,d=s.context,u=a.contextType,l=Yr,typeof u=="object"&&u!==null&&(l=ia(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==h||d!==l)&&ty(e,s,n,l),Hi=!1,d=e.memoizedState,s.state=d,Rl(e,n,s,i),Il();var p=e.memoizedState;r!==h||d!==p||Hi||t!==null&&t.dependencies!==null&&Mf(t.dependencies)?(typeof o=="function"&&(Np(e,a,o,n),p=e.memoizedState),(f=Hi||ey(e,a,f,n,d,p,l)||t!==null&&t.dependencies!==null&&Mf(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,p,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,p,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=p),s.props=n,s.state=p,s.context=l,n=f):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,Nr(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=Ks(e,t.child,null,i),e.child=Ks(e,null,a,i)):qt(t,e,a,i),e.memoizedState=s.state,t=e.child):t=_i(t,e,i),t}function uy(t,e,a,n){return Xs(),e.flags|=256,qt(t,e,a,n),e.child}var wm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Im(t){return{baseLanes:t,cachePool:Xv()}}function Rm(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=Ga),t}function BS(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(ra.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(qe){if(i?$i(e):es(),(t=St)?(t=NM(t,dn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ss!==null?{id:Xn,overflow:Wn}:null,retryLane:536870912,hydrationErrors:null},a=Hv(t),a.return=e,e.child=a,ea=e,St=null)):t=null,t===null)throw rs(e);return ex(t)?e.lanes=32:e.lanes=536870912,null}return s=n.children,n=n.fallback,i?(es(),i=e.mode,s=td({mode:"hidden",children:s},i),n=Hs(n,i,a,null),s.return=e,n.return=e,s.sibling=n,e.child=s,n=e.child,n.memoizedState=Im(a),n.childLanes=Rm(t,r,a),e.memoizedState=wm,Pl(null,n)):($i(e),Hg(e,s))}var o=t.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return hL(t,e,s,r,n,l,o,a)}return i?(es(),i=n.fallback,s=e.mode,o=t.child,l=o.sibling,n=di(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,l!==null?i=di(l,i):(i=Hs(i,s,a,null),i.flags|=2),i.return=e,n.return=e,n.sibling=i,e.child=n,Pl(null,n),n=e.child,i=t.child.memoizedState,i===null?i=Im(a):(s=i.cachePool,s!==null?(o=kt._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=Xv(),i={baseLanes:i.baseLanes|a,cachePool:s}),n.memoizedState=i,n.childLanes=Rm(t,r,a),e.memoizedState=wm,Pl(t.child,n)):($i(e),a=t.child,t=a.sibling,a=di(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function Hg(t,e){return e=td({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function td(t,e){return t=Ra(22,t,null,e),t.lanes=0,t}function Bc(t,e,a){return Ks(e,t.child,null,a),t=Hg(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function hL(t,e,a,n,i,s,r,o){if(a)return e.flags&256?($i(e),e.flags&=-257,Bc(t,e,o)):e.memoizedState!==null?(es(),e.child=t.child,e.flags|=128,null):(es(),s=i.fallback,r=e.mode,i=td({mode:"visible",children:i.children},r),s=Hs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,Ks(e,t.child,null,o),i=e.child,i.memoizedState=Im(o),i.childLanes=Rm(t,n,o),e.memoizedState=wm,Pl(null,i));if($i(e),ex(s)){if(n=s.nextSibling&&s.nextSibling.dataset,n)var l=n.dgst;return n=l,n!==""&&(i=Error(Y(419)),i.stack="",i.digest=n,Gl({value:i,source:null,stack:null})),Bc(t,e,o)}if(Ht||Ws(t,e,o,!1),n=(o&t.childLanes)!==0,Ht||n){if(os.current!==null)return Bc(t,e,o);if(n=gt,n!==null&&(i=dv(n,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,ar(t,i),Da(n,t,i),kg;return ag(s)||Bf(),Bc(t,e,o)}return ag(s)?(e.flags|=192,e.child=t.child,null):(t=r.treeContext,St=hn(s.nextSibling),ea=e,qe=!0,Ji=null,dn=!1,t!==null&&Gv(e,t),e=Hg(e,i.children),e.flags|=134221824,e)}function cy(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),jc(t.return,e,a)}function fy(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&Tf(a)===null&&(e=t),t=t.sibling}return e}function Fc(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function Bp(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function Dm(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=ra.current;if(e.flags&128)return Xl(e,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Xl(e,r),i==="backwards"&&t!==null?(Bp(t),qt(t,e,n,a),Bp(t)):qt(t,e,n,a),n=qe?Vl:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&cy(t,a,e);else if(t.tag===19)cy(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":a=fy(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null,Bp(e)),Fc(e,!0,i,null,s,n);break;case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Tf(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}Fc(e,!0,a,null,s,n);break;case"together":Fc(e,!1,null,null,void 0,n);break;case"independent":e.memoizedState=null;break;default:a=fy(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),Fc(e,!1,i,a,s,n)}return e.child}function dy(t,e,a){var n=e.pendingProps;return Xi(e,e.type,n.value),qt(t,e,n.children,a),e.child}function _i(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),us|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Ws(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(Y(153));if(e.child!==null){for(t=e.child,a=di(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=di(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Vg(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Mf(t)))}function pL(t,e,a){switch(e.tag){case 3:pf(e,e.stateNode.containerInfo),Xi(e,kt,t.memoizedState.cache),Xs();break;case 27:case 5:sm(e);break;case 4:pf(e,e.stateNode.containerInfo);break;case 10:Xi(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Mm(e),null;break;case 13:var n=e.memoizedState;if(n!==null){if(n.dehydrated!==null)return $i(e),e.flags|=128,null;n=Ws(t,e,a,!1);var i=e.child.childLanes;return n||(a&i)!==0?BS(t,e,a):($i(e),t=_i(t,e,a),t!==null?t.sibling:null)}$i(e);break;case 19:if(e.flags&128)return Dm(t,e,a);if(i=(t.flags&128)!==0,n=(a&e.childLanes)!==0,n||(Ws(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return Dm(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Xl(e,ra.current),n)break;return null;case 22:return e.lanes=0,NS(t,e,a,e.pendingProps);case 24:Xi(e,kt,t.memoizedState.cache)}return _i(t,e,a)}function FS(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Ht=!0;else{if(!Vg(t,a)&&(e.flags&128)===0)return Ht=!1,pL(t,e,a);Ht=(t.flags&131072)!==0}else Ht=!1,qe&&(e.flags&1048576)!==0&&Vv(e,Vl,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=Ns(e.elementType),e.type=t,typeof t=="function")vg(t)?(n=Qs(t,n),e.tag=1,e=ly(null,e,t,n,a)):(e.tag=0,e=Em(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===og){e.tag=11,e=ny(null,e,t,n,a);break e}else if(i===lg){e.tag=14,e=iy(null,e,t,n,a);break e}else if(i===Gn){e.tag=10,e.type=t,e=dy(null,e,a);break e}}throw e=nm(t)||t,Error(Y(306,e,""))}}return e;case 0:return Em(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=Qs(n,e.pendingProps),ly(t,e,n,i,a);case 3:e:{if(pf(e,e.stateNode.containerInfo),t===null)throw Error(Y(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,ym(t,e),Rl(e,n,null,a);var r=e.memoizedState;if(n=r.cache,Xi(e,kt,n),n!==s.cache&&xm(e,[kt],a,!0),Il(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=uy(t,e,n,a);break e}else if(n!==i){i=fn(Error(Y(424)),e),Gl(i),e=uy(t,e,n,a);break e}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(St=hn(t.firstChild),ea=e,qe=!0,Ji=null,dn=!0,a=Zv(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Xs(),n===i){e=_i(t,e,a);break e}qt(t,e,n,a)}e=e.child}return e;case 26:return Nr(t,e),t===null?(a=zy(e.type,null,e.pendingProps,null))?e.memoizedState=a:qe||(e.stateNode=AM(e.type,e.pendingProps,Ki.current,e)):e.memoizedState=zy(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return sm(e),t===null&&qe&&(n=e.stateNode=BM(e.type,e.pendingProps,Ki.current),ea=e,dn=!0,i=St,fs(e.type)?(ng=i,St=hn(n.firstChild)):St=i),qt(t,e,e.pendingProps.children,a),Nr(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&qe&&((i=n=St)&&(n=rA(n,e.type,e.pendingProps,dn),n!==null?(e.stateNode=n,ea=e,St=hn(n.firstChild),dn=!1,i=!0):i=!1),i||rs(e)),sm(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,$m(i,s)?n=null:r!==null&&$m(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=wg(t,e,nL,null,null,a),_o._currentValue=i),Nr(t,e),qt(t,e,n,a),e.child;case 6:return t===null&&qe&&((t=a=St)&&(a=oA(a,e.pendingProps,dn),a!==null?(e.stateNode=a,ea=e,St=null,t=!0):t=!1),t||rs(e)),null;case 13:return BS(t,e,a);case 4:return pf(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=Ks(e,null,n,a):qt(t,e,n,a),e.child;case 11:return ny(t,e,e.type,e.pendingProps,a);case 7:return n=e.pendingProps,Nr(t,e),qt(t,e,n,a),e.child;case 8:return qt(t,e,e.pendingProps.children,a),e.child;case 12:return qt(t,e,e.pendingProps.children,a),e.child;case 10:return dy(t,e,a);case 9:return i=e.type._context,n=e.pendingProps.children,Ys(e),i=ia(i),n=n(i),e.flags|=1,qt(t,e,n,a),e.child;case 14:return iy(t,e,e.type,e.pendingProps,a);case 15:return OS(t,e,e.type,e.pendingProps,a);case 19:return Dm(t,e,a);case 31:return dL(t,e,a);case 22:return NS(t,e,a,e.pendingProps);case 24:return Ys(e),n=ia(kt),t===null?(i=bg(),i===null&&(i=gt,s=Mg(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},Tg(e),Xi(e,kt,i)):((t.lanes&a)!==0&&(ym(t,e),Rl(e,null,null,a),Il()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Xi(e,kt,n)):(n=s.cache,Xi(e,kt,n),n!==i.cache&&xm(e,[kt],a,!0))),qt(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=e.pendingProps,n.name!=null&&n.name!=="auto"?e.flags|=t===null?18882560:18874368:qe&&Kf(e),t!==null&&t.memoizedProps.name!==n.name?e.flags|=4194816:Nr(t,e),qt(t,e,n.children,a),e.child;case 29:throw e.pendingProps}throw Error(Y(156,e.tag))}function ui(t){t.flags|=4}function Fp(t,e,a,n,i){var s;if((s=(t.mode&32)!==0)&&(s=a===null?Vy(e,n):Vy(e,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),s){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(hM())t.flags|=8192;else throw Gs=bf,Cg}else t.flags&=-16777217}function hy(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!HM(e))if(hM())t.flags|=8192;else throw Gs=bf,Cg}function zc(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?uv():536870912,t.lanes|=e,fo|=e)}function gl(t,e){if(!qe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function vt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function mL(t,e,a){var n=e.pendingProps;switch(Sg(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vt(e),null;case 1:return vt(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),hi(kt),oo(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ur(e)?ui(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Pp())),vt(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(ui(e),s!==null?(vt(e),hy(e,s)):(vt(e),Fp(e,i,null,n,a))):s?s!==t.memoizedState?(ui(e),vt(e),hy(e,s)):(vt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&ui(e),vt(e),Fp(e,i,t,n,a)),null;case 27:if(mf(e),a=Ki.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ui(e);else{if(!n){if(e.stateNode===null)throw Error(Y(166));return vt(e),e.subtreeFlags&=-33554433,null}t=Yn.current,Ur(e)?k_(e,t):(t=BM(i,n,a),e.stateNode=t,ui(e))}return vt(e),e.subtreeFlags&=-33554433,null;case 5:if(mf(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&ui(e);else{if(!n){if(e.stateNode===null)throw Error(Y(166));return vt(e),e.subtreeFlags&=-33554433,null}if(s=Yn.current,Ur(e))k_(e,s);else{var r=Kl(Ki.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[na]=e,s[Ua]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(oa(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&ui(e)}}return vt(e),e.subtreeFlags&=-33554433,Fp(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&ui(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(Y(166));if(t=Ki.current,Ur(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=ea,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[na]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||TM(t.nodeValue,a)),t||rs(e,!0)}else t=Kl(t).createTextNode(n),t[na]=e,e.stateNode=t}return vt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Ur(e),a!==null){if(t===null){if(!n)throw Error(Y(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(557));t[na]=e}else Xs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;vt(e),t=!1}else a=Pp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(Ha(e),e):(Ha(e),null);if((e.flags&128)!==0)throw Error(Y(558))}return vt(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=Ur(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(Y(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(Y(317));i[na]=e}else Xs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;vt(e),i=!1}else i=Pp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(Ha(e),e):(Ha(e),null)}return Ha(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),zc(e,e.updateQueue),vt(e),null);case 4:return oo(),t===null&&Qg(e.stateNode.containerInfo),e.flags|=67108864,vt(e),null;case 10:return hi(e.type),vt(e),null;case 19:if(Ag(e),n=e.memoizedState,n===null)return vt(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)gl(n,!1);else{if(Ot!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=Tf(t),s!==null){for(e.flags|=128,gl(n,!1),t=s.updateQueue,e.updateQueue=t,zc(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)kv(a,t),a=a.sibling;return Xl(e,ra.current&1|2),qe&&ci(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&qa()>Of&&(e.flags|=128,i=!0,gl(n,!1),e.lanes=4194304)}else{if(!i)if(t=Tf(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,zc(e,t),gl(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!s.alternate&&!qe)return vt(e),null}else 2*qa()-n.renderingStartTime>Of&&a!==536870912&&(e.flags|=128,i=!0,gl(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}if(n.tail!==null){t=n.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=t,n.tail=t.sibling,n.renderingStartTime=qa(),t.sibling=null,s=ra.current,s=i?s&1|2:s&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||qe?Xl(e,s):(a=s,Mt(la,e),Mt(ra,a),ha===null&&(ha=e)),qe&&ci(e,n.treeForkCount),t}return vt(e),null;case 22:case 23:return Ha(e),Lg(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(vt(e),e.subtreeFlags&6&&(e.flags|=8192)):vt(e),a=e.updateQueue,a!==null&&zc(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&sa(Vs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),hi(kt),vt(e),null;case 25:return null;case 30:return e.flags|=33554432,vt(e),null}throw Error(Y(156,e.tag))}function gL(t,e){switch(Sg(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return hi(kt),oo(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return mf(e),null;case 31:if(e.memoizedState!==null){if(Ha(e),e.alternate===null)throw Error(Y(340));Xs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Ha(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Y(340));Xs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ag(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return oo(),null;case 10:return hi(e.type),null;case 22:case 23:return Ha(e),Lg(),t!==null&&sa(Vs),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return hi(kt),null;case 25:return null;default:return null}}function zS(t,e){switch(Sg(e),e.tag){case 3:hi(kt),oo();break;case 26:case 27:case 5:mf(e);break;case 4:oo();break;case 31:e.memoizedState!==null&&Ha(e);break;case 13:Ha(e);break;case 19:Ag(e);break;case 10:hi(e.type);break;case 22:case 23:Ha(e),Lg(),t!==null&&sa(Vs);break;case 24:hi(kt)}}function lu(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){ut(e,e.return,o)}}function ls(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(f){ut(i,l,f)}}}n=n.next}while(n!==s)}}catch(f){ut(e,e.return,f)}}function kS(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{Jv(e,a)}catch(n){ut(t,t.return,n)}}}function HS(t,e,a){a.props=Qs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){ut(t,e,n)}}function Hn(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:var i=t.stateNode,s=mi(t.memoizedProps,i);(i.ref===null||i.ref.name!==s)&&(i.ref=RM(s)),n=i.ref;break;case 7:if(t.stateNode===null){var r=new Ka(t);Pa(t.child,!1,iA,r,void 0,void 0),t.stateNode=r}n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(o){ut(t,e,o)}}function aa(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){ut(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){ut(t,e,i)}else a.current=null}function If(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)OM(t.stateNode,e[a])}function py(t){for(var e=t.return;e!==null&&(qg(e)&&OM(t.stateNode,e.stateNode),!Gg(e));)e=e.return}function Ul(t){for(var e=t.return;e!==null&&(qg(e)&&sA(t.stateNode,e.stateNode),!Gg(e));)e=e.return}function Gg(t){return t.tag===5||t.tag===3||t.tag===27}function qg(t){return t&&t.tag===7&&t.stateNode!==null}function Pm(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){ut(t,t.return,i)}}function zp(t,e,a){try{var n=t.stateNode;kL(n,t.type,a,e),n[Ua]=e}catch(i){ut(t,t.return,i)}}function VS(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&fs(t.type)||t.tag===4}function kp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||VS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&fs(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Um(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(i),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=qn)),If(t,n),et=!0;else if(i!==4&&(i===27&&(If(t,n),n=null,fs(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(Um(t,e,a,n),t=t.sibling;t!==null;)Um(t,e,a,n),t=t.sibling}function Rf(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?a.insertBefore(i,e):a.appendChild(i),If(t,n),et=!0;else if(i!==4&&(i===27&&(If(t,n),n=null,fs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Rf(t,e,a,n),t=t.sibling;t!==null;)Rf(t,e,a,n),t=t.sibling}function GS(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);oa(e,n,a),e[na]=t,e[Ua]=a}catch(s){ut(t,t.return,s)}}var Df=!1,Va=null;function my(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Df=!0)}var Vn=null;function gy(){var t=Vn;return Vn=null,t}var Ia=0;function Co(t,e,a,n,i){return Ia=0,qS(t.child,e,a,n,i)}function qS(t,e,a,n,i){for(var s=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(n!==null){var o=eg(r);n.push(o),o.view&&(s=!0)}else s||eg(r).view&&(s=!0);Df=!0,EM(r,Ia===0?e:e+"_"+Ia,a),Ia++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||qS(t.child,e,a,n,i)&&(s=!0));t=t.sibling}return s}function Kn(t,e){for(;t!==null;)t.tag===5?wM(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Kn(t.child,e)),t=t.sibling}function nf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(nf(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(Y(544));var a=e.name;e=Si(e.default,e.share),e!=="none"&&(Co(t,a,e,null,!1)||Kn(t.child,!1))}t=t.sibling}}function Om(t,e){if(t.tag===30){var a=t.stateNode,n=t.memoizedProps,i=mi(n,a),s=Si(n.default,a.paired?n.share:n.enter);s!=="none"?Co(t,i,s,null,!1)?(nf(t),a.paired||e||ho(t,n.onEnter)):Kn(t.child,!1):nf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Om(t,e),t=t.sibling;else nf(t)}function Nm(t){if(Va!==null&&Va.size!==0){var e=Va;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=e.get(n);if(i!==void 0){var s=Si(a.default,a.share);if(s!=="none"&&(Co(t,n,s,null,!1)?(s=t.stateNode,i.paired=s,s.paired=i,ho(t,a.onShare)):Kn(t.child,!1)),e.delete(n),e.size===0)break}}}Nm(t)}t=t.sibling}}}function Bm(t){if(t.tag===30){var e=t.memoizedProps,a=mi(e,t.stateNode),n=Va!==null?Va.get(a):void 0,i=Si(e.default,n!==void 0?e.share:e.exit);i!=="none"&&(Co(t,a,i,null,!1)?n!==void 0?(i=t.stateNode,n.paired=i,i.paired=n,Va.delete(a),ho(t,e.onShare)):ho(t,e.onExit):Kn(t.child,!1)),Va!==null&&Nm(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Bm(t),t=t.sibling;else Va!==null&&Nm(t)}function XS(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=mi(e,t.stateNode);e=Si(e.default,e.update),t.flags&=-5,e!=="none"&&Co(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&XS(t);t=t.sibling}}function Fm(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Kn(t.child,!1))}Fm(t)}t=t.sibling}}function sf(t){if(t.tag===30)t.stateNode.paired=null,Kn(t.child,!1),Fm(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)sf(t),t=t.sibling;else Fm(t)}function WS(t){for(t=t.child;t!==null;)t.tag===30?Kn(t.child,!1):(t.subtreeFlags&33554432)!==0&&WS(t),t=t.sibling}function Xg(t,e,a,n,i,s,r){for(var o=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(s!==null&&Ia<s.length){var u=s[Ia],f=eg(l);(u.view||f.view)&&(o=!0);var h;if(h=(t.flags&4)===0)if(f.clip)h=!0;else{h=u.rect;var d=f.rect;h=h.y!==d.y||h.x!==d.x||h.height!==d.height||h.width!==d.width}h&&(t.flags|=4),f.abs?f=!u.abs:(u=u.rect,f=f.rect,f=u.height!==f.height||u.width!==f.width),f&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&EM(l,Ia===0?a:a+"_"+Ia,i),o&&(t.flags&4)!==0||(Vn===null&&(Vn=[]),Vn.push(l,Ia===0?n:n+"_"+Ia,e.memoizedProps)),Ia++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r?t.flags|=e.flags&32:Xg(t,e.child,a,n,i,s,r)&&(o=!0));e=e.sibling}return o}function YS(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,n=t.stateNode,i=mi(a,n),s=Si(a.default,a.update);if(e){n=n.clones;var r=n===null?null:n.map(WL)}else r=t.memoizedState,t.memoizedState=null;n=t;var o=t.child;Ia=0,i=Xg(n,o,i,i,s,r,!1),(t.flags&4)!==0&&i&&(e||ho(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&YS(t,e);t=t.sibling}}var Qt=!1,st=!1,Fn=!1,Hp=!1,xy=typeof WeakSet=="function"?WeakSet:Set,jt=null,zn=!1,Cl=!1,Pf=!1,zm=!1;function xL(t,e,a){if(t=t.containerInfo,Qm=yo,t=Dv(t),xg(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,f=0,h=0,d=t,p=null;t:for(;;){for(var x;d!==n||s!==0&&d.nodeType!==3||(l=o+s),d!==r||i!==0&&d.nodeType!==3||(u=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(x=d.firstChild)!==null;)p=d,d=x;for(;;){if(d===t)break t;if(p===n&&++f===s&&(l=o),p===r&&++h===i&&(u=o),(x=d.nextSibling)!==null)break;d=p,p=d.parentNode}d=x}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(jm={focusedElem:t,selectionRange:n},yo=!1,a=(a&335544064)===a,jt=e,e=a?9270:1024;jt!==null;){if(t=jt,a&&(n=t.deletions,n!==null))for(s=0;s<n.length;s++)a&&Bm(n[s]);if(t.alternate===null&&(t.flags&2)!==0)a&&my(t),kc(a);else{if(t.tag===22){if(n=t.alternate,t.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&Bm(n),kc(a);continue}else if(n!==null&&n.memoizedState!==null){a&&my(t),kc(a);continue}}n=t.child,(t.subtreeFlags&e)!==0&&n!==null?(n.return=t,jt=n):(a&&XS(t),kc(a))}}Va=null}function kc(t){for(;jt!==null;){var e=jt,a=t,n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var s=e.stateNode;try{var r=Qs(e.type,i);a=s.getSnapshotBeforeUpdate(r,n),s.__reactInternalSnapshotBeforeUpdate=a}catch(o){ut(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(n=e.stateNode.containerInfo,a=n.nodeType,a===9)tg(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":tg(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=mi(n.memoizedProps,n.stateNode),i=e.memoizedProps,i=Si(i.default,i.update),i!=="none"&&Co(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(Y(163))}if(n=e.sibling,n!==null){n.return=e.return,jt=n;break}jt=e.return}}function ZS(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:kn(t,a),n&4&&lu(5,a);break;case 1:if(kn(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){ut(a,a.return,r)}else{var i=Qs(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){ut(a,a.return,r)}}n&64&&kS(a),n&512&&Hn(a,a.return);break;case 3:if(kn(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{Jv(t,e)}catch(r){ut(a,a.return,r)}}break;case 27:e===null&&n&4&&GS(a);case 26:case 5:kn(t,a),e===null&&n&4&&Pm(a),n&512&&Hn(a,a.return);break;case 12:kn(t,a);break;case 31:kn(t,a),n&4&&jS(t,a);break;case 13:kn(t,a),n&4&&$S(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=wL.bind(null,a),lA(t,a))));break;case 22:if(n=a.memoizedState!==null||Qt,!n){var s=e!==null&&e.memoizedState!==null||st;e=Qt,i=st,Qt=n,(st=s)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),bn(t,a,n)):kn(t,a),Qt=e,st=i}break;case 30:kn(t,a),n&512&&Hn(a,a.return);break;case 7:n&512&&Hn(a,a.return);default:kn(t,a)}}function km(t,e){for(t=t.child;t!==null;)KS(t,e),t=t.sibling}function KS(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=t.stateNode,s=t.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){ut(t,t.return,l)}Hm(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,et=!0}catch(l){ut(t,t.return,l)}break;case 18:try{var o=t.stateNode;e?Py(o,!0):Py(t.stateNode,!1)}catch(l){ut(t,t.return,l)}break;case 22:case 23:t.memoizedState===null&&km(t,e);break;default:km(t,e)}}function Hm(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,n=e;switch(a.tag){case 4:KS(a,n);break e;case 22:a.memoizedState===null&&Hm(a,n);break e;default:Hm(a,n)}}t=t.sibling}}function JS(t){var e=t.alternate;e!==null&&(t.alternate=null,JS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Gf(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Et=null,Ea=!1;function Mn(t,e,a){for(a=a.child;a!==null;)QS(t,e,a),a=a.sibling}function QS(t,e,a){if(Xa&&typeof Xa.onCommitFiberUnmount=="function")try{Xa.onCommitFiberUnmount(tu,a)}catch{}switch(a.tag){case 26:st||aa(a,e),Mn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!st&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:st||aa(a,e),Ul(a);var n=Et,i=Ea;fs(a.type)&&(Et=a.stateNode,Ea=!1),Mn(t,e,a),FM(a.stateNode,a.type,a.memoizedProps),Et=n,Ea=i;break;case 5:st||aa(a,e),Ul(a);case 6:if(a.tag===6&&Ul(a),n=Et,i=Ea,Et=null,Mn(t,e,a),Et=n,Ea=i,Et!==null)if(Ea)try{(Et.nodeType===9?Et.body:Et.nodeName==="HTML"?Et.ownerDocument.body:Et).removeChild(a.stateNode),et=!0}catch(s){ut(a,e,s)}else try{Et.removeChild(a.stateNode),et=!0}catch(s){ut(a,e,s)}break;case 18:Et!==null&&(Ea?(t=Et,Dy(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),vo(t)):Dy(Et,a.stateNode));break;case 4:n=Et,i=Ea,Et=a.stateNode.containerInfo,Ea=!0,Mn(t,e,a),Et=n,Ea=i;break;case 0:case 11:case 14:case 15:ls(2,a,e),st||ls(4,a,e),Mn(t,e,a);break;case 1:st||(aa(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&HS(a,e,n)),Mn(t,e,a);break;case 21:Mn(t,e,a);break;case 22:st=(n=st)||a.memoizedState!==null,Mn(t,e,a),st=n;break;case 30:aa(a,e),Mn(t,e,a);break;case 7:st||aa(a,e),Mn(t,e,a);break;default:Mn(t,e,a)}}function jS(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{vo(t)}catch(a){ut(e,e.return,a)}}}function $S(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{vo(t)}catch(a){ut(e,e.return,a)}}function _L(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new xy),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new xy),e;default:throw Error(Y(435,t.tag))}}function Hc(t,e){var a=_L(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=IL.bind(null,t,n);n.then(i,i)}})}function va(t,e,a){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(fs(l.type)){Et=l.stateNode,Ea=!1;break e}break;case 5:Et=l.stateNode,Ea=!1;break e;case 3:case 4:Et=l.stateNode.containerInfo,Ea=!0;break e}l=l.return}if(Et===null)throw Error(Y(160));QS(r,o,s),Et=null,Ea=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)eM(e,t,a),e=e.sibling}var Cn=null;function eM(t,e,a){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=t.updateQueue,n=n!==null?n.events:null,n!==null))for(var s=0;s<n.length;s++){var r=n[s];r.ref.impl=r.nextImpl}va(e,t,a),Sa(t),i&4&&(ls(3,t,t.return),lu(3,t),ls(5,t,t.return));break;case 1:va(e,t,a),Sa(t),i&512&&(st||n===null||aa(n,n.return)),i&64&&Qt&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(s=Cn,va(e,t,a),Sa(t),i&512&&(st||n===null||aa(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null)if(Qt)t.stateNode=AM(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,a=t.memoizedProps,i=s.ownerDocument||s;t:switch(e){case"title":n=i.getElementsByTagName("title")[0],(!n||n[iu]||n[na]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(e),i.head.insertBefore(n,i.querySelector("head > title"))),oa(n,e,a),n[na]=t,$t(n),e=n;break e;case"link":if(s=Hy("link","href",i).get(e+(a.href||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(r,1);break t}}n=i.createElement(e),oa(n,e,a),i.head.appendChild(n);break;case"meta":if(s=Hy("meta","content",i).get(e+(a.content||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(r,1);break t}}n=i.createElement(e),oa(n,e,a),i.head.appendChild(n);break;default:throw Error(Y(468,e))}n[na]=t,$t(n),e=n}t.stateNode=e}else Qt||ig(s,t.type,t.stateNode);else t.stateNode=ky(s,a,t.memoizedProps);else i!==a?(i===null?(e=n.stateNode,e===null||st||e.parentNode.removeChild(e)):i.count--,a===null?Qt||ig(s,t.type,t.stateNode):ky(s,a,t.memoizedProps)):a===null&&t.stateNode!==null&&zp(t,t.memoizedProps,n.memoizedProps);break;case 27:va(e,t,a),Sa(t),i&512&&(st||n===null||aa(n,n.return)),n!==null&&i&4&&zp(t,t.memoizedProps,n.memoizedProps);break;case 5:if(s=Fn,Fn=!1,va(e,t,a),Fn=s,Sa(t),i&512&&(st||n===null||aa(n,n.return)),t.flags&32){e=t.stateNode;try{uo(e,""),et=!0}catch(f){ut(t,t.return,f)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,zp(t,e,n!==null?n.memoizedProps:e)),i&1024&&(Hp=!0);break;case 6:if(va(e,t,a),Sa(t),i&4){if(t.stateNode===null)throw Error(Y(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,et=!0}catch(f){ut(t,t.return,f)}}break;case 3:if(et=!1,uf=null,s=Cn,Cn=Jl(e.containerInfo),va(e,t,a),Cn=s,Sa(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{vo(e.containerInfo)}catch(f){ut(t,t.return,f)}Hp&&(Hp=!1,tM(t)),et=!1;break;case 4:i=Fn,Fn=Qt,n=b_(),s=Cn,Cn=Jl(t.stateNode.containerInfo),va(e,t,a),Sa(t),Cn=s,et&&Cl&&(Pf=!0),et=n,Fn=i;break;case 12:va(e,t,a),Sa(t);break;case 31:va(e,t,a),Sa(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Hc(t,e)));break;case 13:va(e,t,a),Sa(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(ad=qa()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Hc(t,e)));break;case 22:s=t.memoizedState!==null,r=n!==null&&n.memoizedState!==null;var o=Qt,l=st,u=Fn;Qt=o||s,Fn=u||s,st=l||r,va(e,t,a),st=l,Fn=u,Qt=o,Sa(t),i&8192&&(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,!s||n===null||r||Qt||st||(e=r||st,a=Qt,n=st,Qt=s||Qt,st=e,zi(t,2),Qt=a,st=n),!s&&Fn||km(t,s)),i&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,Hc(t,a))));break;case 19:va(e,t,a),Sa(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Hc(t,e)));break;case 30:i&512&&(st||n===null||aa(n,n.return)),i=b_(),s=Cl,r=(a&335544064)===a,o=t.memoizedProps,Cl=r&&Si(o.default,o.update)!=="none",va(e,t,a),Sa(t),r&&n!==null&&et&&(t.flags|=4),Cl=s,et=i;break;case 21:break;case 7:i&512&&(st||n===null||aa(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=t);default:va(e,t,a),Sa(t)}}function Sa(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(VS(n)){a=n;break}n=n.return}n=null;for(var i=t.return;i!==null;){if(qg(i)){var s=i.stateNode;n===null?n=[s]:n.push(s)}if(Gg(i))break;i=i.return}var r=n;if(a==null)throw Error(Y(160));switch(a.tag){case 27:var o=a.stateNode,l=kp(t);Rf(t,l,o,r);break;case 5:var u=a.stateNode;a.flags&32&&(uo(u,""),a.flags&=-33);var f=kp(t);Rf(t,f,u,r);break;case 3:case 4:var h=a.stateNode.containerInfo,d=kp(t);Um(t,d,h,r);break;default:throw Error(Y(161))}}catch(p){ut(t,t.return,p)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function tM(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;tM(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,yo=!0,e.reset(),yo=!1),t=t.sibling}}function Or(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)aM(e,t),e=e.sibling;else YS(e,!1)}function aM(t,e){var a=t.alternate;if(a===null)Om(t,!1);else switch(t.tag){case 3:if(zm=zn=!1,gy(),Or(e,t),!zn&&!Pf){if(t=Vn,t!==null)for(var n=0;n<t.length;n+=3){a=t[n];var i=t[n+1];wM(a,t[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),zm=!0}Vn=null;break;case 5:Or(e,t);break;case 4:n=zn,zn=!1,Or(e,t),zn&&(Pf=!0),zn=n;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Om(t,!1):Or(e,t));break;case 30:n=zn,i=gy(),zn=!1,Or(e,t),zn&&(t.flags|=4);var s=t.memoizedProps,r=t.stateNode;e=mi(s,r),r=mi(a.memoizedProps,r);var o=Si(s.default,s.update);o==="none"?e=!1:(s=a.memoizedState,a.memoizedState=null,a=t.child,Ia=0,e=Xg(t,a,e,r,o,s,!0),Ia!==(s===null?0:s.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(ho(t,t.memoizedProps.onUpdate),Vn=i):i!==null&&(i.push.apply(i,Vn),Vn=i),zn=(t.flags&32)!==0?!0:n;break;default:Or(e,t)}}function kn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ZS(t,e.alternate,e),e=e.sibling}function zi(t,e){for(t=t.child;t!==null;){var a=t,n=e;switch(a.tag){case 0:case 11:case 14:case 15:ls(4,a,a.return),zi(a,n);break;case 1:aa(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&HS(a,a.return,i),zi(a,n);break;case 27:(n&2)!==0&&FM(a.stateNode,a.type,a.memoizedProps);case 5:aa(a,a.return),a.tag!==5&&a.tag!==27||Ul(a),zi(a,n);break;case 6:Ul(a);break;case 26:aa(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||st||i.parentNode.removeChild(i),zi(a,n);break;case 22:a.memoizedState===null&&zi(a,n);break;case 30:aa(a,a.return),zi(a,n);break;case 7:aa(a,a.return);default:zi(a,n)}t=t.sibling}}function bn(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags,o=(a&1)!==0;switch(s.tag){case 0:case 11:case 15:bn(i,s,a),lu(4,s);break;case 1:if(bn(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(f){ut(n,n.return,f)}if(n=s,i=n.updateQueue,i!==null){var l=n.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)Kv(u[i],l)}catch(f){ut(n,n.return,f)}}o&&r&64&&kS(s),Hn(s,s.return);break;case 27:(a&2)!==0&&GS(s);case 5:s.tag!==5&&s.tag!==27||py(s),bn(i,s,a),o&&n===null&&r&4&&Pm(s),Hn(s,s.return);break;case 6:py(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||Qt||ig(Jl(l.ownerDocument),s.type,l),bn(i,s,a),o&&n===null&&r&4&&Pm(s),Hn(s,s.return);break;case 12:bn(i,s,a);break;case 31:bn(i,s,a),o&&r&4&&jS(i,s);break;case 13:bn(i,s,a),o&&r&4&&$S(i,s);break;case 22:s.memoizedState===null&&bn(i,s,a),Hn(s,s.return);break;case 30:bn(i,s,a),Hn(s,s.return);break;case 7:Hn(s,s.return);default:bn(i,s,a)}e=e.sibling}}function Wg(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ru(a))}function Yg(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&ru(t))}function rn(t,e,a,n){var i=(a&335544064)===a;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)nM(t,e,a,n),e=e.sibling;else i&&WS(e)}function nM(t,e,a,n){var i=(a&335544064)===a;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&sf(e);var s=e.flags;switch(e.tag){case 0:case 11:case 15:rn(t,e,a,n),s&2048&&lu(9,e);break;case 1:rn(t,e,a,n);break;case 3:rn(t,e,a,n),i&&zm&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),s&2048&&(s=null,e.alternate!==null&&(s=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==s&&(e.refCount++,s!=null&&ru(s)));break;case 12:if(s&2048){rn(t,e,a,n),s=e.stateNode;try{var r=e.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(u){ut(e,e.return,u)}}else rn(t,e,a,n);break;case 31:rn(t,e,a,n);break;case 13:rn(t,e,a,n);break;case 23:break;case 22:r=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&sf(o),r._visibility&2?rn(t,e,a,n):Ol(t,e)):(i&&o!==null&&o.memoizedState!==null&&sf(e),r._visibility&2?rn(t,e,a,n):(r._visibility|=2,Br(t,e,a,n,(e.subtreeFlags&10256)!==0||!1))),s&2048&&Wg(o,e);break;case 24:rn(t,e,a,n),s&2048&&Yg(e.alternate,e);break;case 30:i&&(s=e.alternate,s!==null&&(Kn(s.child,!0),Kn(e.child,!0))),rn(t,e,a,n);break;default:rn(t,e,a,n)}}function Br(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:Br(s,r,o,l,i),lu(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Br(s,r,o,l,i):Ol(s,r):(f._visibility|=2,Br(s,r,o,l,i)),i&&u&2048&&Wg(r.alternate,r);break;case 24:Br(s,r,o,l,i),i&&u&2048&&Yg(r.alternate,r);break;default:Br(s,r,o,l,i)}e=e.sibling}}function Ol(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:Ol(a,n),i&2048&&Wg(n.alternate,n);break;case 24:Ol(a,n),i&2048&&Yg(n.alternate,n);break;default:Ol(a,n)}e=e.sibling}}var Bs=8192;function Us(t,e,a){if(t.subtreeFlags&Bs)for(t=t.child;t!==null;)iM(t,e,a),t=t.sibling}function iM(t,e,a){switch(t.tag){case 26:Us(t,e,a),t.flags&Bs&&(t.memoizedState!==null?MA(a,Cn,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Gy(a,t)));break;case 5:Us(t,e,a),t.flags&Bs&&(t=t.stateNode,(e&335544128)===e&&Gy(a,t));break;case 3:case 4:var n=Cn;Cn=Jl(t.stateNode.containerInfo),Us(t,e,a),Cn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Bs,Bs=16777216,Us(t,e,a),Bs=n):Us(t,e,a));break;case 30:if((t.flags&Bs)!==0&&(n=t.memoizedProps.name,n!=null&&n!=="auto")){var i=t.stateNode;i.paired=null,Va===null&&(Va=new Map),Va.set(n,i)}Us(t,e,a);break;default:Us(t,e,a)}}function sM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function xl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];jt=n,oM(n,t)}sM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)rM(t),t=t.sibling}function rM(t){switch(t.tag){case 0:case 11:case 15:xl(t),t.flags&2048&&ls(9,t,t.return);break;case 3:xl(t);break;case 12:xl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,rf(t)):xl(t);break;default:xl(t)}}function rf(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];jt=n,oM(n,t)}sM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:ls(8,e,e.return),rf(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,rf(e));break;default:rf(e)}t=t.sibling}}function oM(t,e){for(;jt!==null;){var a=jt;switch(a.tag){case 0:case 11:case 15:ls(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:ru(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,jt=n;else e:for(a=t;jt!==null;){n=jt;var i=n.sibling,s=n.return;if(JS(n),n===a){jt=null;break e}if(i!==null){i.return=s,jt=i;break e}jt=s}}}var yL={getCacheForType:function(t){var e=ia(kt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return ia(kt).controller.signal}},vL=typeof WeakMap=="function"?WeakMap:Map,tt=0,gt=null,Ye=null,Je=0,ot=0,za=null,Wi=!1,To=!1,Zg=!1,yi=0,Ot=0,us=0,qs=0,Uf=0,Ga=0,fo=0,Nl=null,wa=null,Vm=!1,ad=0,lM=0,Of=1/0,Nf=null,ts=null,Rt=0,Ln=null,js=null,Zn=0,Gm=0,qm=null,uM=null,io=null,so=null,ro=null,Bl=0,of=null;function Ya(){return(tt&2)!==0&&Je!==0?Je&-Je:Ie.T!==null?Jg():hv()}function cM(){if(Ga===0)if((Je&536870912)===0||qe){var t=Ec;Ec<<=1,(Ec&3932160)===0&&(Ec=262144),Ga=t}else Ga=536870912;return t=la.current,t!==null&&(t.flags|=32),Ga}function ho(t,e){if(e!=null){var a=t.stateNode,n=a.ref;n===null&&(n=a.ref=RM(mi(t.memoizedProps,a))),so===null&&(so=[]),so.push(e.bind(null,n))}}function Da(t,e,a){(t===gt&&(ot===2||ot===9)||t.cancelPendingCommit!==null)&&(po(t,0),Yi(t,Je,Ga,!1)),nu(t,a),((tt&2)===0||t!==gt)&&(t===gt&&((tt&2)===0&&(qs|=a),Ot===4&&Yi(t,Je,Ga,!1)),Qn(t))}function fM(t,e,a){if((tt&6)!==0)throw Error(Y(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||au(t,e),i=n?bL(t,e):Vp(t,e,!0),s=n;do{if(i===0){To&&!n&&Yi(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!SL(a)){i=Vp(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=Nl;var l=o.current.memoizedState.isDehydrated;if(l&&(po(o,r).flags|=256),r=Vp(o,r,!1),r!==2&&r!==6){if(Zg&&!l){o.errorRecoveryDisabledLanes|=s,qs|=s,i=4;break e}s=wa,wa=i,s!==null&&(wa===null?wa=s:wa.push.apply(wa,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){po(t,0),Yi(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(Y(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Yi(n,e,Ga,!Wi);break e;case 2:wa=null;break;case 3:case 5:break;default:throw Error(Y(329))}if((e&62914560)===e&&(i=ad+300-qa(),10<i)){if(Yi(n,e,Ga,!Wi),Vf(n,0,!0)!==0)break e;Zn=e,n.timeoutHandle=jg(_y.bind(null,n,a,wa,Nf,Vm,e,Ga,qs,fo,Wi,s,"Throttled",-0,0),i);break e}_y(n,a,wa,Nf,Vm,e,Ga,qs,fo,Wi,s,null,-0,0)}}break}while(!0);Qn(t)}function _y(t,e,a,n,i,s,r,o,l,u,f,h,d,p){t.timeoutHandle=-1;var x=e.subtreeFlags,v=(s&335544064)===s;if(h=null,(v||x&8192||(x&16785408)===16785408)&&(h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qn},Va=null,iM(e,s,h),v&&(x=h,v=t.containerInfo,v=(v.nodeType===9?v:v.ownerDocument).__reactViewTransition,v!=null&&(x.count++,x.waitingForViewTransition=!0,x=Ql.bind(x),v.finished.then(x,x))),x=(s&62914560)===s?ad-qa():(s&4194048)===s?lM-qa():0,x=bA(h,x),x!==null)){Zn=s,t.cancelPendingCommit=x(vy.bind(null,t,e,s,a,n,i,r,o,l,u,f,h,null,d,p)),Yi(t,s,r,!u);return}vy(t,e,s,a,n,i,r,o,l,u,f,h)}function SL(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!Za(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Yi(t,e,a,n){e=lv(t,e),e&=~Uf,e&=~qs,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-Wa(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&cv(t,a,e)}function nd(){return(tt&6)===0?(uu(0,!1),!1):!0}function Kg(){if(Ye!==null){if(ot===0)var t=Ye.return;else t=Ye,fi=nr=null,Dg(t),to=null,ql=0,t=Ye;for(;t!==null;)zS(t.alternate,t),t=t.return;Ye=null}}function po(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,GL(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Zn=0,Kg(),gt=t,Ye=a=di(t.current,null),Je=e,ot=0,za=null,Wi=!1,To=au(t,e),Zg=!1,fo=Ga=Uf=qs=us=Ot=0,wa=Nl=null,Vm=!1,yi=lv(t,e),Yf(),a}function dM(t,e){Fe=null,Ie.H=Ef,e===bo||e===Jf?(e=X_(),ot=3):e===Cg?(e=X_(),ot=4):ot=e===kg?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,za=e,Ye===null&&(Ot=1,wf(t,fn(e,t.current)))}function hM(){var t=la.current;return t===null?!0:(Je&4194048)===Je?ha===null:(Je&62914560)===Je||(Je&536870912)!==0?t===ha:!1}function pM(){var t=Ie.H;return Ie.H=Ef,t===null?Ef:t}function mM(){var t=Ie.A;return Ie.A=yL,t}function Bf(){Ot=4,Wi||(Je&4194048)!==Je&&la.current!==null||(To=!0),(us&134217727)===0&&(qs&134217727)===0||gt===null||Yi(gt,Je,Ga,!1)}function Vp(t,e,a){var n=tt;tt|=2;var i=pM(),s=mM();(gt!==t||Je!==e)&&(Nf=null,po(t,e)),e=!1;var r=Ot;e:do try{if(ot!==0&&Ye!==null){var o=Ye,l=za;switch(ot){case 8:Kg(),r=6;break e;case 3:case 2:case 9:case 6:la.current===null&&(e=!0);var u=ot;if(ot=0,za=null,Jr(t,o,l,u),a&&To){r=0;break e}break;default:u=ot,ot=0,za=null,Jr(t,o,l,u)}}ML(),r=Ot;break}catch(f){dM(t,f)}while(!0);return e&&t.shellSuspendCounter++,fi=nr=null,tt=n,Ie.H=i,Ie.A=s,Ye===null&&(gt=null,Je=0,Yf()),r}function ML(){for(;Ye!==null;)gM(Ye)}function bL(t,e){var a=tt;tt|=2;var n=pM(),i=mM();gt!==t||Je!==e?(Nf=null,Of=qa()+500,po(t,e)):To=au(t,e);e:do try{if(ot!==0&&Ye!==null){e=Ye;var s=za;t:switch(ot){case 1:ot=0,za=null,Jr(t,e,s,1);break;case 2:case 9:if(q_(s)){ot=0,za=null,yy(e);break}e=function(){ot!==2&&ot!==9||gt!==t||(ot=7),Qn(t)},s.then(e,e);break e;case 3:ot=7;break e;case 4:ot=5;break e;case 7:q_(s)?(ot=0,za=null,yy(e)):(ot=0,za=null,Jr(t,e,s,7));break;case 5:var r=null;switch(Ye.tag){case 26:r=Ye.memoizedState;case 5:case 27:var o=Ye;if(r?HM(r):o.stateNode.complete){ot=0,za=null;var l=o.sibling;if(l!==null)Ye=l;else{var u=o.return;u!==null?(Ye=u,id(u)):Ye=null}break t}}ot=0,za=null,Jr(t,e,s,5);break;case 6:ot=0,za=null,Jr(t,e,s,6);break;case 8:Kg(),Ot=6;break e;default:throw Error(Y(462))}}CL();break}catch(f){dM(t,f)}while(!0);return fi=nr=null,Ie.H=n,Ie.A=i,tt=a,Ye!==null?0:(gt=null,Je=0,Yf(),Ot)}function CL(){for(;Ye!==null&&!H1();)gM(Ye)}function gM(t){var e=FS(t.alternate,t,yi);t.memoizedProps=t.pendingProps,e===null?id(t):Ye=e}function yy(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=oy(a,e,e.pendingProps,e.type,void 0,Je);break;case 11:e=oy(a,e,e.pendingProps,e.type.render,e.ref,Je);break;case 5:Dg(e);var n=e;n===ea&&(qe?(Sf(n),n.tag===5&&n.stateNode!=null&&(St=n.stateNode)):(Sf(n),qe=!0));default:zS(a,e),e=Ye=kv(e,yi),e=FS(a,e,yi)}t.memoizedProps=t.pendingProps,e===null?id(t):Ye=e}function Jr(t,e,a,n){fi=nr=null,Dg(e),to=null,ql=0;var i=e.return;try{if(fL(t,i,e,a,Je)){Ot=1,wf(t,fn(a,t.current)),Ye=null;return}}catch(s){if(i!==null)throw Ye=i,s;Ot=1,wf(t,fn(a,t.current)),Ye=null;return}e.flags&32768?(qe||n===1?t=!0:To||(Je&536870912)!==0?t=!1:(Wi=t=!0,(n===2||n===9||n===3||n===6)&&(n=la.current,n!==null&&n.tag===13&&(n.flags|=16384))),xM(e,t)):id(e)}function id(t){var e=t;do{if((e.flags&32768)!==0){xM(e,Wi);return}t=e.return;var a=mL(e.alternate,e,yi);if(a!==null){Ye=a;return}if(e=e.sibling,e!==null){Ye=e;return}Ye=e=t}while(e!==null);Ot===0&&(Ot=5)}function xM(t,e){do{var a=gL(t.alternate,t);if(a!==null){a.flags&=32767,Ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){Ye=t;return}Ye=t=a}while(t!==null);Ot=6,Ye=null}function vy(t,e,a,n,i,s,r,o,l,u,f,h){t.cancelPendingCommit=null;do sd();while(Rt!==0);if((tt&6)!==0)throw Error(Y(327));if(e!==null){if(e===t.current)throw Error(Y(177));t===gt&&(Ye=gt=null,Je=0),js=e,Ln=t,Zn=a,qm=i,uM=n,TL(t,e,a,r,o,l,h)}}function TL(t,e,a,n,i,s,r){var o=e.lanes|e.childLanes;if(Gm=o,o|=_g,Q1(t,a,o,n,i,s),so=null,(a&335544064)===a?(ro=$T(t),n=10262):(ro=null,n=10256),(e.subtreeFlags&n)!==0||(e.flags&n)!==0?(t.callbackNode=null,t.callbackPriority=0,RL(gf,function(){return Zm(),null})):(t.callbackNode=null,t.callbackPriority=0),Df=!1,n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=Ie.T,Ie.T=null,i=at.p,at.p=2,s=tt,tt|=4;try{xL(t,e,a)}finally{tt=s,at.p=i,Ie.T=n}}Rt=1,Df?io=KL(r,t.containerInfo,ro,Xm,Wm,AL,Ym,Zm,LL,null,null):(Xm(),Wm(),Ym())}function LL(t){if(Rt!==0){var e=Ln.onRecoverableError;e(t,{componentStack:null})}}function AL(){Rt===3&&(Rt=0,aM(js,Ln),Rt=4)}function Xm(){if(Rt===1){Rt=0;var t=Ln,e=js,a=Zn,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Ie.T,Ie.T=null;var i=at.p;at.p=2;var s=tt;tt|=4;try{Cl=Pf=!1,eM(e,t,a),a=jm;var r=Dv(t.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&Rv(o.ownerDocument.documentElement,o)){if(l!==null&&xg(o)){var u=l.start,f=l.end;if(f===void 0&&(f=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(f,o.value.length);else{var h=o.ownerDocument||document,d=h&&h.defaultView||window;if(d.getSelection){var p=d.getSelection(),x=o.textContent.length,v=Math.min(l.start,x),m=l.end===void 0?v:Math.min(l.end,x);!p.extend&&v>m&&(r=m,m=v,v=r);var c=N_(o,v),g=N_(o,m);if(c&&g&&(p.rangeCount!==1||p.anchorNode!==c.node||p.anchorOffset!==c.offset||p.focusNode!==g.node||p.focusOffset!==g.offset)){var y=h.createRange();y.setStart(c.node,c.offset),p.removeAllRanges(),v>m?(p.addRange(y),p.extend(g.node,g.offset)):(y.setEnd(g.node,g.offset),p.addRange(y))}}}}for(h=[],p=o;p=p.parentNode;)p.nodeType===1&&h.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<h.length;o++){var _=h[o];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}yo=!!Qm,jm=Qm=null}finally{tt=s,at.p=i,Ie.T=n}}t.current=e,Rt=2}}function Wm(){if(Rt===2){Rt=0;var t=Ln,e=js,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Ie.T,Ie.T=null;var n=at.p;at.p=2;var i=tt;tt|=4;try{ZS(t,e.alternate,e)}finally{tt=i,at.p=n,Ie.T=a}}Rt=3}}function Ym(){if(Rt===4||Rt===3){Rt=0;var t=io;io=null,V1();var e=Ln,a=js,n=Zn,i=uM,s=(n&335544064)===n?10262:10256;if((a.subtreeFlags&s)!==0||(a.flags&s)!==0?Rt=5:(Rt=0,js=Ln=null,_M(e,e.pendingLanes)),s=e.pendingLanes,s===0&&(ts=null),fg(n),a=a.stateNode,Xa&&typeof Xa.onCommitFiberRoot=="function")try{Xa.onCommitFiberRoot(tu,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=Ie.T,s=at.p,at.p=2,Ie.T=null;try{for(var r=e.onRecoverableError,o=0;o<i.length;o++){var l=i[o];r(l.value,{componentStack:l.stack})}}finally{Ie.T=a,at.p=s}}if(i=so,r=ro,ro=null,i!==null&&(so=null,r===null&&(r=[]),t!==null))for(l=0;l<i.length;l++)a=(0,i[l])(r),a!==void 0&&t.finished.finally(a);(Zn&3)!==0&&sd(),Qn(e),s=e.pendingLanes,(n&261930)!==0&&(s&42)!==0?e===of?Bl++:(Bl=0,of=e):(Bl=0,of=null),uu(0,!1)}}function _M(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,ru(e)))}function sd(){return io!==null&&(io.skipTransition(),io=null),Xm(),Wm(),Ym(),Zm()}function Zm(){if(Rt!==5)return!1;var t=Ln,e=Gm;Gm=0;var a=fg(Zn),n=Ie.T,i=at.p;try{at.p=32>a?32:a,Ie.T=null,a=qm,qm=null;var s=Ln,r=Zn;if(Rt=0,js=Ln=null,Zn=0,(tt&6)!==0)throw Error(Y(331));var o=tt;if(tt|=4,rM(s.current),nM(s,s.current,r,a),tt=o,uu(0,!1),Xa&&typeof Xa.onPostCommitFiberRoot=="function")try{Xa.onPostCommitFiberRoot(tu,s)}catch{}return!0}finally{at.p=i,Ie.T=n,_M(t,e)}}function Sy(t,e,a){e=fn(a,e),e=Am(t.stateNode,e,2),t=ji(t,e,2),t!==null&&(nu(t,2),Qn(t))}function ut(t,e,a){if(t.tag===3)Sy(t,t,a);else for(;e!==null;){if(e.tag===3){Sy(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(ts===null||!ts.has(n))){t=fn(a,t),a=PS(2),n=ji(e,a,2),n!==null&&(US(a,n,e,t),nu(n,2),Qn(n));break}}e=e.return}}function Gp(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new vL;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(Zg=!0,i.add(a),t=EL.bind(null,t,e,a),e.then(t,t))}function EL(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,gt===t&&(Je&a)===a&&((Ot===4||Ot===3&&(Je&62914560)===Je&&300>qa()-ad)&&(tt&2)===0?po(t,0):Uf|=a,fo===Je&&(fo=0)),Qn(t)}function yM(t,e){e===0&&(e=uv()),t=ar(t,e),t!==null&&(nu(t,e),Qn(t))}function wL(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),yM(t,a)}function IL(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(Y(314))}n!==null&&n.delete(e),yM(t,a)}function RL(t,e){return ug(t,e)}var mo=null,Fr=null,Km=!1,Ff=!1,qp=!1,Zi=0;function Qn(t){t!==Fr&&t.next===null&&(Fr===null?mo=Fr=t:Fr=Fr.next=t),Ff=!0,Km||(Km=!0,PL())}function uu(t,e){if(!qp&&Ff){qp=!0;do for(var a=!1,n=mo;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-Wa(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,My(n,s))}else s=Je,s=Vf(n,n===gt?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||au(n,s)||(a=!0,My(n,s));n=n.next}while(a);qp=!1}}function DL(){vM()}function vM(){Ff=Km=!1;var t=0;Zi!==0&&VL()&&(t=Zi);for(var e=qa(),a=null,n=mo;n!==null;){var i=n.next,s=SM(n,e);s===0?(n.next=null,a===null?mo=i:a.next=i,i===null&&(Fr=a)):(a=n,(t!==0||(s&3)!==0)&&(Ff=!0)),n=i}Rt!==0&&Rt!==5||uu(t,!1),Zi!==0&&(Zi=0)}function SM(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Wa(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=J1(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=gt,a=Je,a=Vf(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(ot===2||ot===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&Mp(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||au(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&Mp(n),fg(a)){case 2:case 8:a=rv;break;case 32:a=gf;break;case 268435456:a=ov;break;default:a=gf}return n=MM.bind(null,t),a=ug(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&Mp(n),t.callbackPriority=2,t.callbackNode=null,2}function MM(t,e){if(Rt!==0&&Rt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(sd()&&t.callbackNode!==a)return null;var n=Je;return n=Vf(t,t===gt?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(fM(t,n,e),SM(t,qa()),t.callbackNode!=null&&t.callbackNode===a?MM.bind(null,t):null)}function My(t,e){if(sd())return null;fM(t,e,!0)}function PL(){qL(function(){(tt&6)!==0?ug(sv,DL):vM()})}function Jg(){if(Zi===0){var t=Zs;t===0&&(t=Ac,Ac<<=1,(Ac&261888)===0&&(Ac=256)),Zi=t}return Zi}function by(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Zc(t)}function UL(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=by((i[Ua]||null).action),r=n.submitter;r&&(e=(e=r[Ua]||null)?by(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new qf("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Zi!==0){var l=new FormData(i,r);Tm(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(i,r),Tm(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(Vc=0;Vc<pm.length;Vc++)Gc=pm[Vc],Cy=Gc.toLowerCase(),Ty=Gc[0].toUpperCase()+Gc.slice(1),An(Cy,"on"+Ty);var Gc,Cy,Ty,Vc;An(Uv,"onAnimationEnd");An(Ov,"onAnimationIteration");An(Nv,"onAnimationStart");An("dblclick","onDoubleClick");An("focusin","onFocus");An("focusout","onBlur");An(XT,"onTransitionRun");An(WT,"onTransitionStart");An(YT,"onTransitionCancel");An(Bv,"onTransitionEnd");lo("onMouseEnter",["mouseout","mouseover"]);lo("onMouseLeave",["mouseout","mouseover"]);lo("onPointerEnter",["pointerout","pointerover"]);lo("onPointerLeave",["pointerout","pointerover"]);er("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));er("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));er("onBeforeInput",["compositionend","keypress","textInput","paste"]);er("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));er("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));er("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),OL=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yl));function bM(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){_f(f)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(f){_f(f)}i.currentTarget=null,s=l}}}}function We(t,e){var a=e[y_];a===void 0&&(a=e[y_]=new Set);var n=t+"__bubble";a.has(n)||(CM(e,t,2,!1),a.add(n))}function Xp(t,e,a){var n=0;e&&(n|=4),CM(a,t,n,e)}var qc="_reactListening"+Math.random().toString(36).slice(2);function Qg(t){if(!t[qc]){t[qc]=!0,mv.forEach(function(a){a!=="selectionchange"&&(OL.has(a)||Xp(a,!1,t),Xp(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[qc]||(e[qc]=!0,Xp("selectionchange",!1,e))}}function CM(t,e,a,n){switch(ZM(e)){case 2:var i=AA;break;case 8:i=EA;break;default:i=ix}a=i.bind(null,e,a,t),i=void 0,!cm||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function Wp(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Fs(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}bv(function(){var u=s,f=hg(a),h=[];e:{var d=Fv.get(t);if(d!==void 0){var p=qf,x=t;switch(t){case"keypress":if(Jc(a)===0)break e;case"keydown":case"keyup":p=ST;break;case"focusin":x="focus",p=Ep;break;case"focusout":x="blur",p=Ep;break;case"beforeblur":case"afterblur":p=Ep;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=A_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=uT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=LT;break;case Uv:case Ov:case Nv:p=dT;break;case Bv:p=ET;break;case"scroll":case"scrollend":p=oT;break;case"wheel":p=IT;break;case"copy":case"cut":case"paste":p=pT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=w_;break;case"submit":p=CT;break;case"toggle":case"beforetoggle":p=DT}var v=(e&4)!==0,m=!v&&(t==="scroll"||t==="scrollend"),c=v?d!==null?d+"Capture":null:d;v=[];for(var g=u,y;g!==null;){var _=g;if(y=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||y===null||c===null||(_=zl(g,c),_!=null&&v.push(Zl(g,_,y))),m)break;g=g.return}0<v.length&&(d=new p(d,x,null,a,f),h.push({event:d,listeners:v}))}}if((e&7)===0){e:{if(p=t==="mouseover"||t==="pointerover",d=t==="mouseout"||t==="pointerout",p&&a!==um&&(x=a.relatedTarget||a.fromElement)&&(Fs(x)||x[So]))break e;(d||p)&&(x=f.window===f?f:(p=f.ownerDocument)?p.defaultView||p.parentWindow:window,d?(p=a.relatedTarget||a.toElement,d=u,p=p?Fs(p):null,p!==null&&(m=eu(p),v=p.tag,p!==m||v!==5&&v!==27&&v!==6)&&(p=null)):(d=null,p=u),d!==p&&(v=A_,_="onMouseLeave",c="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(v=w_,_="onPointerLeave",c="onPointerEnter",g="pointer"),m=d==null?x:Ml(d),y=p==null?x:Ml(p),x=new v(_,g+"leave",d,a,f),x.target=m,x.relatedTarget=y,_=null,Fs(f)===u&&(v=new v(c,g+"enter",p,a,f),v.target=y,v.relatedTarget=m,_=v),m=_,v=d&&p?Qp(d,p,NL):null,d!==null&&Ly(h,x,d,v,!1),p!==null&&m!==null&&Ly(h,m,p,v,!0)))}e:{if(d=u?Ml(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var T=P_;else if(D_(d))if(wv)T=VT;else{T=kT;var L=zT}else p=d.nodeName,!p||p.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?u&&dg(u.elementType)&&(T=P_):T=HT;if(T&&(T=T(t,u))){Ev(h,T,a,f);break e}L&&L(t,d,u)}switch(L=u?Ml(u):window,t){case"focusin":(D_(L)||L.contentEditable==="true")&&(qr=L,dm=u,Al=null);break;case"focusout":Al=dm=qr=null;break;case"mousedown":hm=!0;break;case"contextmenu":case"mouseup":case"dragend":hm=!1,B_(h,a,f);break;case"selectionchange":if(qT)break;case"keydown":case"keyup":B_(h,a,f)}var E;if(gg)e:{switch(t){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Gr?Lv(t,a)&&(I="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(I="onCompositionStart");I&&(Tv&&a.locale!=="ko"&&(Gr||I!=="onCompositionStart"?I==="onCompositionEnd"&&Gr&&(E=Cv()):(qi=f,pg="value"in qi?qi.value:qi.textContent,Gr=!0)),L=zf(u,I),0<L.length&&(I=new E_(I,t,null,a,f),h.push({event:I,listeners:L}),E?I.data=E:(E=Av(a),E!==null&&(I.data=E)))),(E=UT?OT(t,a):NT(t,a))&&(I=zf(u,"onBeforeInput"),0<I.length&&(L=new E_("onBeforeInput","beforeinput",null,a,f),h.push({event:L,listeners:I}),L.data=E)),UL(h,t,u,a,f)}bM(h,e)})}function Zl(t,e,a){return{instance:t,listener:e,currentTarget:a}}function zf(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=zl(t,a),i!=null&&n.unshift(Zl(t,i,s)),i=zl(t,e),i!=null&&n.push(Zl(t,i,s))),t.tag===3)return n;t=t.return}return[]}function NL(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Ly(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=zl(a,s),u!=null&&r.unshift(Zl(a,u,l))):i||(u=zl(a,s),u!=null&&r.push(Zl(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var BL=/\r\n?/g,FL=/\u0000|\uFFFD/g;function Ay(t){return(typeof t=="string"?t:""+t).replace(BL,`
`).replace(FL,"")}function TM(t,e){return e=Ay(e),Ay(t)===e}function lt(t,e,a,n,i,s){switch(a){case"children":if(typeof n=="string")e==="body"||e==="textarea"&&n===""||uo(t,n);else if(typeof n=="number"||typeof n=="bigint")e!=="body"&&uo(t,""+n);else return;break;case"className":Ic(t,"class",n);break;case"tabIndex":Ic(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Ic(t,a,n);break;case"style":Mv(t,n,s);return;case"data":if(e!=="object"){Ic(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Zc(n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&lt(t,e,"name",i.name,i,null),lt(t,e,"formEncType",i.formEncType,i,null),lt(t,e,"formMethod",i.formMethod,i,null),lt(t,e,"formTarget",i.formTarget,i,null)):(lt(t,e,"encType",i.encType,i,null),lt(t,e,"method",i.method,i,null),lt(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=Zc(n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=qn);return;case"onScroll":n!=null&&We("scroll",t);return;case"onScrollEnd":n!=null&&We("scrollend",t);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Y(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Y(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=Zc(n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":We("beforetoggle",t),We("toggle",t),Yc(t,"popover",n);break;case"xlinkActuate":li(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":li(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":li(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":li(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":li(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":li(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":li(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":li(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":li(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Yc(t,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=sT.get(a)||a,Yc(t,a,n);else return}et=!0}function Jm(t,e,a,n,i,s){switch(a){case"style":Mv(t,n,s);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Y(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Y(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof n=="string")uo(t,n);else if(typeof n=="number"||typeof n=="bigint")uo(t,""+n);else return;break;case"onScroll":n!=null&&We("scroll",t);return;case"onScrollEnd":n!=null&&We("scrollend",t);return;case"onClick":n!=null&&(t.onclick=qn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!gv.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),s=a.slice(2,i?a.length-7:void 0),e=t[Ua]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(s,e,i),typeof n=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(s,n,i);break e}et=!0,a in t?t[a]=n:n===!0?t.setAttribute(a,""):Yc(t,a,n)}return}et=!0}function oa(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":We("error",t),We("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,e));default:lt(t,e,s,r,a,null)}}i&&lt(t,e,"srcSet",a.srcSet,a,null),n&&lt(t,e,"src",a.src,a,null);return;case"input":We("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var f=a[n];if(f!=null)switch(n){case"name":i=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":u=f;break;case"value":s=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(Y(137,e));break;default:lt(t,e,n,f,a,null)}}yv(t,s,o,l,u,r,i,!1);return;case"select":We("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:lt(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?jr(t,!!n,e,!1):a!=null&&jr(t,!!n,a,!0);return;case"textarea":We("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(Y(91));break;default:lt(t,e,r,o,a,null)}Sv(t,n,i,s);return;case"option":for(l in a)if(a.hasOwnProperty(l)&&(n=a[l],n!=null))switch(l){case"selected":t.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:lt(t,e,l,n,a,null)}return;case"dialog":We("beforetoggle",t),We("toggle",t),We("cancel",t),We("close",t);break;case"iframe":case"object":We("load",t);break;case"video":case"audio":for(n=0;n<Yl.length;n++)We(Yl[n],t);break;case"image":We("error",t),We("load",t);break;case"details":We("toggle",t);break;case"embed":case"source":case"link":We("error",t),We("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,e));default:lt(t,e,u,n,a,null)}return;default:if(dg(e)){for(f in a)a.hasOwnProperty(f)&&(n=a[f],n!==void 0&&Jm(t,e,f,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&lt(t,e,o,n,a,null))}var zL={};function kL(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,f=null;for(p in a){var h=a[p];if(a.hasOwnProperty(p)&&h!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=h;default:n.hasOwnProperty(p)||lt(t,e,p,null,n,h)}}for(var d in n){var p=n[d];if(h=a[d],n.hasOwnProperty(d)&&(p!=null||h!=null))switch(d){case"type":p!==h&&(et=!0),s=p;break;case"name":p!==h&&(et=!0),i=p;break;case"checked":p!==h&&(et=!0),u=p;break;case"defaultChecked":p!==h&&(et=!0),f=p;break;case"value":p!==h&&(et=!0),r=p;break;case"defaultValue":p!==h&&(et=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(Y(137,e));break;default:p!==h&&lt(t,e,d,p,n,h)}}lm(t,r,o,l,u,f,s,i);return;case"select":p=r=o=d=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":p=l;default:n.hasOwnProperty(s)||lt(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":s!==l&&(et=!0),d=s;break;case"defaultValue":s!==l&&(et=!0),o=s;break;case"multiple":s!==l&&(et=!0),r=s;default:s!==l&&lt(t,e,i,s,n,l)}e=o,a=r,n=p,d!=null?jr(t,!!a,d,!1):!!n!=!!a&&(e!=null?jr(t,!!a,e,!0):jr(t,!!a,a?[]:"",!1));return;case"textarea":p=d=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:lt(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":i!==s&&(et=!0),d=i;break;case"defaultValue":i!==s&&(et=!0),p=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(Y(91));break;default:i!==s&&lt(t,e,r,i,n,s)}vv(t,d,p);return;case"option":for(var x in a)if(d=a[x],a.hasOwnProperty(x)&&d!=null&&!n.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:lt(t,e,x,null,n,d)}for(l in n)if(d=n[l],p=a[l],n.hasOwnProperty(l)&&d!==p&&(d!=null||p!=null))switch(l){case"selected":d!==p&&(et=!0),t.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:lt(t,e,l,d,n,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var v in a)d=a[v],a.hasOwnProperty(v)&&d!=null&&!n.hasOwnProperty(v)&&lt(t,e,v,null,n,d);for(u in n)if(d=n[u],p=a[u],n.hasOwnProperty(u)&&d!==p&&(d!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(Y(137,e));break;default:lt(t,e,u,d,n,p)}return;default:if(dg(e)){for(var m in a)d=a[m],a.hasOwnProperty(m)&&d!==void 0&&!n.hasOwnProperty(m)&&Jm(t,e,m,void 0,n,d);for(f in n)d=n[f],p=a[f],!n.hasOwnProperty(f)||d===p||d===void 0&&p===void 0||Jm(t,e,f,d,n,p);return}}for(var c in a)d=a[c],a.hasOwnProperty(c)&&d!=null&&!n.hasOwnProperty(c)&&lt(t,e,c,null,n,d);for(h in n)d=n[h],p=a[h],!n.hasOwnProperty(h)||d===p||d==null&&p==null||lt(t,e,h,d,n,p)}function Ey(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function HL(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&Ey(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var f=l.transferSize,h=l.initiatorType;f&&Ey(h)&&(l=l.responseEnd,r+=f*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Qm=null,jm=null;function Kl(t){return t.nodeType===9?t:t.ownerDocument}function wy(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function LM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function AM(t,e,a,n){return a=Kl(a).createElement(t),a[na]=n,a[Ua]=e,oa(a,t,e),$t(a),a}function $m(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Yp=null;function VL(){var t=window.event;return t&&t.type==="popstate"?t===Yp?!1:(Yp=t,!0):(Yp=null,!1)}var jg=typeof setTimeout=="function"?setTimeout:void 0,GL=typeof clearTimeout=="function"?clearTimeout:void 0,Iy=typeof Promise=="function"?Promise:void 0,Ry=typeof requestAnimationFrame=="function"?requestAnimationFrame:jg,qL=typeof queueMicrotask=="function"?queueMicrotask:typeof Iy<"u"?function(t){return Iy.resolve(null).then(t).catch(XL)}:jg;function XL(t){setTimeout(function(){throw t})}function fs(t){return t==="head"}function Dy(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),vo(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Kp(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Kp(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[iu]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&Kp(t.ownerDocument.body);a=i}while(a);vo(e)}function Py(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function EM(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var n=1;else for(var i=n=0;i<e.length;i++){var s=e[i];0<s.width&&0<s.height&&n++}n===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function wM(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function IM(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function eg(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return IM(e,a,t)}function WL(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return IM(e,a,t)}function YL(t){return t.documentElement.clientHeight}function ZL(t){this.addEventListener("load",t),this.addEventListener("error",t)}function KL(t,e,a,n,i,s,r,o,l){var u=e.nodeType===9?e:e.ownerDocument;try{var f=u.startViewTransition({update:function(){var d=u.defaultView,p=d.navigation&&d.navigation.transition,x=u.fonts.status;n();var v=[];if(x==="loaded"&&(YL(u),u.fonts.status==="loading"&&v.push(u.fonts.ready)),x=v.length,t!==null)for(var m=t.suspenseyImages,c=0,g=0;g<m.length;g++){var y=m[g];if(!y.complete){var _=y.getBoundingClientRect();if(0<_.bottom&&0<_.right&&_.top<d.innerHeight&&_.left<d.innerWidth){if(c+=VM(y),c>cf){v.length=x;break}y=new Promise(ZL.bind(y)),v.push(y)}}}if(0<v.length)return d=Promise.race([Promise.all(v),new Promise(function(T){return setTimeout(T,500)})]).then(i,i),(p?Promise.allSettled([p.finished,d]):d).then(s,s);if(i(),p)return p.finished.then(s,s);s()},types:a});u.__reactViewTransition=f;var h=[];return f.ready.then(function(){for(var d=u.documentElement.getAnimations({subtree:!0}),p=0;p<d.length;p++){var x=d[p],v=x.effect,m=v.pseudoElement;if(m!=null&&m.startsWith("::view-transition")){h.push(x),x=v.getKeyframes();for(var c=m=void 0,g=!0,y=0;y<x.length;y++){var _=x[y],T=_.width;if(m===void 0)m=T;else if(m!==T){g=!1;break}if(T=_.height,c===void 0)c=T;else if(c!==T){g=!1;break}delete _.width,delete _.height,_.transform==="none"&&delete _.transform}g&&m!==void 0&&c!==void 0&&(v.setKeyframes(x),g=getComputedStyle(v.target,v.pseudoElement),g.width!==m||g.height!==c)&&(g=x[0],g.width=m,g.height=c,g=x[x.length-1],g.width=m,g.height=c,v.setKeyframes(x))}}r()},function(d){u.__reactViewTransition===f&&(u.__reactViewTransition=null);try{if(typeof d=="object"&&d!==null)switch(d.name){case"InvalidStateError":(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null)}d!==null&&l(d)}finally{n(),i(),r()}}),f.finished.finally(function(){for(var d=0;d<h.length;d++)h[d].cancel();u.__reactViewTransition===f&&(u.__reactViewTransition=null),o()}),f}catch{return n(),i(),r(),null}}function zs(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}zs.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:xt({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};zs.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var s=a[i].effect;s!==null&&s.target===t&&s.pseudoElement===e&&n.push(a[i])}return n};zs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function RM(t){return{name:t,group:new zs("group",t),imagePair:new zs("image-pair",t),old:new zs("old",t),new:new zs("new",t)}}function Ka(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ka.prototype.addEventListener=function(t,e,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(DM(s,t,e,a)===-1){var r=this,o=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(l){r.removeEventListener(t,e,a),typeof e=="function"?e.call(this,l):e.handleEvent(l)}),n!==null&&(i=r.removeEventListener.bind(r,t,e,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=go(a),s.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:o,cleanup:i}),Pa(this._fragmentFiber.child,!1,JL,t,o,n)}this._eventListeners=s}};function JL(t,e,a,n){return Xt(t).addEventListener(e,a,n),!1}Ka.prototype.removeEventListener=function(t,e,a){var n=this._eventListeners;if(n!==null&&(e=DM(n,t,e,a),e!==-1)){var i=n[e];a=i.attachedListener;var s=i.cleanup;i=go(i.optionsOrUseCapture),Pa(this._fragmentFiber.child,!1,QL,t,a,i),n.splice(e,1),s!==null&&s()}};function QL(t,e,a,n){return Xt(t).removeEventListener(e,a,n),!1}function go(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Uy(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function DM(t,e,a,n){if(t.length===0)return-1;n=Uy(n);for(var i=0;i<t.length;i++){var s=t[i];if(s.type===e&&s.listener===a&&Uy(s.optionsOrUseCapture)===n)return i}return-1}Ka.prototype.dispatchEvent=function(t){var e=$s(this._fragmentFiber);if(e===null)return!0;e=Xt(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var n=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var s=a[i];n.addEventListener(s.type,s.attachedListener,go(s.optionsOrUseCapture))}if(e.appendChild(n),t=n.dispatchEvent(t),a)for(i=0;i<a.length;i++)s=a[i],n.removeEventListener(s.type,s.attachedListener,go(s.optionsOrUseCapture));return e.removeChild(n),t}return e.dispatchEvent(t)};Ka.prototype.focus=function(t){Pa(this._fragmentFiber.child,!0,PM,t,void 0,void 0)};function PM(t,e){return t.tag===6?!1:(t=Xt(t),uA(t,e))}Ka.prototype.focusLast=function(t){var e=[];Pa(this._fragmentFiber.child,!0,$g,e,void 0,void 0);for(var a=e.length-1;0<=a&&!PM(e[a],t);a--);};function $g(t,e){return e.push(t),!1}Ka.prototype.blur=function(){var t=$s(this._fragmentFiber);t!==null&&(t=Xt(t),t=Kl(t).activeElement,t!==null&&Pa(this._fragmentFiber.child,!1,jL,t,void 0,void 0))};function jL(t,e){return t.tag===6?!1:(t=Xt(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Ka.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),Pa(this._fragmentFiber.child,!1,$L,t,void 0,void 0)};function $L(t,e){return t.tag===6||(t=Xt(t),e.observe(t)),!1}Ka.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),Pa(this._fragmentFiber.child,!1,eA,t,void 0,void 0);for(var a=e=0;a<Tn.length;a++){var n=Tn[a];n.fragmentInstance===this&&n.observer===t?t.unobserve(n.instance):Tn[e++]=n}Tn.length=e}};function eA(t,e){return t.tag===6||(t=Xt(t),e.unobserve(t)),!1}var Tn=[],Zp=!1;function tA(t,e,a){Tn.push({fragmentInstance:t,observer:e,instance:a}),Zp||(Zp=!0,cA(function(){Zp=!1;var n=Tn;Tn=[];for(var i=0;i<n.length;i++){var s=n[i];s.observer.unobserve(s.instance)}}))}Ka.prototype.getClientRects=function(){var t=[];return Pa(this._fragmentFiber.child,!1,aA,t,void 0,void 0),t};function aA(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=Xt(t),e.push.apply(e,t.getClientRects());return!1}Ka.prototype.getRootNode=function(t){var e=$s(this._fragmentFiber);return e===null?this:Xt(e).getRootNode(t)};Ka.prototype.compareDocumentPosition=function(t){var e=$s(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];Pa(this._fragmentFiber.child,!1,$g,a,void 0,void 0);var n=Xt(e);if(a.length===0){if(a=n,h_(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var i=n=a.compareDocumentPosition(t);return a===t?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=tv(e)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=Xt(a).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=Xt(a[0]),i=Xt(a[a.length-1]);var s=h_(this._fragmentFiber)?e.parentElement:n;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=e.compareDocumentPosition(t),o=i.compareDocumentPosition(t),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=n&&e===t||s&&i===t||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&e===t||!s&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||nA(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function nA(t,e,a,n,i){var s=Fs(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===e||s.alternate===e)){a=!0;break e}s=s.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=i.ownerDocument,i===s||i===s.documentElement||i===s.body;e:{for(s=e,e=$s(e);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==e&&s.alternate!==e)){s=!0;break e}s=s.return}s=!1}return s}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!s)&&!(e=s===a)&&(e=Qp(a,s,p_),e===null?e=!1:(Pa(e,!0,P1,s,a),s=zr,zr=null,e=s!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!s)&&!(e=s===n)&&(e=Qp(n,s,p_),e===null?e=!1:(Pa(e,!0,U1,s,n),s=zr,Jp=zr=null,e=s!==null)),e):!1}function Oy(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ka.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(Y(566));var e=[];Pa(this._fragmentFiber.child,!1,$g,e,void 0,void 0);var a=t!==!1;if(e.length===0){var n=tv(this._fragmentFiber);if(n=a?n[1]||n[0]||$s(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){t=Xt(n),Oy(t,a);return}if(n=Xt(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(t);return}n.scrollIntoView(t)}}for(n=a?e.length-1:0;n!==(a?-1:e.length);){var i=e[n];i.tag===6?(i=Xt(i),Oy(i,a)):Xt(i).scrollIntoView(t),n+=a?-1:1}};function iA(t,e){return t=Xt(t),UM(t,e),!1}function UM(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function OM(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.addEventListener(i.type,i.attachedListener,go(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){for(var r=0,o=0;o<Tn.length;o++){var l=Tn[o];(l.fragmentInstance!==e||l.observer!==s||l.instance!==t)&&(Tn[r++]=l)}Tn.length=r,s.observe(t)}),UM(t,e))}function sA(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.removeEventListener(i.type,i.attachedListener,go(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){typeof s.rootMargin=="string"?tA(e,s,t):s.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function tg(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":tg(a),Gf(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function rA(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[iu])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=hn(t.nextSibling),t===null)break}return null}function oA(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=hn(t.nextSibling),t===null))return null;return t}function NM(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=hn(t.nextSibling),t===null))return null;return t}function ag(t){return t.data==="$?"||t.data==="$~"}function ex(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function lA(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function hn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var ng=null;function Ny(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return hn(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function By(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function uA(t,e){function a(){n=!0}if(t.ownerDocument.activeElement===t)return!0;var n=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return n}function cA(t){Ry(function(){Ry(function(e){return t(e)})})}function BM(t,e,a){switch(e=Kl(a),t){case"html":if(t=e.documentElement,!t)throw Error(Y(452));return t;case"head":if(t=e.head,!t)throw Error(Y(453));return t;case"body":if(t=e.body,!t)throw Error(Y(454));return t;default:throw Error(Y(451))}}function FM(t,e,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&lt(t,e,n,null,zL,i)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===qn&&(t.onclick=null),Gf(t)}function Kp(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Gf(t)}var pn=new Map,Fy=new Set;function Jl(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Mi=at.d;at.d={f:fA,r:dA,D:hA,C:pA,L:mA,m:gA,X:_A,S:xA,M:yA};function fA(){var t=Mi.f(),e=nd();return t||e}function dA(t){var e=Mo(t);e!==null&&e.tag===5&&e.type==="form"?MS(e):Mi.r(t)}var Lo=typeof document>"u"?null:document;function zM(t,e,a){var n=Lo;if(n&&typeof e=="string"&&e){var i=cn(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Fy.has(i)||(Fy.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),oa(e,"link",t),$t(e),n.head.appendChild(e)))}}function hA(t){Mi.D(t),zM("dns-prefetch",t,null)}function pA(t,e){Mi.C(t,e),zM("preconnect",t,e)}function mA(t,e,a){Mi.L(t,e,a);var n=Lo;if(n&&t&&e){var i='link[rel="preload"][as="'+cn(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+cn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+cn(a.imageSizes)+'"]')):i+='[href="'+cn(t)+'"]';var s=i;switch(e){case"style":s=xo(t);break;case"script":s=Ao(t)}if(!(pn.has(s)||(t=xt({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),pn.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(cu(s))||e==="script"&&n.querySelector(fu(s))))){var r=n.createElement("link");oa(r,"link",t),e==="style"&&(r[xf]=!0,r.onload=r.onerror=function(){pv(r)}),$t(r),n.head.appendChild(r)}}}function gA(t,e){Mi.m(t,e);var a=Lo;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+cn(n)+'"][href="'+cn(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Ao(t)}if(!pn.has(s)&&(t=xt({rel:"modulepreload",href:t},e),pn.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fu(s)))return}n=a.createElement("link"),oa(n,"link",t),$t(n),a.head.appendChild(n)}}}function xA(t,e,a){Mi.S(t,e,a);var n=Lo;if(n&&t){var i=Qr(n).hoistableStyles,s=xo(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(cu(s)))o.loading=5;else{t=xt({rel:"stylesheet",href:t,"data-precedence":e},a),(a=pn.get(s))&&tx(t,a);var l=r=n.createElement("link");$t(l),oa(l,"link",t),l._p=new Promise(function(u,f){l.onload=u,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,lf(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function _A(t,e){Mi.X(t,e);var a=Lo;if(a&&t){var n=Qr(a).hoistableScripts,i=Ao(t),s=n.get(i);s||(s=a.querySelector(fu(i)),s||(t=xt({src:t,async:!0},e),(e=pn.get(i))&&ax(t,e),s=a.createElement("script"),$t(s),oa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function yA(t,e){Mi.M(t,e);var a=Lo;if(a&&t){var n=Qr(a).hoistableScripts,i=Ao(t),s=n.get(i);s||(s=a.querySelector(fu(i)),s||(t=xt({src:t,async:!0,type:"module"},e),(e=pn.get(i))&&ax(t,e),s=a.createElement("script"),$t(s),oa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function zy(t,e,a,n){var i=(i=Ki.current)?Jl(i):null;if(!i)throw Error(Y(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=xo(a.href),e=Qr(i).hoistableStyles,n=e.get(a),n||(n={type:"style",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=xo(a.href);var s=Qr(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(cu(t)))?s._p||(r.instance=s,r.state.loading=5):(s=pn.get(t),s||(s={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},pn.set(t,s)),vA(i,t,s,r.state))),e&&n===null)throw Error(Y(528,""));return r}if(e&&n!==null)throw Error(Y(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=Ao(a),e=Qr(i).hoistableScripts,n=e.get(a),n||(n={type:"script",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(Y(444,t))}}function xo(t){return'href="'+cn(t)+'"'}function cu(t){return'link[rel="stylesheet"]['+t+"]"}function kM(t){return xt({},t,{"data-precedence":t.precedence,precedence:null})}function vA(t,e,a,n){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[xf]!==!0){n.loading=1;return}}else e=t.createElement("link"),e[xf]=!0,e.onload=e.onerror=pv.bind(null,e),oa(e,"link",a),$t(e),t.head.appendChild(e);n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2})}function Ao(t){return'[src="'+cn(t)+'"]'}function fu(t){return"script[async]"+t}function ky(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+cn(a.href)+'"]');if(n)return e.instance=n,$t(n),n;var i=xt({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),$t(n),oa(n,"style",i),lf(n,a.precedence,t),e.instance=n;case"stylesheet":i=xo(a.href);var s=t.querySelector(cu(i));if(s)return e.state.loading|=4,e.instance=s,$t(s),s;n=kM(a),(i=pn.get(i))&&tx(n,i),s=(t.ownerDocument||t).createElement("link"),$t(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),oa(s,"link",n),e.state.loading|=4,lf(s,a.precedence,t),e.instance=s;case"script":return s=Ao(a.src),(i=t.querySelector(fu(s)))?(e.instance=i,$t(i),i):(n=a,(i=pn.get(s))&&(n=xt({},a),ax(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),$t(i),oa(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(Y(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,lf(n,a.precedence,t));return e.instance}function lf(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function tx(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function ax(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var uf=null;function Hy(t,e,a){if(uf===null){var n=new Map,i=uf=new Map;i.set(a,n)}else i=uf,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[iu]||s[na]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function ig(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function SA(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Vy(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function HM(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function VM(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Gy(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=VM(e),t.suspenseyImages.push(e)),t=CA.bind(t),e.decode().then(t,t))}function MA(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=xo(n.href),s=e.querySelector(cu(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Ql.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,$t(s);return}s=e.ownerDocument||e,n=kM(n),(i=pn.get(i))&&tx(n,i),s=s.createElement("link"),$t(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),oa(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Ql.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var cf=0;function bA(t,e){return t.stylesheets&&t.count===0&&ff(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&ff(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&cf===0&&(cf=62500*HL());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ff(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>cf?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function GM(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ff(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Ql(){this.count--,GM(this)}function CA(){this.imgCount--,GM(this)}var kf=null;function ff(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,kf=new Map,e.forEach(TA,t),kf=null,Ql.call(t))}function TA(t,e){if(!(e.state.loading&4)){var a=kf.get(t);if(a)var n=a.get(null);else{a=new Map,kf.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=Ql.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var _o={$$typeof:Gn,Provider:null,Consumer:null,_currentValue:ks,_currentValue2:ks,_threadCount:0};function LA(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bp(0),this.hiddenUpdates=bp(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function qM(t,e,a,n,i,s,r,o,l,u,f,h){return t=new LA(t,e,a,r,l,u,f,h,o),e=1,s===!0&&(e|=24),s=Ra(3,null,null,e),t.current=s,s.stateNode=t,e=Mg(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},Tg(s),t}function XM(t){return t?(t=Yr,t):Yr}function WM(t,e,a,n,i,s){i=XM(i),n.context===null?n.context=i:n.pendingContext=i,n=Qi(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=ji(t,n,e),a!==null&&(Da(a,t,e),wl(a,t,e))}function qy(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function nx(t,e){qy(t,e),(t=t.alternate)&&qy(t,e)}function YM(t){if(t.tag===13||t.tag===31){var e=ar(t,67108864);e!==null&&Da(e,t,67108864),nx(t,67108864)}}function Xy(t){if(t.tag===13||t.tag===31){var e=Ya();e=cg(e);var a=ar(t,e);a!==null&&Da(a,t,e),nx(t,e)}}var yo=!0;function AA(t,e,a,n){var i=Ie.T;Ie.T=null;var s=at.p;try{at.p=2,ix(t,e,a,n)}finally{at.p=s,Ie.T=i}}function EA(t,e,a,n){var i=Ie.T;Ie.T=null;var s=at.p;try{at.p=8,ix(t,e,a,n)}finally{at.p=s,Ie.T=i}}function ix(t,e,a,n){if(yo){var i=sg(n);if(i===null)Wp(t,e,n,Hf,a),Wy(t,n);else if(IA(i,t,e,a,n))n.stopPropagation();else if(Wy(t,n),e&4&&-1<wA.indexOf(t)){for(;i!==null;){var s=Mo(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Os(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Wa(r);o.entanglements[1]|=l,r&=~l}Qn(s),(tt&6)===0&&(Of=qa()+500,uu(0,!1))}}break;case 31:case 13:o=ar(s,2),o!==null&&Da(o,s,2),nd(),nx(s,2)}if(s=sg(n),s===null&&Wp(t,e,n,Hf,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else Wp(t,e,n,null,a)}}function sg(t){return t=hg(t),sx(t)}var Hf=null;function sx(t){if(Hf=null,t=Fs(t),t!==null){var e=eu(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=jy(e),t!==null)return t;t=null}else if(a===31){if(t=$y(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Hf=t,null}function ZM(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(G1()){case sv:return 2;case rv:return 8;case gf:case q1:return 32;case ov:return 268435456;default:return 32}default:return 32}}var rg=!1,as=null,ns=null,is=null,jl=new Map,$l=new Map,Vi=[],wA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wy(t,e){switch(t){case"focusin":case"focusout":as=null;break;case"dragenter":case"dragleave":ns=null;break;case"mouseover":case"mouseout":is=null;break;case"pointerover":case"pointerout":jl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":$l.delete(e.pointerId)}}function _l(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Mo(e),e!==null&&YM(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function IA(t,e,a,n,i){switch(e){case"focusin":return as=_l(as,t,e,a,n,i),!0;case"dragenter":return ns=_l(ns,t,e,a,n,i),!0;case"mouseover":return is=_l(is,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return jl.set(s,_l(jl.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,$l.set(s,_l($l.get(s)||null,t,e,a,n,i)),!0}return!1}function KM(t){var e=Fs(t.target);if(e!==null){var a=eu(e);if(a!==null){if(e=a.tag,e===13){if(e=jy(a),e!==null){t.blockedOn=e,__(t.priority,function(){Xy(a)});return}}else if(e===31){if(e=$y(a),e!==null){t.blockedOn=e,__(t.priority,function(){Xy(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function df(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=sg(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);um=n,a.target.dispatchEvent(n),um=null}else return e=Mo(a),e!==null&&YM(e),t.blockedOn=a,!1;e.shift()}return!0}function Yy(t,e,a){df(t)&&a.delete(e)}function RA(){rg=!1,as!==null&&df(as)&&(as=null),ns!==null&&df(ns)&&(ns=null),is!==null&&df(is)&&(is=null),jl.forEach(Yy),$l.forEach(Yy)}function Xc(t,e){t.blockedOn===e&&(t.blockedOn=null,rg||(rg=!0,Wt.unstable_scheduleCallback(Wt.unstable_NormalPriority,RA)))}var Wc=null;function Zy(t){Wc!==t&&(Wc=t,Wt.unstable_scheduleCallback(Wt.unstable_NormalPriority,function(){Wc===t&&(Wc=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(sx(n||a)===null)continue;break}var s=Mo(a);s!==null&&(t.splice(e,3),e-=3,Tm(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function vo(t){function e(l){return Xc(l,t)}as!==null&&Xc(as,t),ns!==null&&Xc(ns,t),is!==null&&Xc(is,t),jl.forEach(e),$l.forEach(e);for(var a=0;a<Vi.length;a++){var n=Vi[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Vi.length&&(a=Vi[0],a.blockedOn===null);)KM(a),a.blockedOn===null&&Vi.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[Ua]||null;if(typeof s=="function")r||Zy(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[Ua]||null)o=r.formAction;else if(sx(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),Zy(a)}}}function JM(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function rx(t){this._internalRoot=t}rd.prototype.render=rx.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Y(409));var a=e.current,n=Ya();WM(a,n,t,e,null,null)};rd.prototype.unmount=rx.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;WM(t.current,2,null,t,null,null),nd(),e[So]=null}};function rd(t){this._internalRoot=t}rd.prototype.unstable_scheduleHydration=function(t){if(t){var e=hv();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Vi.length&&e!==0&&e<Vi[a].priority;a++);Vi.splice(a,0,t),a===0&&KM(t)}};var Ky=Jy.version;if(Ky!=="19.3.1")throw Error(Y(527,Ky,"19.3.1"));at.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Y(188)):(t=Object.keys(t).join(","),Error(Y(268,t)));return t=D1(e),t=t!==null?ev(t):null,t=t===null?null:t.stateNode,t};var DA={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ie,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(yl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!yl.isDisabled&&yl.supportsFiber))try{tu=yl.inject(DA),Xa=yl}catch{}var yl;od.createRoot=function(t,e){if(!Qy(t))throw Error(Y(299));var a=!1,n="",i=IS,s=RS,r=DS;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=qM(t,1,!1,null,null,a,n,null,i,s,r,JM),t[So]=e.current,Qg(t),new rx(e)};od.hydrateRoot=function(t,e,a){if(!Qy(t))throw Error(Y(299));var n=!1,i="",s=IS,r=RS,o=DS,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=qM(t,1,!0,e,a??null,n,i,l,s,r,o,JM),e.context=XM(null),a=e.current,n=Ya(),n=cg(n),i=Qi(n),i.callback=null,ji(a,i,n),a=n,e.current.lanes=a,nu(e,a),Qn(e),t[So]=e.current,Qg(t),new rd(e)};od.version="19.3.1"});var eb=Ui((aP,$M)=>{"use strict";function jM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(jM)}catch(t){console.error(t)}}jM(),$M.exports=QM()});var F=vc(Ir()),JC=vc(eb());var ud=vc(Ir());/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tb=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),PA=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase()),ox=t=>{let e=PA(t);return e.charAt(0).toUpperCase()+e.slice(1)},ld=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim(),ab=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var du=vc(Ir());/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ib=(0,du.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:n,className:i="",children:s,iconNode:r,...o},l)=>(0,du.createElement)("svg",{ref:l,...nb,width:e,height:e,stroke:t,strokeWidth:n?Number(a)*24/Number(e):a,className:ld("lucide",i),...!s&&!ab(o)&&{"aria-hidden":"true"},...o},[...r.map(([u,f])=>(0,du.createElement)(u,f)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Te=(t,e)=>{let a=(0,ud.forwardRef)(({className:n,...i},s)=>(0,ud.createElement)(ib,{ref:s,iconNode:e,className:ld(`lucide-${tb(ox(t))}`,`lucide-${t}`,n),...i}));return a.displayName=ox(t),a};/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var UA=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],ir=Te("activity",UA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var OA=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],hu=Te("arrow-up-right",OA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var NA=[["path",{d:"M22 14v-4",key:"14q9d5"}],["path",{d:"M6 14v-4",key:"14a6bd"}],["rect",{x:"2",y:"6",width:"16",height:"12",rx:"2",key:"13zb55"}]],pu=Te("battery-low",NA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var BA=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],mu=Te("bot",BA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var FA=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],gu=Te("box",FA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zA=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],xu=Te("chevron-down",zA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var kA=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ds=Te("circle-check",kA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var HA=[["path",{d:"M12 6v6h4",key:"135r8i"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],_u=Te("clock-3",HA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var VA=[["rect",{x:"2",y:"6",width:"20",height:"8",rx:"1",key:"1estib"}],["path",{d:"M17 14v7",key:"7m2elx"}],["path",{d:"M7 14v7",key:"1cm7wv"}],["path",{d:"M17 3v3",key:"1v4jwn"}],["path",{d:"M7 3v3",key:"7o6guu"}],["path",{d:"M10 14 2.3 6.3",key:"1023jk"}],["path",{d:"m14 6 7.7 7.7",key:"1s8pl2"}],["path",{d:"m8 6 8 8",key:"hl96qh"}]],Eo=Te("construction",VA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var GA=[["path",{d:"M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16",key:"1v1a37"}],["path",{d:"m14.45 13.39 5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95",key:"fhfbnt"}],["path",{d:"m2 15 6 6",key:"10dquu"}],["path",{d:"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91",key:"1x6kdw"}]],wo=Te("hand-heart",GA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qA=[["path",{d:"M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z",key:"n9s7kx"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],yu=Te("house-heart",qA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var XA=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],vu=Te("map-pin",XA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var WA=[["path",{d:"M5 12h14",key:"1ays0h"}]],Su=Te("minus",WA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var YA=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Mu=Te("pause",YA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ZA=[["path",{d:"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z",key:"wa1lgi"}],["path",{d:"m8.5 8.5 7 7",key:"rvfmvr"}]],Io=Te("pill",ZA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var KA=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],bu=Te("play",KA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var JA=[["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m18 3-4 4h6l-4 4",key:"16psg9"}]],hs=Te("plug-zap",JA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var QA=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Cu=Te("plus",QA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jA=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Tu=Te("rotate-ccw",jA);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $A=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],Lu=Te("route",$A);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eE=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]],Au=Te("scan",eE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tE=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Eu=Te("shield-check",tE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var aE=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],jn=Te("triangle-alert",aE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nE=[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]],ps=Te("user-round",nE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var iE=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}],["path",{d:"M5 12.859a10 10 0 0 1 5.17-2.69",key:"1dl1wf"}],["path",{d:"M19 12.859a10 10 0 0 0-2.007-1.523",key:"4k23kn"}],["path",{d:"M2 8.82a15 15 0 0 1 4.177-2.643",key:"1grhjp"}],["path",{d:"M22 8.82a15 15 0 0 0-11.288-3.764",key:"z3jwby"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Ro=Te("wifi-off",iE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var sE=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],Do=Te("wifi",sE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],wu=Te("x",rE);/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 *//**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var As={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ab=0,zx=1,Eb=2;var kx=1,th=2,ni=3,Ii=0,La=1,yn=2,Ri=0,cr=1,Hx=2,Vx=3,Gx=4,wb=5,bs=100,Ib=101,Rb=102,Db=103,Pb=104,Ub=200,Ob=201,Nb=202,Bb=203,Rd=204,Dd=205,Fb=206,zb=207,kb=208,Hb=209,Vb=210,Gb=211,qb=212,Xb=213,Wb=214,ah=0,nh=1,ih=2,fr=3,sh=4,rh=5,oh=6,lh=7,qx=0,Yb=1,Zb=2,Di=0,Kb=1,Jb=2,Qb=3,jb=4,$b=5,eC=6,tC=7;var Xx=300,yr=301,vr=302,uh=303,ch=304,uc=306,Pd=1e3,Ms=1001,Ud=1002,xn=1003,aC=1004;var cc=1005;var Dn=1006,fh=1007;var ws=1008;var On=1009,Wx=1010,Yx=1011,el=1012,dh=1013,Is=1014,ii=1015,tl=1016,hh=1017,ph=1018,al=1020,Zx=35902,Kx=35899,Jx=1021,Qx=1022,vn=1023,Yo=1026,nl=1027,jx=1028,mh=1029,$x=1030,gh=1031;var xh=1033,fc=33776,dc=33777,hc=33778,pc=33779,_h=35840,yh=35841,vh=35842,Sh=35843,Mh=36196,bh=37492,Ch=37496,Th=37808,Lh=37809,Ah=37810,Eh=37811,wh=37812,Ih=37813,Rh=37814,Dh=37815,Ph=37816,Uh=37817,Oh=37818,Nh=37819,Bh=37820,Fh=37821,zh=36492,kh=36494,Hh=36495,Vh=36283,Gh=36284,qh=36285,Xh=36286;var Bu=2300,Od=2301,Id=2302,Rx=2400,Dx=2401,Px=2402;var nC=3200,iC=3201;var e0=0,sC=1,Pi="",ja="srgb",dr="srgb-linear",Fu="linear",ct="srgb";var ur=7680;var Ux=519,rC=512,oC=513,lC=514,t0=515,uC=516,cC=517,fC=518,dC=519,Ox=35044;var a0="300 es",Rn=2e3,zu=2001;var $n=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},pa=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sb=1234567,Ou=Math.PI/180,Zo=180/Math.PI;function il(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pa[t&255]+pa[t>>8&255]+pa[t>>16&255]+pa[t>>24&255]+"-"+pa[e&255]+pa[e>>8&255]+"-"+pa[e>>16&15|64]+pa[e>>24&255]+"-"+pa[a&63|128]+pa[a>>8&255]+"-"+pa[a>>16&255]+pa[a>>24&255]+pa[n&255]+pa[n>>8&255]+pa[n>>16&255]+pa[n>>24&255]).toLowerCase()}function Xe(t,e,a){return Math.max(e,Math.min(a,t))}function n0(t,e){return(t%e+e)%e}function oE(t,e,a,n,i){return n+(t-e)*(i-n)/(a-e)}function lE(t,e,a){return t!==e?(a-t)/(e-t):0}function Nu(t,e,a){return(1-a)*t+a*e}function uE(t,e,a,n){return Nu(t,e,1-Math.exp(-a*n))}function cE(t,e=1){return e-Math.abs(n0(t,e*2)-e)}function fE(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*(3-2*t))}function dE(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*t*(t*(t*6-15)+10))}function hE(t,e){return t+Math.floor(Math.random()*(e-t+1))}function pE(t,e){return t+Math.random()*(e-t)}function mE(t){return t*(.5-Math.random())}function gE(t){t!==void 0&&(sb=t);let e=sb+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xE(t){return t*Ou}function _E(t){return t*Zo}function yE(t){return(t&t-1)===0&&t!==0}function vE(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function SE(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ME(t,e,a,n,i){let s=Math.cos,r=Math.sin,o=s(a/2),l=r(a/2),u=s((e+n)/2),f=r((e+n)/2),h=s((e-n)/2),d=r((e-n)/2),p=s((n-e)/2),x=r((n-e)/2);switch(i){case"XYX":t.set(o*f,l*h,l*d,o*u);break;case"YZY":t.set(l*d,o*f,l*h,o*u);break;case"ZXZ":t.set(l*h,l*d,o*f,o*u);break;case"XZX":t.set(o*f,l*x,l*p,o*u);break;case"YXY":t.set(l*p,o*f,l*x,o*u);break;case"ZYZ":t.set(l*x,l*p,o*f,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Xo(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ca(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var mc={DEG2RAD:Ou,RAD2DEG:Zo,generateUUID:il,clamp:Xe,euclideanModulo:n0,mapLinear:oE,inverseLerp:lE,lerp:Nu,damp:uE,pingpong:cE,smoothstep:fE,smootherstep:dE,randInt:hE,randFloat:pE,randFloatSpread:mE,seededRandom:gE,degToRad:xE,radToDeg:_E,isPowerOfTwo:yE,ceilPowerOfTwo:vE,floorPowerOfTwo:SE,setQuaternionFromProperEuler:ME,normalize:Ca,denormalize:Xo},Pe=class t{constructor(e=0,a=0){t.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Xe(this.x,e.x,a.x),this.y=Xe(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=Xe(this.x,e,a),this.y=Xe(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],f=n[i+2],h=n[i+3],d=s[r+0],p=s[r+1],x=s[r+2],v=s[r+3];if(o===0){e[a+0]=l,e[a+1]=u,e[a+2]=f,e[a+3]=h;return}if(o===1){e[a+0]=d,e[a+1]=p,e[a+2]=x,e[a+3]=v;return}if(h!==v||l!==d||u!==p||f!==x){let m=1-o,c=l*d+u*p+f*x+h*v,g=c>=0?1:-1,y=1-c*c;if(y>Number.EPSILON){let T=Math.sqrt(y),L=Math.atan2(T,c*g);m=Math.sin(m*L)/T,o=Math.sin(o*L)/T}let _=o*g;if(l=l*m+d*_,u=u*m+p*_,f=f*m+x*_,h=h*m+v*_,m===1-o){let T=1/Math.sqrt(l*l+u*u+f*f+h*h);l*=T,u*=T,f*=T,h*=T}}e[a]=l,e[a+1]=u,e[a+2]=f,e[a+3]=h}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],f=n[i+3],h=s[r],d=s[r+1],p=s[r+2],x=s[r+3];return e[a]=o*x+f*h+l*p-u*d,e[a+1]=l*x+f*d+u*h-o*p,e[a+2]=u*x+f*p+o*d-l*h,e[a+3]=f*x-o*h-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),f=o(i/2),h=o(s/2),d=l(n/2),p=l(i/2),x=l(s/2);switch(r){case"XYZ":this._x=d*f*h+u*p*x,this._y=u*p*h-d*f*x,this._z=u*f*x+d*p*h,this._w=u*f*h-d*p*x;break;case"YXZ":this._x=d*f*h+u*p*x,this._y=u*p*h-d*f*x,this._z=u*f*x-d*p*h,this._w=u*f*h+d*p*x;break;case"ZXY":this._x=d*f*h-u*p*x,this._y=u*p*h+d*f*x,this._z=u*f*x+d*p*h,this._w=u*f*h-d*p*x;break;case"ZYX":this._x=d*f*h-u*p*x,this._y=u*p*h+d*f*x,this._z=u*f*x-d*p*h,this._w=u*f*h+d*p*x;break;case"YZX":this._x=d*f*h+u*p*x,this._y=u*p*h+d*f*x,this._z=u*f*x-d*p*h,this._w=u*f*h-d*p*x;break;case"XZY":this._x=d*f*h-u*p*x,this._y=u*p*h-d*f*x,this._z=u*f*x+d*p*h,this._w=u*f*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],f=a[6],h=a[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-u)*p,this._z=(r-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(s+u)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(s-u)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(r-i)/p,this._x=(s+u)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,f=a._w;return this._x=n*f+r*o+i*u-s*l,this._y=i*f+r*l+s*o-n*u,this._z=s*f+r*u+n*l-i*o,this._w=r*f-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-a;return this._w=p*r+a*this._w,this._x=p*n+a*this._x,this._y=p*i+a*this._y,this._z=p*s+a*this._z,this.normalize(),this}let u=Math.sqrt(l),f=Math.atan2(u,o),h=Math.sin((1-a)*f)/u,d=Math.sin(a*f)/u;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class t{constructor(e=0,a=0,n=0){t.prototype.isVector3=!0,this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(rb.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(rb.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),f=2*(o*a-s*i),h=2*(s*n-r*a);return this.x=a+l*u+r*h-o*f,this.y=n+l*f+o*u-s*h,this.z=i+l*h+s*f-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Xe(this.x,e.x,a.x),this.y=Xe(this.y,e.y,a.y),this.z=Xe(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=Xe(this.x,e,a),this.y=Xe(this.y,e,a),this.z=Xe(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lx.copy(this).projectOnVector(e),this.sub(lx)}reflect(e){return this.sub(lx.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lx=new O,rb=new _n,ze=class t{constructor(e,a,n,i,s,r,o,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let f=this.elements;return f[0]=e,f[1]=i,f[2]=o,f[3]=a,f[4]=s,f[5]=l,f[6]=n,f[7]=r,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],f=n[4],h=n[7],d=n[2],p=n[5],x=n[8],v=i[0],m=i[3],c=i[6],g=i[1],y=i[4],_=i[7],T=i[2],L=i[5],E=i[8];return s[0]=r*v+o*g+l*T,s[3]=r*m+o*y+l*L,s[6]=r*c+o*_+l*E,s[1]=u*v+f*g+h*T,s[4]=u*m+f*y+h*L,s[7]=u*c+f*_+h*E,s[2]=d*v+p*g+x*T,s[5]=d*m+p*y+x*L,s[8]=d*c+p*_+x*E,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8];return a*r*f-a*o*u-n*s*f+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],h=f*r-o*u,d=o*l-f*s,p=u*s-r*l,x=a*h+n*d+i*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=h*v,e[1]=(i*u-f*n)*v,e[2]=(o*n-i*r)*v,e[3]=d*v,e[4]=(f*a-i*l)*v,e[5]=(i*s-o*a)*v,e[6]=p*v,e[7]=(n*l-u*a)*v,e[8]=(r*a-n*s)*v,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return this.premultiply(ux.makeScale(e,a)),this}rotate(e){return this.premultiply(ux.makeRotation(-e)),this}translate(e,a){return this.premultiply(ux.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ux=new ze;function i0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ku(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function hC(){let t=ku("canvas");return t.style.display="block",t}var ob={};function Ko(t){t in ob||(ob[t]=!0,console.warn(t))}function pC(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}var lb=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ub=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bE(){let t={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ct&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ct&&(i.r=Wo(i.r),i.g=Wo(i.g),i.b=Wo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pi?Fu:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ko("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ko("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[dr]:{primaries:e,whitePoint:n,transfer:Fu,toXYZ:lb,fromXYZ:ub,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:ja},outputColorSpaceConfig:{drawingBufferColorSpace:ja}},[ja]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:lb,fromXYZ:ub,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:ja}}}),t}var je=bE();function wi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Wo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Po,Nd=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Po===void 0&&(Po=ku("canvas")),Po.width=e.width,Po.height=e.height;let i=Po.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Po}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=ku("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=wi(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(wi(a[n]/255)*255):a[n]=wi(a[n]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},CE=0,Jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:CE++}),this.uuid=il(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(cx(i[r].image)):s.push(cx(i[r]))}else s=cx(i);n.url=s}return a||(e.images[this.uuid]=n),n}};function cx(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Nd.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var TE=0,fx=new O,en=class t extends $n{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=Ms,i=Ms,s=Dn,r=ws,o=vn,l=On,u=t.DEFAULT_ANISOTROPY,f=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:TE++}),this.uuid=il(),this.name="",this.source=new Jo(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fx).x}get height(){return this.source.getSize(fx).y}get depth(){return this.source.getSize(fx).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pd:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case Ud:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pd:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case Ud:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Xx;en.DEFAULT_ANISOTROPY=1;var Dt=class t{constructor(e=0,a=0,n=0,i=1){t.prototype.isVector4=!0,this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],f=l[4],h=l[8],d=l[1],p=l[5],x=l[9],v=l[2],m=l[6],c=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+v)<.1&&Math.abs(x+m)<.1&&Math.abs(u+p+c-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let y=(u+1)/2,_=(p+1)/2,T=(c+1)/2,L=(f+d)/4,E=(h+v)/4,I=(x+m)/4;return y>_&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=L/n,s=E/n):_>T?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=L/i,s=I/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=E/s,i=I/s),this.set(n,i,s,a),this}let g=Math.sqrt((m-x)*(m-x)+(h-v)*(h-v)+(d-f)*(d-f));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(h-v)/g,this.z=(d-f)/g,this.w=Math.acos((u+p+c-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Xe(this.x,e.x,a.x),this.y=Xe(this.y,e.y,a.y),this.z=Xe(this.z,e.z,a.z),this.w=Xe(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=Xe(this.x,e,a),this.y=Xe(this.y,e,a),this.z=Xe(this.z,e,a),this.w=Xe(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bd=class extends $n{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new Dt(0,0,e,a),this.scissorTest=!1,this.viewport=new Dt(0,0,e,a);let i={width:e,height:a,depth:n.depth},s=new en(i);this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let a={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new Jo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Bd{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},Hu=class extends en{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fd=class extends en{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class{constructor(e=new O(1/0,1/0,1/0),a=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(En.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(En.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=En.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,En):En.fromBufferAttribute(s,r),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cd.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cd.copy(n.boundingBox)),cd.applyMatrix4(e.matrixWorld),this.union(cd)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Iu),fd.subVectors(this.max,Iu),Uo.subVectors(e.a,Iu),Oo.subVectors(e.b,Iu),No.subVectors(e.c,Iu),ms.subVectors(Oo,Uo),gs.subVectors(No,Oo),sr.subVectors(Uo,No);let a=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-sr.z,sr.y,ms.z,0,-ms.x,gs.z,0,-gs.x,sr.z,0,-sr.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-sr.y,sr.x,0];return!dx(a,Uo,Oo,No,fd)||(a=[1,0,0,0,1,0,0,0,1],!dx(a,Uo,Oo,No,fd))?!1:(dd.crossVectors(ms,gs),a=[dd.x,dd.y,dd.z],dx(a,Uo,Oo,No,fd))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new O,new O,new O,new O,new O,new O,new O,new O],En=new O,cd=new Cs,Uo=new O,Oo=new O,No=new O,ms=new O,gs=new O,sr=new O,Iu=new O,fd=new O,dd=new O,rr=new O;function dx(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){rr.fromArray(t,s);let o=i.x*Math.abs(rr.x)+i.y*Math.abs(rr.y)+i.z*Math.abs(rr.z),l=e.dot(rr),u=a.dot(rr),f=n.dot(rr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}var LE=new Cs,Ru=new O,hx=new O,hr=class{constructor(e=new O,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):LE.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ru.subVectors(e,this.center);let a=Ru.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(Ru,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hx.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ru.copy(e.center).add(hx)),this.expandByPoint(Ru.copy(e.center).sub(hx))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=new O,px=new O,hd=new O,xs=new O,mx=new O,pd=new O,gx=new O,pr=class{constructor(e=new O,a=new O(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=Ci.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,a),Ci.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){px.copy(e).add(a).multiplyScalar(.5),hd.copy(a).sub(e).normalize(),xs.copy(this.origin).sub(px);let s=e.distanceTo(a)*.5,r=-this.direction.dot(hd),o=xs.dot(this.direction),l=-xs.dot(hd),u=xs.lengthSq(),f=Math.abs(1-r*r),h,d,p,x;if(f>0)if(h=r*l-o,d=r*o-l,x=s*f,h>=0)if(d>=-x)if(d<=x){let v=1/f;h*=v,d*=v,p=h*(h+r*d+2*o)+d*(r*h+d+2*l)+u}else d=s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;else d<=-x?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u):d<=x?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+u);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),p=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(px).addScaledVector(hd,d),p}intersectSphere(e,a){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,i=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,i=(e.min.x-d.x)*u),f>=0?(s=(e.min.y-d.y)*f,r=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,r=(e.min.y-d.y)*f),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,a,n,i,s){mx.subVectors(a,e),pd.subVectors(n,e),gx.crossVectors(mx,pd);let r=this.direction.dot(gx),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;xs.subVectors(this.origin,e);let l=o*this.direction.dot(pd.crossVectors(xs,pd));if(l<0)return null;let u=o*this.direction.dot(mx.cross(xs));if(u<0||l+u>r)return null;let f=-o*xs.dot(gx);return f<0?null:this.at(f/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class t{constructor(e,a,n,i,s,r,o,l,u,f,h,d,p,x,v,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,f,h,d,p,x,v,m)}set(e,a,n,i,s,r,o,l,u,f,h,d,p,x,v,m){let c=this.elements;return c[0]=e,c[4]=a,c[8]=n,c[12]=i,c[1]=s,c[5]=r,c[9]=o,c[13]=l,c[2]=u,c[6]=f,c[10]=h,c[14]=d,c[3]=p,c[7]=x,c[11]=v,c[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){let a=this.elements,n=e.elements,i=1/Bo.setFromMatrixColumn(e,0).length(),s=1/Bo.setFromMatrixColumn(e,1).length(),r=1/Bo.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*f,p=r*h,x=o*f,v=o*h;a[0]=l*f,a[4]=-l*h,a[8]=u,a[1]=p+x*u,a[5]=d-v*u,a[9]=-o*l,a[2]=v-d*u,a[6]=x+p*u,a[10]=r*l}else if(e.order==="YXZ"){let d=l*f,p=l*h,x=u*f,v=u*h;a[0]=d+v*o,a[4]=x*o-p,a[8]=r*u,a[1]=r*h,a[5]=r*f,a[9]=-o,a[2]=p*o-x,a[6]=v+d*o,a[10]=r*l}else if(e.order==="ZXY"){let d=l*f,p=l*h,x=u*f,v=u*h;a[0]=d-v*o,a[4]=-r*h,a[8]=x+p*o,a[1]=p+x*o,a[5]=r*f,a[9]=v-d*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let d=r*f,p=r*h,x=o*f,v=o*h;a[0]=l*f,a[4]=x*u-p,a[8]=d*u+v,a[1]=l*h,a[5]=v*u+d,a[9]=p*u-x,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let d=r*l,p=r*u,x=o*l,v=o*u;a[0]=l*f,a[4]=v-d*h,a[8]=x*h+p,a[1]=h,a[5]=r*f,a[9]=-o*f,a[2]=-u*f,a[6]=p*h+x,a[10]=d-v*h}else if(e.order==="XZY"){let d=r*l,p=r*u,x=o*l,v=o*u;a[0]=l*f,a[4]=-h,a[8]=u*f,a[1]=d*h+v,a[5]=r*f,a[9]=p*h-x,a[2]=x*h-p,a[6]=o*f,a[10]=v*h+d}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(AE,e,EE)}lookAt(e,a,n){let i=this.elements;return Ja.subVectors(e,a),Ja.lengthSq()===0&&(Ja.z=1),Ja.normalize(),_s.crossVectors(n,Ja),_s.lengthSq()===0&&(Math.abs(n.z)===1?Ja.x+=1e-4:Ja.z+=1e-4,Ja.normalize(),_s.crossVectors(n,Ja)),_s.normalize(),md.crossVectors(Ja,_s),i[0]=_s.x,i[4]=md.x,i[8]=Ja.x,i[1]=_s.y,i[5]=md.y,i[9]=Ja.y,i[2]=_s.z,i[6]=md.z,i[10]=Ja.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],f=n[1],h=n[5],d=n[9],p=n[13],x=n[2],v=n[6],m=n[10],c=n[14],g=n[3],y=n[7],_=n[11],T=n[15],L=i[0],E=i[4],I=i[8],C=i[12],M=i[1],R=i[5],P=i[9],z=i[13],V=i[2],X=i[6],q=i[10],Q=i[14],G=i[3],se=i[7],ce=i[11],ve=i[15];return s[0]=r*L+o*M+l*V+u*G,s[4]=r*E+o*R+l*X+u*se,s[8]=r*I+o*P+l*q+u*ce,s[12]=r*C+o*z+l*Q+u*ve,s[1]=f*L+h*M+d*V+p*G,s[5]=f*E+h*R+d*X+p*se,s[9]=f*I+h*P+d*q+p*ce,s[13]=f*C+h*z+d*Q+p*ve,s[2]=x*L+v*M+m*V+c*G,s[6]=x*E+v*R+m*X+c*se,s[10]=x*I+v*P+m*q+c*ce,s[14]=x*C+v*z+m*Q+c*ve,s[3]=g*L+y*M+_*V+T*G,s[7]=g*E+y*R+_*X+T*se,s[11]=g*I+y*P+_*q+T*ce,s[15]=g*C+y*z+_*Q+T*ve,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],f=e[2],h=e[6],d=e[10],p=e[14],x=e[3],v=e[7],m=e[11],c=e[15];return x*(+s*l*h-i*u*h-s*o*d+n*u*d+i*o*p-n*l*p)+v*(+a*l*p-a*u*d+s*r*d-i*r*p+i*u*f-s*l*f)+m*(+a*u*h-a*o*p-s*r*h+n*r*p+s*o*f-n*u*f)+c*(-i*o*f-a*l*h+a*o*d+i*r*h-n*r*d+n*l*f)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],f=e[8],h=e[9],d=e[10],p=e[11],x=e[12],v=e[13],m=e[14],c=e[15],g=h*m*u-v*d*u+v*l*p-o*m*p-h*l*c+o*d*c,y=x*d*u-f*m*u-x*l*p+r*m*p+f*l*c-r*d*c,_=f*v*u-x*h*u+x*o*p-r*v*p-f*o*c+r*h*c,T=x*h*l-f*v*l-x*o*d+r*v*d+f*o*m-r*h*m,L=a*g+n*y+i*_+s*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/L;return e[0]=g*E,e[1]=(v*d*s-h*m*s-v*i*p+n*m*p+h*i*c-n*d*c)*E,e[2]=(o*m*s-v*l*s+v*i*u-n*m*u-o*i*c+n*l*c)*E,e[3]=(h*l*s-o*d*s-h*i*u+n*d*u+o*i*p-n*l*p)*E,e[4]=y*E,e[5]=(f*m*s-x*d*s+x*i*p-a*m*p-f*i*c+a*d*c)*E,e[6]=(x*l*s-r*m*s-x*i*u+a*m*u+r*i*c-a*l*c)*E,e[7]=(r*d*s-f*l*s+f*i*u-a*d*u-r*i*p+a*l*p)*E,e[8]=_*E,e[9]=(x*h*s-f*v*s-x*n*p+a*v*p+f*n*c-a*h*c)*E,e[10]=(r*v*s-x*o*s+x*n*u-a*v*u-r*n*c+a*o*c)*E,e[11]=(f*o*s-r*h*s-f*n*u+a*h*u+r*n*p-a*o*p)*E,e[12]=T*E,e[13]=(f*v*i-x*h*i+x*n*d-a*v*d-f*n*m+a*h*m)*E,e[14]=(x*o*i-r*v*i-x*n*l+a*v*l+r*n*m-a*o*m)*E,e[15]=(r*h*i-f*o*i+f*n*l-a*h*l-r*n*d+a*o*d)*E,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,f=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,f*o+n,f*l-i*r,0,u*l-i*o,f*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,f=r+r,h=o+o,d=s*u,p=s*f,x=s*h,v=r*f,m=r*h,c=o*h,g=l*u,y=l*f,_=l*h,T=n.x,L=n.y,E=n.z;return i[0]=(1-(v+c))*T,i[1]=(p+_)*T,i[2]=(x-y)*T,i[3]=0,i[4]=(p-_)*L,i[5]=(1-(d+c))*L,i[6]=(m+g)*L,i[7]=0,i[8]=(x+y)*E,i[9]=(m-g)*E,i[10]=(1-(d+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements,s=Bo.set(i[0],i[1],i[2]).length(),r=Bo.set(i[4],i[5],i[6]).length(),o=Bo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],wn.copy(this);let u=1/s,f=1/r,h=1/o;return wn.elements[0]*=u,wn.elements[1]*=u,wn.elements[2]*=u,wn.elements[4]*=f,wn.elements[5]*=f,wn.elements[6]*=f,wn.elements[8]*=h,wn.elements[9]*=h,wn.elements[10]*=h,a.setFromRotationMatrix(wn),n.x=s,n.y=r,n.z=o,this}makePerspective(e,a,n,i,s,r,o=Rn,l=!1){let u=this.elements,f=2*s/(a-e),h=2*s/(n-i),d=(a+e)/(a-e),p=(n+i)/(n-i),x,v;if(l)x=s/(r-s),v=r*s/(r-s);else if(o===Rn)x=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===zu)x=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=Rn,l=!1){let u=this.elements,f=2/(a-e),h=2/(n-i),d=-(a+e)/(a-e),p=-(n+i)/(n-i),x,v;if(l)x=1/(r-s),v=r/(r-s);else if(o===Rn)x=-2/(r-s),v=-(r+s)/(r-s);else if(o===zu)x=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=x,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}},Bo=new O,wn=new Nt,AE=new O(0,0,0),EE=new O(1,1,1),_s=new O,md=new O,Ja=new O,cb=new Nt,fb=new _n,Pn=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],f=i[9],h=i[2],d=i[6],p=i[10];switch(a){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return cb.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cb,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return fb.setFromEuler(this),this.setFromQuaternion(fb,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Vu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wE=0,db=new O,Fo=new _n,Ti=new Nt,gd=new O,Du=new O,IE=new O,RE=new _n,hb=new O(1,0,0),pb=new O(0,1,0),mb=new O(0,0,1),gb={type:"added"},DE={type:"removed"},zo={type:"childadded",child:null},xx={type:"childremoved",child:null},ua=class t extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wE++}),this.uuid=il(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new O,a=new Pn,n=new _n,i=new O(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new ze}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Fo.setFromAxisAngle(e,a),this.quaternion.multiply(Fo),this}rotateOnWorldAxis(e,a){return Fo.setFromAxisAngle(e,a),this.quaternion.premultiply(Fo),this}rotateX(e){return this.rotateOnAxis(hb,e)}rotateY(e){return this.rotateOnAxis(pb,e)}rotateZ(e){return this.rotateOnAxis(mb,e)}translateOnAxis(e,a){return db.copy(e).applyQuaternion(this.quaternion),this.position.add(db.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(hb,e)}translateY(e){return this.translateOnAxis(pb,e)}translateZ(e){return this.translateOnAxis(mb,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?gd.copy(e):gd.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Du.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Du,gd,this.up):Ti.lookAt(gd,Du,this.up),this.quaternion.setFromRotationMatrix(Ti),i&&(Ti.extractRotation(i.matrixWorld),Fo.setFromRotationMatrix(Ti),this.quaternion.premultiply(Fo.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gb),zo.child=e,this.dispatchEvent(zo),zo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(DE),xx.child=e,this.dispatchEvent(xx),xx.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gb),zo.child=e,this.dispatchEvent(zo),zo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Du,e,IE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Du,RE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),f=r(e.images),h=r(e.shapes),d=r(e.skeletons),p=r(e.animations),x=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=i,n;function r(o){let l=[];for(let u in o){let f=o[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ua.DEFAULT_UP=new O(0,1,0);ua.DEFAULT_MATRIX_AUTO_UPDATE=!0;ua.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new O,Li=new O,_x=new O,Ai=new O,ko=new O,Ho=new O,xb=new O,yx=new O,vx=new O,Sx=new O,Mx=new Dt,bx=new Dt,Cx=new Dt,Ss=class t{constructor(e=new O,a=new O,n=new O){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),In.subVectors(e,a),i.cross(In);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){In.subVectors(i,a),Li.subVectors(n,a),_x.subVectors(e,a);let r=In.dot(In),o=In.dot(Li),l=In.dot(_x),u=Li.dot(Li),f=Li.dot(_x),h=r*u-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(u*l-o*f)*d,x=(r*f-o*l)*d;return s.set(1-p-x,x,p)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ai.x),l.addScaledVector(r,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return Mx.setScalar(0),bx.setScalar(0),Cx.setScalar(0),Mx.fromBufferAttribute(e,a),bx.fromBufferAttribute(e,n),Cx.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Mx,s.x),r.addScaledVector(bx,s.y),r.addScaledVector(Cx,s.z),r}static isFrontFacing(e,a,n,i){return In.subVectors(n,a),Li.subVectors(e,a),In.cross(Li).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),In.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;ko.subVectors(i,n),Ho.subVectors(s,n),yx.subVectors(e,n);let l=ko.dot(yx),u=Ho.dot(yx);if(l<=0&&u<=0)return a.copy(n);vx.subVectors(e,i);let f=ko.dot(vx),h=Ho.dot(vx);if(f>=0&&h<=f)return a.copy(i);let d=l*h-f*u;if(d<=0&&l>=0&&f<=0)return r=l/(l-f),a.copy(n).addScaledVector(ko,r);Sx.subVectors(e,s);let p=ko.dot(Sx),x=Ho.dot(Sx);if(x>=0&&p<=x)return a.copy(s);let v=p*u-l*x;if(v<=0&&u>=0&&x<=0)return o=u/(u-x),a.copy(n).addScaledVector(Ho,o);let m=f*x-p*h;if(m<=0&&h-f>=0&&p-x>=0)return xb.subVectors(s,i),o=(h-f)/(h-f+(p-x)),a.copy(i).addScaledVector(xb,o);let c=1/(m+v+d);return r=v*c,o=d*c,a.copy(n).addScaledVector(ko,r).addScaledVector(Ho,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mC={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},xd={h:0,s:0,l:0};function Tx(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var Ze=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=ja){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=je.workingColorSpace){return this.r=e,this.g=a,this.b=n,je.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=je.workingColorSpace){if(e=n0(e,1),a=Xe(a,0,1),n=Xe(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=Tx(r,s,e+1/3),this.g=Tx(r,s,e),this.b=Tx(r,s,e-1/3)}return je.colorSpaceToWorking(this,i),this}setStyle(e,a=ja){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,a);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=ja){let n=mC[e.toLowerCase()];return n!==void 0?this.setHex(n,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Wo(e.r),this.g=Wo(e.g),this.b=Wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ja){return je.workingToColorSpace(ma.copy(this),e),Math.round(Xe(ma.r*255,0,255))*65536+Math.round(Xe(ma.g*255,0,255))*256+Math.round(Xe(ma.b*255,0,255))}getHexString(e=ja){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=je.workingColorSpace){je.workingToColorSpace(ma.copy(this),a);let n=ma.r,i=ma.g,s=ma.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,f=(o+r)/2;if(o===r)l=0,u=0;else{let h=r-o;switch(u=f<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,a=je.workingColorSpace){return je.workingToColorSpace(ma.copy(this),a),e.r=ma.r,e.g=ma.g,e.b=ma.b,e}getStyle(e=ja){je.workingToColorSpace(ma.copy(this),e);let a=ma.r,n=ma.g,i=ma.b;return e!==ja?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+a,ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(ys),e.getHSL(xd);let n=Nu(ys.h,xd.h,a),i=Nu(ys.s,xd.s,a),s=Nu(ys.l,xd.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ma=new Ze;Ze.NAMES=mC;var PE=0,ti=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PE++}),this.uuid=il(),this.name="",this.type="Material",this.blending=cr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rd,this.blendDst=Dd,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ux,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rd&&(n.blendSrc=this.blendSrc),this.blendDst!==Dd&&(n.blendDst=this.blendDst),this.blendEquation!==bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ux&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mr=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=qx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new O,_d=new Pe,UE=0,$a=class{constructor(e,a,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:UE++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=Ox,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)_d.fromBufferAttribute(this,a),_d.applyMatrix3(e),this.setXY(a,_d.x,_d.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)Vt.fromBufferAttribute(this,a),Vt.applyMatrix3(e),this.setXYZ(a,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)Vt.fromBufferAttribute(this,a),Vt.applyMatrix4(e),this.setXYZ(a,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)Vt.fromBufferAttribute(this,a),Vt.applyNormalMatrix(e),this.setXYZ(a,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)Vt.fromBufferAttribute(this,a),Vt.transformDirection(e),this.setXYZ(a,Vt.x,Vt.y,Vt.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=Xo(n,this.array)),n}setComponent(e,a,n){return this.normalized&&(n=Ca(n,this.array)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=Xo(a,this.array)),a}setX(e,a){return this.normalized&&(a=Ca(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=Xo(a,this.array)),a}setY(e,a){return this.normalized&&(a=Ca(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=Xo(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Ca(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=Xo(a,this.array)),a}setW(e,a){return this.normalized&&(a=Ca(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=Ca(a,this.array),n=Ca(n,this.array)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=Ca(a,this.array),n=Ca(n,this.array),i=Ca(i,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=Ca(a,this.array),n=Ca(n,this.array),i=Ca(i,this.array),s=Ca(s,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ox&&(e.usage=this.usage),e}};var Gu=class extends $a{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var qu=class extends $a{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var Gt=class extends $a{constructor(e,a,n){super(new Float32Array(e),a,n)}},OE=0,mn=new Nt,Lx=new ua,Vo=new O,Qa=new Cs,Pu=new Cs,ta=new O,Ta=class t extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=il(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(i0(e)?qu:Gu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,a,n){return mn.makeTranslation(e,a,n),this.applyMatrix4(mn),this}scale(e,a,n){return mn.makeScale(e,a,n),this.applyMatrix4(mn),this}lookAt(e){return Lx.lookAt(e),Lx.updateMatrix(),this.applyMatrix4(Lx.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vo).negate(),this.translate(Vo.x,Vo.y,Vo.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cs);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];Qa.setFromBufferAttribute(s),this.morphTargetsRelative?(ta.addVectors(this.boundingBox.min,Qa.min),this.boundingBox.expandByPoint(ta),ta.addVectors(this.boundingBox.max,Qa.max),this.boundingBox.expandByPoint(ta)):(this.boundingBox.expandByPoint(Qa.min),this.boundingBox.expandByPoint(Qa.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Qa.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];Pu.setFromBufferAttribute(o),this.morphTargetsRelative?(ta.addVectors(Qa.min,Pu.min),Qa.expandByPoint(ta),ta.addVectors(Qa.max,Pu.max),Qa.expandByPoint(ta)):(Qa.expandByPoint(Pu.min),Qa.expandByPoint(Pu.max))}Qa.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ta.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ta));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)ta.fromBufferAttribute(o,u),l&&(Vo.fromBufferAttribute(e,u),ta.add(Vo)),i=Math.max(i,n.distanceToSquared(ta))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $a(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new O,l[I]=new O;let u=new O,f=new O,h=new O,d=new Pe,p=new Pe,x=new Pe,v=new O,m=new O;function c(I,C,M){u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),d.fromBufferAttribute(s,I),p.fromBufferAttribute(s,C),x.fromBufferAttribute(s,M),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(v.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(R),o[I].add(v),o[C].add(v),o[M].add(v),l[I].add(m),l[C].add(m),l[M].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let I=0,C=g.length;I<C;++I){let M=g[I],R=M.start,P=M.count;for(let z=R,V=R+P;z<V;z+=3)c(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new O,_=new O,T=new O,L=new O;function E(I){T.fromBufferAttribute(i,I),L.copy(T);let C=o[I];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),_.crossVectors(L,C);let R=_.dot(l[I])<0?-1:1;r.setXYZW(I,y.x,y.y,y.z,R)}for(let I=0,C=g.length;I<C;++I){let M=g[I],R=M.start,P=M.count;for(let z=R,V=R+P;z<V;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $a(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new O,s=new O,r=new O,o=new O,l=new O,u=new O,f=new O,h=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(a,x),s.fromBufferAttribute(a,v),r.fromBufferAttribute(a,m),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,m),o.add(f),l.add(f),u.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,p=a.count;d<p;d+=3)i.fromBufferAttribute(a,d+0),s.fromBufferAttribute(a,d+1),r.fromBufferAttribute(a,d+2),f.subVectors(r,s),h.subVectors(i,s),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)ta.fromBufferAttribute(e,a),ta.normalize(),e.setXYZ(a,ta.x,ta.y,ta.z)}toNonIndexed(){function e(o,l){let u=o.array,f=o.itemSize,h=o.normalized,d=new u.constructor(l.length*f),p=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*f;for(let c=0;c<f;c++)d[x++]=u[p++]}return new $a(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let f=0,h=u.length;f<h;f++){let d=u[f],p=e(d,n);l.push(p)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let h=0,d=u.length;h<d;h++){let p=u[h];f.push(p.toJSON(e.data))}f.length>0&&(i[l]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let f=i[u];this.setAttribute(u,f.clone(a))}let s=e.morphAttributes;for(let u in s){let f=[],h=s[u];for(let d=0,p=h.length;d<p;d++)f.push(h[d].clone(a));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,f=r.length;u<f;u++){let h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_b=new Nt,or=new pr,yd=new hr,yb=new O,vd=new O,Sd=new O,Md=new O,Ax=new O,bd=new O,vb=new O,Cd=new O,ga=class extends ua{constructor(e=new Ta,a=new mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){bd.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let f=o[l],h=s[l];f!==0&&(Ax.fromBufferAttribute(h,e),r?bd.addScaledVector(Ax,f):bd.addScaledVector(Ax.sub(a),f))}a.add(bd)}return a}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yd.copy(n.boundingSphere),yd.applyMatrix4(s),or.copy(e.ray).recast(e.near),!(yd.containsPoint(or.origin)===!1&&(or.intersectSphere(yd,yb)===null||or.origin.distanceToSquared(yb)>(e.far-e.near)**2))&&(_b.copy(s).invert(),or.copy(e.ray).applyMatrix4(_b),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,or)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,v=d.length;x<v;x++){let m=d[x],c=r[m.materialIndex],g=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=g,T=y;_<T;_+=3){let L=o.getX(_),E=o.getX(_+1),I=o.getX(_+2);i=Td(this,c,e,n,u,f,h,L,E,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=x,c=v;m<c;m+=3){let g=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=Td(this,r,e,n,u,f,h,g,y,_),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,v=d.length;x<v;x++){let m=d[x],c=r[m.materialIndex],g=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=g,T=y;_<T;_+=3){let L=_,E=_+1,I=_+2;i=Td(this,c,e,n,u,f,h,L,E,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=x,c=v;m<c;m+=3){let g=m,y=m+1,_=m+2;i=Td(this,r,e,n,u,f,h,g,y,_),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}}};function NE(t,e,a,n,i,s,r,o){let l;if(e.side===La?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===Ii,o),l===null)return null;Cd.copy(o),Cd.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(Cd);return u<a.near||u>a.far?null:{distance:u,point:Cd.clone(),object:t}}function Td(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,vd),t.getVertexPosition(l,Sd),t.getVertexPosition(u,Md);let f=NE(t,e,a,n,vd,Sd,Md,vb);if(f){let h=new O;Ss.getBarycoord(vb,vd,Sd,Md,h),i&&(f.uv=Ss.getInterpolatedAttribute(i,o,l,u,h,new Pe)),s&&(f.uv1=Ss.getInterpolatedAttribute(s,o,l,u,h,new Pe)),r&&(f.normal=Ss.getInterpolatedAttribute(r,o,l,u,h,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c:u,normal:new O,materialIndex:0};Ss.getNormal(vd,Sd,Md,d.normal),f.face=d,f.barycoord=h}return f}var ai=class t extends Ta{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],h=[],d=0,p=0;x("z","y","x",-1,-1,n,a,e,r,s,0),x("z","y","x",1,-1,n,a,-e,r,s,1),x("x","z","y",1,1,e,n,a,i,r,2),x("x","z","y",1,-1,e,n,-a,i,r,3),x("x","y","z",1,-1,e,a,n,i,s,4),x("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(h,2));function x(v,m,c,g,y,_,T,L,E,I,C){let M=_/E,R=T/I,P=_/2,z=T/2,V=L/2,X=E+1,q=I+1,Q=0,G=0,se=new O;for(let ce=0;ce<q;ce++){let ve=ce*R-z;for(let He=0;He<X;He++){let ft=He*M-P;se[v]=ft*g,se[m]=ve*y,se[c]=V,u.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[c]=L>0?1:-1,f.push(se.x,se.y,se.z),h.push(He/E),h.push(1-ce/I),Q+=1}}for(let ce=0;ce<I;ce++)for(let ve=0;ve<E;ve++){let He=d+ve+X*ce,ft=d+ve+X*(ce+1),rt=d+(ve+1)+X*(ce+1),nt=d+(ve+1)+X*ce;l.push(He,ft,nt),l.push(ft,rt,nt),G+=6}o.addGroup(p,G,C),p+=G,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Sr(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone():Array.isArray(i)?e[a][n]=i.slice():e[a][n]=i}}return e}function xa(t){let e={};for(let a=0;a<t.length;a++){let n=Sr(t[a]);for(let i in n)e[i]=n[i]}return e}function BE(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function s0(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var gC={clone:Sr,merge:xa},FE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=FE,this.fragmentShader=zE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=BE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}},Xu=class extends ua{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vs=new O,Sb=new Pe,Mb=new Pe,Oa=class extends Xu{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=Zo*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ou*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Ou*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,a){return this.getViewBounds(e,Sb,Mb),a.subVectors(Mb,Sb)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(Ou*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}},Go=-90,qo=1,zd=class extends ua{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Oa(Go,qo,e,a);i.layers=this.layers,this.add(i);let s=new Oa(Go,qo,e,a);s.layers=this.layers,this.add(s);let r=new Oa(Go,qo,e,a);r.layers=this.layers,this.add(r);let o=new Oa(Go,qo,e,a);o.layers=this.layers,this.add(o);let l=new Oa(Go,qo,e,a);l.layers=this.layers,this.add(l);let u=new Oa(Go,qo,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zu)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(a,s),e.setRenderTarget(n,1,i),e.render(a,r),e.setRenderTarget(n,2,i),e.render(a,o),e.setRenderTarget(n,3,i),e.render(a,l),e.setRenderTarget(n,4,i),e.render(a,u),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(a,f),e.setRenderTarget(h,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Wu=class extends en{constructor(e=[],a=yr,n,i,s,r,o,l,u,f){super(e,a,n,i,s,r,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kd=class extends ei{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Wu(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ai(5,5,5),s=new Un({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:La,blending:Ri});s.uniforms.tEquirect.value=a;let r=new ga(i,s),o=a.minFilter;return a.minFilter===ws&&(a.minFilter=Dn),new zd(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},Ei=class extends ua{constructor(){super(),this.isGroup=!0,this.type="Group"}},kE={type:"move"},Qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let v of e.hand.values()){let m=a.getJointPose(v,n),c=this._getHandJoint(u,v);m!==null&&(c.matrix.fromArray(m.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=m.radius),c.visible=m!==null}let f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=f.position.distanceTo(h.position),p=.02,x=.005;u.inputState.pinching&&d>p+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kE)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new Ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}};var Yu=class extends ua{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}};var Ex=new O,HE=new O,VE=new ze,gn=class{constructor(e=new O(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=Ex.subVectors(n,a).cross(HE.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){let n=e.delta(Ex),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:a.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||VE.getNormalMatrix(e),i=this.coplanarPoint(Ex).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},lr=new hr,GE=new Pe(.5,.5),Ld=new O,jo=class{constructor(e=new gn,a=new gn,n=new gn,i=new gn,s=new gn,r=new gn){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=Rn,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],f=s[4],h=s[5],d=s[6],p=s[7],x=s[8],v=s[9],m=s[10],c=s[11],g=s[12],y=s[13],_=s[14],T=s[15];if(i[0].setComponents(u-r,p-f,c-x,T-g).normalize(),i[1].setComponents(u+r,p+f,c+x,T+g).normalize(),i[2].setComponents(u+o,p+h,c+v,T+y).normalize(),i[3].setComponents(u-o,p-h,c-v,T-y).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(u-l,p-d,c-m,T-_).normalize();else if(i[4].setComponents(u-l,p-d,c-m,T-_).normalize(),a===Rn)i[5].setComponents(u+l,p+d,c+m,T+_).normalize();else if(a===zu)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),lr.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);let a=GE.distanceTo(e.center);return lr.radius=.7071067811865476+a,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(Ld.x=i.normal.x>0?e.max.x:e.min.x,Ld.y=i.normal.y>0?e.max.y:e.min.y,Ld.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ld)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zu=class extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hd=new O,Vd=new O,bb=new Nt,Uu=new pr,Ad=new hr,wx=new O,Cb=new O,Ku=class extends ua{constructor(e=new Ta,a=new Zu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let a=e.attributes.position,n=[0];for(let i=1,s=a.count;i<s;i++)Hd.fromBufferAttribute(a,i-1),Vd.fromBufferAttribute(a,i),n[i]=n[i-1],n[i]+=Hd.distanceTo(Vd);e.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,a){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ad.copy(n.boundingSphere),Ad.applyMatrix4(i),Ad.radius+=s,e.ray.intersectsSphere(Ad)===!1)return;bb.copy(i).invert(),Uu.copy(e.ray).applyMatrix4(bb);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let p=Math.max(0,r.start),x=Math.min(f.count,r.start+r.count);for(let v=p,m=x-1;v<m;v+=u){let c=f.getX(v),g=f.getX(v+1),y=Ed(this,e,Uu,l,c,g,v);y&&a.push(y)}if(this.isLineLoop){let v=f.getX(x-1),m=f.getX(p),c=Ed(this,e,Uu,l,v,m,x-1);c&&a.push(c)}}else{let p=Math.max(0,r.start),x=Math.min(d.count,r.start+r.count);for(let v=p,m=x-1;v<m;v+=u){let c=Ed(this,e,Uu,l,v,v+1,v);c&&a.push(c)}if(this.isLineLoop){let v=Ed(this,e,Uu,l,x-1,p,x-1);v&&a.push(v)}}}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ed(t,e,a,n,i,s,r){let o=t.geometry.attributes.position;if(Hd.fromBufferAttribute(o,i),Vd.fromBufferAttribute(o,s),a.distanceSqToSegment(Hd,Vd,wx,Cb)>n)return;wx.applyMatrix4(t.matrixWorld);let u=e.ray.origin.distanceTo(wx);if(!(u<e.near||u>e.far))return{distance:u,point:Cb.clone().applyMatrix4(t.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:t}}var Ju=class extends en{constructor(e,a,n=Is,i,s,r,o=xn,l=xn,u,f=Yo,h=1){if(f!==Yo&&f!==nl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:a,depth:h};super(d,i,s,r,o,l,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}},Qu=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ju=class t extends Ta{constructor(e=1,a=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};let u=this;i=Math.floor(i),s=Math.floor(s);let f=[],h=[],d=[],p=[],x=0,v=[],m=n/2,c=0;g(),r===!1&&(e>0&&y(!0),a>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new Gt(h,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(p,2));function g(){let _=new O,T=new O,L=0,E=(a-e)/n;for(let I=0;I<=s;I++){let C=[],M=I/s,R=M*(a-e)+e;for(let P=0;P<=i;P++){let z=P/i,V=z*l+o,X=Math.sin(V),q=Math.cos(V);T.x=R*X,T.y=-M*n+m,T.z=R*q,h.push(T.x,T.y,T.z),_.set(X,E,q).normalize(),d.push(_.x,_.y,_.z),p.push(z,1-M),C.push(x++)}v.push(C)}for(let I=0;I<i;I++)for(let C=0;C<s;C++){let M=v[C][I],R=v[C+1][I],P=v[C+1][I+1],z=v[C][I+1];(e>0||C!==0)&&(f.push(M,R,z),L+=3),(a>0||C!==s-1)&&(f.push(R,P,z),L+=3)}u.addGroup(c,L,0),c+=L}function y(_){let T=x,L=new Pe,E=new O,I=0,C=_===!0?e:a,M=_===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),x++;let R=x;for(let P=0;P<=i;P++){let V=P/i*l+o,X=Math.cos(V),q=Math.sin(V);E.x=C*q,E.y=m*M,E.z=C*X,h.push(E.x,E.y,E.z),d.push(0,M,0),L.x=X*.5+.5,L.y=q*.5*M+.5,p.push(L.x,L.y),x++}for(let P=0;P<i;P++){let z=T+P,V=R+P;_===!0?f.push(V,V+1,z):f.push(V+1,V,z),I+=3}u.addGroup(c,I,_===!0?1:2),c+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gr=class t extends Ta{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,f=l+1,h=e/o,d=a/l,p=[],x=[],v=[],m=[];for(let c=0;c<f;c++){let g=c*d-r;for(let y=0;y<u;y++){let _=y*h-s;x.push(_,-g,0),v.push(0,0,1),m.push(y/o),m.push(1-c/l)}}for(let c=0;c<l;c++)for(let g=0;g<o;g++){let y=g+u*c,_=g+u*(c+1),T=g+1+u*(c+1),L=g+1+u*c;p.push(y,_,L),p.push(_,T,L)}this.setIndex(p),this.setAttribute("position",new Gt(x,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},$u=class t extends Ta{constructor(e=.5,a=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:a,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],u=[],f=[],h=e,d=(a-e)/i,p=new O,x=new Pe;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let c=s+m/n*r;p.x=h*Math.cos(c),p.y=h*Math.sin(c),l.push(p.x,p.y,p.z),u.push(0,0,1),x.x=(p.x/a+1)/2,x.y=(p.y/a+1)/2,f.push(x.x,x.y)}h+=d}for(let v=0;v<i;v++){let m=v*(n+1);for(let c=0;c<n;c++){let g=c+m,y=g,_=g+n+1,T=g+n+2,L=g+1;o.push(y,_,L),o.push(_,T,L)}}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ec=class t extends Ta{constructor(e=1,a=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},a=Math.max(3,Math.floor(a)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),u=0,f=[],h=new O,d=new O,p=[],x=[],v=[],m=[];for(let c=0;c<=n;c++){let g=[],y=c/n,_=0;c===0&&r===0?_=.5/a:c===n&&l===Math.PI&&(_=-.5/a);for(let T=0;T<=a;T++){let L=T/a;h.x=-e*Math.cos(i+L*s)*Math.sin(r+y*o),h.y=e*Math.cos(r+y*o),h.z=e*Math.sin(i+L*s)*Math.sin(r+y*o),x.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(L+_,1-y),g.push(u++)}f.push(g)}for(let c=0;c<n;c++)for(let g=0;g<a;g++){let y=f[c][g+1],_=f[c][g],T=f[c+1][g],L=f[c+1][g+1];(c!==0||r>0)&&p.push(y,_,L),(c!==n-1||l<Math.PI)&&p.push(_,T,L)}this.setIndex(p),this.setAttribute("position",new Gt(x,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var tc=class extends ti{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ze(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var ac=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=e0,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Gd=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qd=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var nc=class extends Zu{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function wd(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function qE(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var xr=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xd=class extends xr{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rx,endingEnd:Rx}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Dx:s=e,o=2*a-n;break;case Px:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dx:r=e,l=2*n-a;break;case Px:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,f=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*f,this._offsetNext=r*f}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-a)/(i-a),v=x*x,m=v*x,c=-d*m+2*d*v-d*x,g=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,y=(-1-p)*m+(1.5+p)*v+.5*x,_=p*m-p*v;for(let T=0;T!==o;++T)s[T]=c*r[f+T]+g*r[u+T]+y*r[l+T]+_*r[h+T];return s}},Wd=class extends xr{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,f=(n-a)/(i-a),h=1-f;for(let d=0;d!==o;++d)s[d]=r[u+d]*h+r[l+d]*f;return s}},Yd=class extends xr{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wd(a,this.TimeBufferType),this.values=wd(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:wd(e.times,Array),values:wd(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let a;switch(e){case Bu:a=this.InterpolantFactoryMethodDiscrete;break;case Od:a=this.InterpolantFactoryMethodLinear;break;case Id:a=this.InterpolantFactoryMethodSmooth;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bu;case this.InterpolantFactoryMethodLinear:return Od;case this.InterpolantFactoryMethodSmooth:return Id}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&qE(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Id,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],f=e[o+1];if(u!==f&&(o!==1||u!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,p=h+n;for(let x=0;x!==n;++x){let v=a[h+x];if(v!==a[d+x]||v!==a[p+x]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let h=o*n,d=r*n;for(let p=0;p!==n;++p)a[d+p]=a[h+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,i}};tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Od;var Ts=class extends tn{constructor(e,a,n){super(e,a,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Bu;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Zd=class extends tn{constructor(e,a,n,i){super(e,a,n,i)}};Zd.prototype.ValueTypeName="color";var Kd=class extends tn{constructor(e,a,n,i){super(e,a,n,i)}};Kd.prototype.ValueTypeName="number";var Jd=class extends xr{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let f=u+o;u!==f;u+=4)_n.slerpFlat(s,0,r,u-o,r,u,l);return s}},ic=class extends tn{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new Jd(this.times,this.values,this.getValueSize(),e)}};ic.prototype.ValueTypeName="quaternion";ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends tn{constructor(e,a,n){super(e,a,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Bu;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Qd=class extends tn{constructor(e,a,n,i){super(e,a,n,i)}};Qd.prototype.ValueTypeName="vector";var jd=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&i.onStart!==void 0&&i.onStart(f,r,o),s=!0},this.itemEnd=function(f){r++,i.onProgress!==void 0&&i.onProgress(f,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return u.push(f,h),this},this.removeHandler=function(f){let h=u.indexOf(f);return h!==-1&&u.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=u.length;h<d;h+=2){let p=u[h],x=u[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xC=new jd,$d=class{constructor(e){this.manager=e!==void 0?e:xC,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};$d.DEFAULT_MATERIAL_NAME="__DEFAULT";var sc=class extends ua{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}},rc=class extends sc{constructor(e,a,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ua.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(a)}copy(e,a){return super.copy(e,a),this.groundColor.copy(e.groundColor),this}},Ix=new Nt,Tb=new O,Lb=new O,Nx=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jo,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera,n=this.matrix;Tb.setFromMatrixPosition(e.matrixWorld),a.position.copy(Tb),Lb.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(Lb),a.updateMatrixWorld(),Ix.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ix,a.coordinateSystem,a.reversedDepth),a.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ix)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var _r=class extends Xu{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},Bx=class extends Nx{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oc=class extends sc{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ua.DEFAULT_UP),this.updateMatrix(),this.target=new ua,this.shadow=new Bx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var eh=class extends Oa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var r0="\\[\\]\\.:\\/",XE=new RegExp("["+r0+"]","g"),o0="[^"+r0+"]",WE="[^"+r0.replace("\\.","")+"]",YE=/((?:WC+[\/:])*)/.source.replace("WC",o0),ZE=/(WCOD+)?/.source.replace("WCOD",WE),KE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",o0),JE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",o0),QE=new RegExp("^"+YE+ZE+KE+JE+"$"),jE=["material","materials","bones","map"],Fx=class{constructor(e,a,n){let i=n||Ct.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},Ct=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(XE,"")}static parseTrackName(e){let a=QE.exec(e);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);jE.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Fx;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z3=new Float32Array(1);var $o=class{constructor(e=1,a=0,n=0){this.radius=e,this.phi=a,this.theta=n}set(e,a,n){return this.radius=e,this.phi=a,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,a,n){return this.radius=Math.sqrt(e*e+a*a+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xe(a/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var lc=class extends $n{constructor(e,a=null){super(),this.object=e,this.domElement=a,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function l0(t,e,a,n){let i=$E(n);switch(a){case Jx:return t*e;case jx:return t*e/i.components*i.byteLength;case mh:return t*e/i.components*i.byteLength;case $x:return t*e*2/i.components*i.byteLength;case gh:return t*e*2/i.components*i.byteLength;case Qx:return t*e*3/i.components*i.byteLength;case vn:return t*e*4/i.components*i.byteLength;case xh:return t*e*4/i.components*i.byteLength;case fc:case dc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case hc:case pc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case yh:case Sh:return Math.max(t,16)*Math.max(e,8)/4;case _h:case vh:return Math.max(t,8)*Math.max(e,8)/2;case Mh:case bh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ch:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Th:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case wh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ph:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case zh:case kh:case Hh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Vh:case Gh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case qh:case Xh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function $E(t){switch(t){case On:case Wx:return{byteLength:1,components:1};case el:case Yx:case tl:return{byteLength:2,components:1};case hh:case ph:return{byteLength:2,components:4};case Is:case dh:case ii:return{byteLength:4,components:1};case Zx:case Kx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function HC(){let t=null,e=!1,a=null,n=null;function i(s,r){a(s,r),n=t.requestAnimationFrame(i)}return{start:function(){e!==!0&&a!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function tw(t){let e=new WeakMap;function a(o,l){let u=o.array,f=o.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,f),o.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,u){let f=l.array,h=l.updateRanges;if(t.bindBuffer(u,o),h.length===0)t.bufferSubData(u,0,f);else{h.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<h.length;p++){let x=h[d],v=h[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let v=h[p];t.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}var aw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nw=`#ifdef USE_ALPHAHASH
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
#endif`,iw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ow=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lw=`#ifdef USE_AOMAP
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
#endif`,uw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cw=`#ifdef USE_BATCHING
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
#endif`,fw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mw=`#ifdef USE_IRIDESCENCE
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
#endif`,gw=`#ifdef USE_BUMPMAP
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
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_w=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cw=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tw=`#define PI 3.141592653589793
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
} // validated`,Lw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Aw=`vec3 transformedNormal = objectNormal;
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
#endif`,Ew=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ww=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uw=`#ifdef USE_ENVMAP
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
#endif`,Ow=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nw=`#ifdef USE_ENVMAP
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
#endif`,Bw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fw=`#ifdef USE_ENVMAP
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
#endif`,zw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gw=`#ifdef USE_GRADIENTMAP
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
}`,qw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ww=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yw=`uniform bool receiveShadow;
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
#endif`,Zw=`#ifdef USE_ENVMAP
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
#endif`,Kw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$w=`PhysicalMaterial material;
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
#endif`,eI=`struct PhysicalMaterial {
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
}`,tI=`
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
#endif`,aI=`#if defined( RE_IndirectDiffuse )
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
#endif`,nI=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iI=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sI=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rI=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oI=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lI=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uI=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cI=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fI=`#if defined( USE_POINTS_UV )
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
#endif`,dI=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hI=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pI=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mI=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gI=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xI=`#ifdef USE_MORPHTARGETS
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
#endif`,_I=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yI=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vI=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,SI=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MI=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bI=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,CI=`#ifdef USE_NORMALMAP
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
#endif`,TI=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LI=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AI=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,EI=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wI=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,II=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RI=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DI=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PI=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,UI=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,OI=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NI=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,BI=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FI=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zI=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kI=`float getShadowMask() {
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
}`,HI=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VI=`#ifdef USE_SKINNING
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
#endif`,GI=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qI=`#ifdef USE_SKINNING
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
#endif`,XI=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WI=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YI=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ZI=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KI=`#ifdef USE_TRANSMISSION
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
#endif`,JI=`#ifdef USE_TRANSMISSION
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
#endif`,QI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$I=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aR=`uniform sampler2D t2D;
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
}`,nR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iR=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oR=`#include <common>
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
}`,lR=`#if DEPTH_PACKING == 3200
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
}`,uR=`#define DISTANCE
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
}`,cR=`#define DISTANCE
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
}`,fR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hR=`uniform float scale;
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
}`,pR=`uniform vec3 diffuse;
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
}`,mR=`#include <common>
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
}`,gR=`uniform vec3 diffuse;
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
}`,xR=`#define LAMBERT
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
}`,_R=`#define LAMBERT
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
}`,yR=`#define MATCAP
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
}`,vR=`#define MATCAP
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
}`,SR=`#define NORMAL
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
}`,MR=`#define NORMAL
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
}`,bR=`#define PHONG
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
}`,CR=`#define PHONG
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
}`,TR=`#define STANDARD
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
}`,LR=`#define STANDARD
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
}`,AR=`#define TOON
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
}`,ER=`#define TOON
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
}`,wR=`uniform float size;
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
}`,IR=`uniform vec3 diffuse;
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
}`,RR=`#include <common>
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
}`,DR=`uniform vec3 color;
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
}`,PR=`uniform float rotation;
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
}`,UR=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:aw,alphahash_pars_fragment:nw,alphamap_fragment:iw,alphamap_pars_fragment:sw,alphatest_fragment:rw,alphatest_pars_fragment:ow,aomap_fragment:lw,aomap_pars_fragment:uw,batching_pars_vertex:cw,batching_vertex:fw,begin_vertex:dw,beginnormal_vertex:hw,bsdfs:pw,iridescence_fragment:mw,bumpmap_pars_fragment:gw,clipping_planes_fragment:xw,clipping_planes_pars_fragment:_w,clipping_planes_pars_vertex:yw,clipping_planes_vertex:vw,color_fragment:Sw,color_pars_fragment:Mw,color_pars_vertex:bw,color_vertex:Cw,common:Tw,cube_uv_reflection_fragment:Lw,defaultnormal_vertex:Aw,displacementmap_pars_vertex:Ew,displacementmap_vertex:ww,emissivemap_fragment:Iw,emissivemap_pars_fragment:Rw,colorspace_fragment:Dw,colorspace_pars_fragment:Pw,envmap_fragment:Uw,envmap_common_pars_fragment:Ow,envmap_pars_fragment:Nw,envmap_pars_vertex:Bw,envmap_physical_pars_fragment:Zw,envmap_vertex:Fw,fog_vertex:zw,fog_pars_vertex:kw,fog_fragment:Hw,fog_pars_fragment:Vw,gradientmap_pars_fragment:Gw,lightmap_pars_fragment:qw,lights_lambert_fragment:Xw,lights_lambert_pars_fragment:Ww,lights_pars_begin:Yw,lights_toon_fragment:Kw,lights_toon_pars_fragment:Jw,lights_phong_fragment:Qw,lights_phong_pars_fragment:jw,lights_physical_fragment:$w,lights_physical_pars_fragment:eI,lights_fragment_begin:tI,lights_fragment_maps:aI,lights_fragment_end:nI,logdepthbuf_fragment:iI,logdepthbuf_pars_fragment:sI,logdepthbuf_pars_vertex:rI,logdepthbuf_vertex:oI,map_fragment:lI,map_pars_fragment:uI,map_particle_fragment:cI,map_particle_pars_fragment:fI,metalnessmap_fragment:dI,metalnessmap_pars_fragment:hI,morphinstance_vertex:pI,morphcolor_vertex:mI,morphnormal_vertex:gI,morphtarget_pars_vertex:xI,morphtarget_vertex:_I,normal_fragment_begin:yI,normal_fragment_maps:vI,normal_pars_fragment:SI,normal_pars_vertex:MI,normal_vertex:bI,normalmap_pars_fragment:CI,clearcoat_normal_fragment_begin:TI,clearcoat_normal_fragment_maps:LI,clearcoat_pars_fragment:AI,iridescence_pars_fragment:EI,opaque_fragment:wI,packing:II,premultiplied_alpha_fragment:RI,project_vertex:DI,dithering_fragment:PI,dithering_pars_fragment:UI,roughnessmap_fragment:OI,roughnessmap_pars_fragment:NI,shadowmap_pars_fragment:BI,shadowmap_pars_vertex:FI,shadowmap_vertex:zI,shadowmask_pars_fragment:kI,skinbase_vertex:HI,skinning_pars_vertex:VI,skinning_vertex:GI,skinnormal_vertex:qI,specularmap_fragment:XI,specularmap_pars_fragment:WI,tonemapping_fragment:YI,tonemapping_pars_fragment:ZI,transmission_fragment:KI,transmission_pars_fragment:JI,uv_pars_fragment:QI,uv_pars_vertex:jI,uv_vertex:$I,worldpos_vertex:eR,background_vert:tR,background_frag:aR,backgroundCube_vert:nR,backgroundCube_frag:iR,cube_vert:sR,cube_frag:rR,depth_vert:oR,depth_frag:lR,distanceRGBA_vert:uR,distanceRGBA_frag:cR,equirect_vert:fR,equirect_frag:dR,linedashed_vert:hR,linedashed_frag:pR,meshbasic_vert:mR,meshbasic_frag:gR,meshlambert_vert:xR,meshlambert_frag:_R,meshmatcap_vert:yR,meshmatcap_frag:vR,meshnormal_vert:SR,meshnormal_frag:MR,meshphong_vert:bR,meshphong_frag:CR,meshphysical_vert:TR,meshphysical_frag:LR,meshtoon_vert:AR,meshtoon_frag:ER,points_vert:wR,points_frag:IR,shadow_vert:RR,shadow_frag:DR,sprite_vert:PR,sprite_frag:UR},oe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},si={basic:{uniforms:xa([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:xa([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:xa([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:xa([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:xa([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:xa([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:xa([oe.points,oe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:xa([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:xa([oe.common,oe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:xa([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:xa([oe.sprite,oe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:xa([oe.common,oe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:xa([oe.lights,oe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};si.physical={uniforms:xa([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Wh={r:0,b:0,g:0},Mr=new Pn,OR=new Nt;function NR(t,e,a,n,i,s,r){let o=new Ze(0),l=s===!0?0:1,u,f,h=null,d=0,p=null;function x(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?a:e).get(_)),_}function v(y){let _=!1,T=x(y);T===null?c(o,l):T&&T.isColor&&(c(T,1),_=!0);let L=t.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(y,_){let T=x(_);T&&(T.isCubeTexture||T.mapping===uc)?(f===void 0&&(f=new ga(new ai(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Sr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:La,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(L,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),Mr.copy(_.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(OR.makeRotationFromEuler(Mr)),f.material.toneMapped=je.getTransfer(T.colorSpace)!==ct,(h!==T||d!==T.version||p!==t.toneMapping)&&(f.material.needsUpdate=!0,h=T,d=T.version,p=t.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(u===void 0&&(u=new ga(new gr(2,2),new Un({name:"BackgroundMaterial",uniforms:Sr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=T,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=je.getTransfer(T.colorSpace)!==ct,T.matrixAutoUpdate===!0&&T.updateMatrix(),u.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,p=t.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function c(y,_){y.getRGB(Wh,s0(t)),n.buffers.color.setClear(Wh.r,Wh.g,Wh.b,_,r)}function g(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,c(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,c(o,l)},render:v,addToRenderList:m,dispose:g}}function BR(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,r=!1;function o(M,R,P,z,V){let X=!1,q=h(z,P,R);s!==q&&(s=q,u(s.object)),X=p(M,z,P,V),X&&x(M,z,P,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,_(M,R,P,z),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function u(M){return t.bindVertexArray(M)}function f(M){return t.deleteVertexArray(M)}function h(M,R,P){let z=P.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let X=V[R.id];X===void 0&&(X={},V[R.id]=X);let q=X[z];return q===void 0&&(q=d(l()),X[z]=q),q}function d(M){let R=[],P=[],z=[];for(let V=0;V<a;V++)R[V]=0,P[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,R,P,z){let V=s.attributes,X=R.attributes,q=0,Q=P.getAttributes();for(let G in Q)if(Q[G].location>=0){let ce=V[G],ve=X[G];if(ve===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor)),ce===void 0||ce.attribute!==ve||ve&&ce.data!==ve.data)return!0;q++}return s.attributesNum!==q||s.index!==z}function x(M,R,P,z){let V={},X=R.attributes,q=0,Q=P.getAttributes();for(let G in Q)if(Q[G].location>=0){let ce=X[G];ce===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor));let ve={};ve.attribute=ce,ce&&ce.data&&(ve.data=ce.data),V[G]=ve,q++}s.attributes=V,s.attributesNum=q,s.index=z}function v(){let M=s.newAttributes;for(let R=0,P=M.length;R<P;R++)M[R]=0}function m(M){c(M,0)}function c(M,R){let P=s.newAttributes,z=s.enabledAttributes,V=s.attributeDivisors;P[M]=1,z[M]===0&&(t.enableVertexAttribArray(M),z[M]=1),V[M]!==R&&(t.vertexAttribDivisor(M,R),V[M]=R)}function g(){let M=s.newAttributes,R=s.enabledAttributes;for(let P=0,z=R.length;P<z;P++)R[P]!==M[P]&&(t.disableVertexAttribArray(P),R[P]=0)}function y(M,R,P,z,V,X,q){q===!0?t.vertexAttribIPointer(M,R,P,V,X):t.vertexAttribPointer(M,R,P,z,V,X)}function _(M,R,P,z){v();let V=z.attributes,X=P.getAttributes(),q=R.defaultAttributeValues;for(let Q in X){let G=X[Q];if(G.location>=0){let se=V[Q];if(se===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),se!==void 0){let ce=se.normalized,ve=se.itemSize,He=e.get(se);if(He===void 0)continue;let ft=He.buffer,rt=He.type,nt=He.bytesPerElement,K=rt===t.INT||rt===t.UNSIGNED_INT||se.gpuType===dh;if(se.isInterleavedBufferAttribute){let $=se.data,pe=$.stride,Ue=se.offset;if($.isInstancedInterleavedBuffer){for(let Ce=0;Ce<G.locationSize;Ce++)c(G.location+Ce,$.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)m(G.location+Ce);t.bindBuffer(t.ARRAY_BUFFER,ft);for(let Ce=0;Ce<G.locationSize;Ce++)y(G.location+Ce,ve/G.locationSize,rt,ce,pe*nt,(Ue+ve/G.locationSize*Ce)*nt,K)}else{if(se.isInstancedBufferAttribute){for(let $=0;$<G.locationSize;$++)c(G.location+$,se.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let $=0;$<G.locationSize;$++)m(G.location+$);t.bindBuffer(t.ARRAY_BUFFER,ft);for(let $=0;$<G.locationSize;$++)y(G.location+$,ve/G.locationSize,rt,ce,ve*nt,ve/G.locationSize*$*nt,K)}}else if(q!==void 0){let ce=q[Q];if(ce!==void 0)switch(ce.length){case 2:t.vertexAttrib2fv(G.location,ce);break;case 3:t.vertexAttrib3fv(G.location,ce);break;case 4:t.vertexAttrib4fv(G.location,ce);break;default:t.vertexAttrib1fv(G.location,ce)}}}}g()}function T(){I();for(let M in n){let R=n[M];for(let P in R){let z=R[P];for(let V in z)f(z[V].object),delete z[V];delete R[P]}delete n[M]}}function L(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let P in R){let z=R[P];for(let V in z)f(z[V].object),delete z[V];delete R[P]}delete n[M.id]}function E(M){for(let R in n){let P=n[R];if(P[M.id]===void 0)continue;let z=P[M.id];for(let V in z)f(z[V].object),delete z[V];delete P[M.id]}}function I(){C(),r=!0,s!==i&&(s=i,u(s.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:L,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:g}}function FR(t,e,a){let n;function i(u){n=u}function s(u,f){t.drawArrays(n,u,f),a.update(f,n,1)}function r(u,f,h){h!==0&&(t.drawArraysInstanced(n,u,f,h),a.update(f,n,h))}function o(u,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=f[x];a.update(p,n,1)}function l(u,f,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<u.length;x++)r(u[x],f[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,f,0,d,0,h);let x=0;for(let v=0;v<h;v++)x+=f[v]*d[v];a.update(x,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zR(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==vn&&n.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let I=E===tl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==On&&n.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ii&&!I)}function l(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",f=l(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let h=a.logarithmicDepthBuffer===!0,d=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,L=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:c,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:L}}function kR(t){let e=this,a=null,n=0,i=!1,s=!1,r=new gn,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||i;return i=d,n=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){a=f(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,c=t.get(h);if(!i||x===null||x.length===0||s&&!m)s?f(null):u();else{let g=s?0:n,y=g*4,_=c.clippingState||null;l.value=_,_=f(x,d,y,p);for(let T=0;T!==y;++T)_[T]=a[T];c.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,d,p,x){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let c=p+v*4,g=d.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<c)&&(m=new Float32Array(c));for(let y=0,_=p;y!==v;++y,_+=4)r.copy(h[y]).applyMatrix4(g,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function HR(t){let e=new WeakMap;function a(r,o){return o===uh?r.mapping=yr:o===ch&&(r.mapping=vr),r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===uh||o===ch)if(e.has(r)){let l=e.get(r).texture;return a(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let u=new kd(l.height);return u.fromEquirectangularTexture(t,r),e.set(r,u),r.addEventListener("dispose",i),a(u.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var rl=4,_C=[.125,.215,.35,.446,.526,.582],Tr=20,u0=new _r,yC=new Ze,c0=null,f0=0,d0=0,h0=!1,Cr=(1+Math.sqrt(5))/2,sl=1/Cr,vC=[new O(-Cr,sl,0),new O(Cr,sl,0),new O(-sl,0,Cr),new O(sl,0,Cr),new O(0,Cr,-sl),new O(0,Cr,sl),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],VR=new O,Kh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=VR}=s;c0=this._renderer.getRenderTarget(),f0=this._renderer.getActiveCubeFace(),d0=this._renderer.getActiveMipmapLevel(),h0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),a>0&&this._blur(l,0,0,a),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bC(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=MC(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(c0,f0,d0),this._renderer.xr.enabled=h0,e.scissorTest=!1,Yh(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===yr||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),c0=this._renderer.getRenderTarget(),f0=this._renderer.getActiveCubeFace(),d0=this._renderer.getActiveMipmapLevel(),h0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=a||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:tl,format:vn,colorSpace:dr,depthBuffer:!1},i=SC(e,a,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=SC(e,a,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=GR(s)),this._blurMaterial=qR(s,e,a)}return i}_compileMaterial(e){let a=new ga(this._lodPlanes[0],e);this._renderer.compile(a,u0)}_sceneToCubeUV(e,a,n,i,s){let l=new Oa(90,1,a,n),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(yC),h.toneMapping=Di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let v=new mr({name:"PMREM.Background",side:La,depthWrite:!1,depthTest:!1}),m=new ga(new ai,v),c=!1,g=e.background;g?g.isColor&&(v.color.copy(g),e.background=null,c=!0):(v.color.copy(yC),c=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,u[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[y],s.y,s.z)):_===1?(l.up.set(0,0,u[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[y],s.z)):(l.up.set(0,u[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[y]));let T=this._cubeSize;Yh(i,_*T,y>2?T:0,T,T),h.setRenderTarget(i),c&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=g}_textureToCubeUV(e,a){let n=this._renderer,i=e.mapping===yr||e.mapping===vr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bC()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=MC());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new ga(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Yh(a,0,0,3*l,2*l),n.setRenderTarget(a),n.render(r,u0)}_applyPMREM(e){let a=this._renderer,n=a.autoClear;a.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=vC[(i-s-1)%vC.length];this._blur(e,s-1,s,r,o)}a.autoClear=n}_blur(e,a,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,a,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,a,n,i,s,r,o){let l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new ga(this._lodPlanes[i],u),d=u.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Tr-1),v=s/x,m=isFinite(s)?1+Math.floor(f*v):Tr;m>Tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Tr}`);let c=[],g=0;for(let E=0;E<Tr;++E){let I=E/v,C=Math.exp(-I*I/2);c.push(C),E===0?g+=C:E<m&&(g+=2*C)}for(let E=0;E<c.length;E++)c[E]=c[E]/g;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=c,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-n;let _=this._sizeLods[i],T=3*_*(i>y-rl?i-y+rl:0),L=4*(this._cubeSize-_);Yh(a,T,L,3*_,2*_),l.setRenderTarget(a),l.render(h,u0)}};function GR(t){let e=[],a=[],n=[],i=t,s=t-rl+1+_C.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);a.push(o);let l=1/o;r>t-rl?l=_C[r-t+rl-1]:r===0&&(l=0),n.push(l);let u=1/(o-2),f=-u,h=1+u,d=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,x=6,v=3,m=2,c=1,g=new Float32Array(v*x*p),y=new Float32Array(m*x*p),_=new Float32Array(c*x*p);for(let L=0;L<p;L++){let E=L%3*2/3-1,I=L>2?0:-1,C=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];g.set(C,v*x*L),y.set(d,m*x*L);let M=[L,L,L,L,L,L];_.set(M,c*x*L)}let T=new Ta;T.setAttribute("position",new $a(g,v)),T.setAttribute("uv",new $a(y,m)),T.setAttribute("faceIndex",new $a(_,c)),e.push(T),i>rl&&i--}return{lodPlanes:e,sizeLods:a,sigmas:n}}function SC(t,e,a){let n=new ei(t,e,a);return n.texture.mapping=uc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yh(t,e,a,n,i){t.viewport.set(e,a,n,i),t.scissor.set(e,a,n,i)}function qR(t,e,a){let n=new Float32Array(Tr),i=new O(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:b0(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function MC(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:b0(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function bC(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:b0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function b0(){return`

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
	`}function XR(t){let e=new WeakMap,a=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===uh||l===ch,f=l===yr||l===vr;if(u||f){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return a===null&&(a=new Kh(t)),h=u?a.fromEquirectangular(o,h):a.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return u&&p&&p.height>0||f&&p&&i(p)?(a===null&&(a=new Kh(t)),h=u?a.fromEquirectangular(o):a.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let l=0,u=6;for(let f=0;f<u;f++)o[f]!==void 0&&l++;return l===u}function s(o){let l=o.target;l.removeEventListener("dispose",s);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function r(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:n,dispose:r}}function WR(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&Ko("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function YR(t,e,a,n){let i={},s=new WeakMap;function r(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",r),delete i[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,a.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,a.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],t.ARRAY_BUFFER)}function u(h){let d=[],p=h.index,x=h.attributes.position,v=0;if(p!==null){let g=p.array;v=p.version;for(let y=0,_=g.length;y<_;y+=3){let T=g[y+0],L=g[y+1],E=g[y+2];d.push(T,L,L,E,E,T)}}else if(x!==void 0){let g=x.array;v=x.version;for(let y=0,_=g.length/3-1;y<_;y+=3){let T=y+0,L=y+1,E=y+2;d.push(T,L,L,E,E,T)}}else return;let m=new(i0(d)?qu:Gu)(d,1);m.version=v;let c=s.get(h);c&&e.remove(c),s.set(h,m)}function f(h){let d=s.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&u(h)}else u(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function ZR(t,e,a){let n;function i(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,p){t.drawElements(n,p,s,d*r),a.update(p,n,1)}function u(d,p,x){x!==0&&(t.drawElementsInstanced(n,p,s,d*r,x),a.update(p,n,x))}function f(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,x);let m=0;for(let c=0;c<x;c++)m+=p[c];a.update(m,n,1)}function h(d,p,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let c=0;c<d.length;c++)u(d[c]/r,p[c],v[c]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,v,0,x);let c=0;for(let g=0;g<x;g++)c+=p[g]*v[g];a.update(c,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function KR(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function JR(t,e,a){let n=new WeakMap,i=new Dt;function s(r,o,l){let u=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],y=0;p===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let L=new Float32Array(_*T*4*h),E=new Hu(L,_,T,h);E.type=ii,E.needsUpdate=!0;let I=y*4;for(let M=0;M<h;M++){let R=m[M],P=c[M],z=g[M],V=_*T*4*M;for(let X=0;X<R.count;X++){let q=X*I;p===!0&&(i.fromBufferAttribute(R,X),L[V+q+0]=i.x,L[V+q+1]=i.y,L[V+q+2]=i.z,L[V+q+3]=0),x===!0&&(i.fromBufferAttribute(P,X),L[V+q+4]=i.x,L[V+q+5]=i.y,L[V+q+6]=i.z,L[V+q+7]=0),v===!0&&(i.fromBufferAttribute(z,X),L[V+q+8]=i.x,L[V+q+9]=i.y,L[V+q+10]=i.z,L[V+q+11]=z.itemSize===4?i.w:1)}}d={count:h,texture:E,size:new Pe(_,T)},n.set(o,d),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let p=0;for(let v=0;v<u.length;v++)p+=u[v];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function QR(t,e,a,n){let i=new WeakMap;function s(l){let u=n.render.frame,f=l.geometry,h=e.get(l,f);if(i.get(h)!==u&&(e.update(h),i.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==u&&(a.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&a.update(l.instanceColor,t.ARRAY_BUFFER),i.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==u&&(d.update(),i.set(d,u))}return h}function r(){i=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),a.remove(u.instanceMatrix),u.instanceColor!==null&&a.remove(u.instanceColor)}return{update:s,dispose:r}}var VC=new en,CC=new Ju(1,1),GC=new Hu,qC=new Fd,XC=new Wu,TC=[],LC=[],AC=new Float32Array(16),EC=new Float32Array(9),wC=new Float32Array(4);function ll(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=TC[i];if(s===void 0&&(s=new Float32Array(i),TC[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function Yt(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function Zt(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function Qh(t,e){let a=LC[e];a===void 0&&(a=new Int32Array(e),LC[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function jR(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function $R(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Yt(a,e))return;t.uniform2fv(this.addr,e),Zt(a,e)}}function e2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(Yt(a,e))return;t.uniform3fv(this.addr,e),Zt(a,e)}}function t2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Yt(a,e))return;t.uniform4fv(this.addr,e),Zt(a,e)}}function a2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Yt(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),Zt(a,e)}else{if(Yt(a,n))return;wC.set(n),t.uniformMatrix2fv(this.addr,!1,wC),Zt(a,n)}}function n2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Yt(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),Zt(a,e)}else{if(Yt(a,n))return;EC.set(n),t.uniformMatrix3fv(this.addr,!1,EC),Zt(a,n)}}function i2(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(Yt(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),Zt(a,e)}else{if(Yt(a,n))return;AC.set(n),t.uniformMatrix4fv(this.addr,!1,AC),Zt(a,n)}}function s2(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function r2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Yt(a,e))return;t.uniform2iv(this.addr,e),Zt(a,e)}}function o2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(Yt(a,e))return;t.uniform3iv(this.addr,e),Zt(a,e)}}function l2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Yt(a,e))return;t.uniform4iv(this.addr,e),Zt(a,e)}}function u2(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function c2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(Yt(a,e))return;t.uniform2uiv(this.addr,e),Zt(a,e)}}function f2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(Yt(a,e))return;t.uniform3uiv(this.addr,e),Zt(a,e)}}function d2(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(Yt(a,e))return;t.uniform4uiv(this.addr,e),Zt(a,e)}}function h2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?(CC.compareFunction=t0,s=CC):s=VC,a.setTexture2D(e||s,i)}function p2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||qC,i)}function m2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTextureCube(e||XC,i)}function g2(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||GC,i)}function x2(t){switch(t){case 5126:return jR;case 35664:return $R;case 35665:return e2;case 35666:return t2;case 35674:return a2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return s2;case 35667:case 35671:return r2;case 35668:case 35672:return o2;case 35669:case 35673:return l2;case 5125:return u2;case 36294:return c2;case 36295:return f2;case 36296:return d2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return p2;case 35680:case 36300:case 36308:case 36293:return m2;case 36289:case 36303:case 36311:case 36292:return g2}}function _2(t,e){t.uniform1fv(this.addr,e)}function y2(t,e){let a=ll(e,this.size,2);t.uniform2fv(this.addr,a)}function v2(t,e){let a=ll(e,this.size,3);t.uniform3fv(this.addr,a)}function S2(t,e){let a=ll(e,this.size,4);t.uniform4fv(this.addr,a)}function M2(t,e){let a=ll(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function b2(t,e){let a=ll(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function C2(t,e){let a=ll(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function T2(t,e){t.uniform1iv(this.addr,e)}function L2(t,e){t.uniform2iv(this.addr,e)}function A2(t,e){t.uniform3iv(this.addr,e)}function E2(t,e){t.uniform4iv(this.addr,e)}function w2(t,e){t.uniform1uiv(this.addr,e)}function I2(t,e){t.uniform2uiv(this.addr,e)}function R2(t,e){t.uniform3uiv(this.addr,e)}function D2(t,e){t.uniform4uiv(this.addr,e)}function P2(t,e,a){let n=this.cache,i=e.length,s=Qh(a,i);Yt(n,s)||(t.uniform1iv(this.addr,s),Zt(n,s));for(let r=0;r!==i;++r)a.setTexture2D(e[r]||VC,s[r])}function U2(t,e,a){let n=this.cache,i=e.length,s=Qh(a,i);Yt(n,s)||(t.uniform1iv(this.addr,s),Zt(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||qC,s[r])}function O2(t,e,a){let n=this.cache,i=e.length,s=Qh(a,i);Yt(n,s)||(t.uniform1iv(this.addr,s),Zt(n,s));for(let r=0;r!==i;++r)a.setTextureCube(e[r]||XC,s[r])}function N2(t,e,a){let n=this.cache,i=e.length,s=Qh(a,i);Yt(n,s)||(t.uniform1iv(this.addr,s),Zt(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||GC,s[r])}function B2(t){switch(t){case 5126:return _2;case 35664:return y2;case 35665:return v2;case 35666:return S2;case 35674:return M2;case 35675:return b2;case 35676:return C2;case 5124:case 35670:return T2;case 35667:case 35671:return L2;case 35668:case 35672:return A2;case 35669:case 35673:return E2;case 5125:return w2;case 36294:return I2;case 36295:return R2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return U2;case 35680:case 36300:case 36308:case 36293:return O2;case 36289:case 36303:case 36311:case 36292:return N2}}var m0=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=x2(a.type)}},g0=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=B2(a.type)}},x0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},p0=/(\w+)(\])?(\[|\.)?/g;function IC(t,e){t.seq.push(e),t.map[e.id]=e}function F2(t,e,a){let n=t.name,i=n.length;for(p0.lastIndex=0;;){let s=p0.exec(n),r=p0.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){IC(a,u===void 0?new m0(o,t,e):new g0(o,t,e));break}else{let h=a.map[o];h===void 0&&(h=new x0(o),IC(a,h)),a=h}}}var ol=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(a,i),r=e.getUniformLocation(a,s.name);F2(s,r,this)}}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};function RC(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var z2=37297,k2=0;function H2(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}var DC=new ze;function V2(t){je._getMatrix(DC,je.workingColorSpace,t);let e=`mat3( ${DC.elements.map(a=>a.toFixed(4))} )`;switch(je.getTransfer(t)){case Fu:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function PC(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+H2(t.getShaderSource(e),o)}else return s}function G2(t,e){let a=V2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function q2(t,e){let a;switch(e){case Kb:a="Linear";break;case Jb:a="Reinhard";break;case Qb:a="Cineon";break;case jb:a="ACESFilmic";break;case eC:a="AgX";break;case tC:a="Neutral";break;case $b:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var Zh=new O;function X2(){je.getLuminanceCoefficients(Zh);let t=Zh.x.toFixed(4),e=Zh.y.toFixed(4),a=Zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gc).join(`
`)}function Y2(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function Z2(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function gc(t){return t!==""}function UC(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function OC(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K2=/^[ \t]*#include +<([\w\d./]+)>/gm;function _0(t){return t.replace(K2,Q2)}var J2=new Map;function Q2(t,e){let a=Ge[e];if(a===void 0){let n=J2.get(e);if(n!==void 0)a=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _0(a)}var j2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function NC(t){return t.replace(j2,$2)}function $2(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function BC(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function eD(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===kx?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===th?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function tD(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case yr:case vr:e="ENVMAP_TYPE_CUBE";break;case uc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function aD(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case vr:e="ENVMAP_MODE_REFRACTION";break}return e}function nD(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case qx:e="ENVMAP_BLENDING_MULTIPLY";break;case Yb:e="ENVMAP_BLENDING_MIX";break;case Zb:e="ENVMAP_BLENDING_ADD";break}return e}function iD(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let a=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:n,maxMip:a}}function sD(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=eD(a),u=tD(a),f=aD(a),h=nD(a),d=iD(a),p=W2(a),x=Y2(s),v=i.createProgram(),m,c,g=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(m=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(gc).join(`
`),m.length>0&&(m+=`
`),c=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(gc).join(`
`),c.length>0&&(c+=`
`)):(m=[BC(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+f:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gc).join(`
`),c=[BC(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+f:"",a.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==Di?"#define TONE_MAPPING":"",a.toneMapping!==Di?Ge.tonemapping_pars_fragment:"",a.toneMapping!==Di?q2("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,G2("linearToOutputTexel",a.outputColorSpace),X2(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(gc).join(`
`)),r=_0(r),r=UC(r,a),r=OC(r,a),o=_0(o),o=UC(o,a),o=OC(o,a),r=NC(r),o=NC(o),a.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,c=["#define varying in",a.glslVersion===a0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===a0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let y=g+m+r,_=g+c+o,T=RC(i,i.VERTEX_SHADER,y),L=RC(i,i.FRAGMENT_SHADER,_);i.attachShader(v,T),i.attachShader(v,L),a.index0AttributeName!==void 0?i.bindAttribLocation(v,0,a.index0AttributeName):a.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(R){if(t.debug.checkShaderErrors){let P=i.getProgramInfoLog(v)||"",z=i.getShaderInfoLog(T)||"",V=i.getShaderInfoLog(L)||"",X=P.trim(),q=z.trim(),Q=V.trim(),G=!0,se=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,v,T,L);else{let ce=PC(i,T,"vertex"),ve=PC(i,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+ce+`
`+ve)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(q===""||Q==="")&&(se=!1);se&&(R.diagnostics={runnable:G,programLog:X,vertexShader:{log:q,prefix:m},fragmentShader:{log:Q,prefix:c}})}i.deleteShader(T),i.deleteShader(L),I=new ol(i,v),C=Z2(i,v)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let C;this.getAttributes=function(){return C===void 0&&E(this),C};let M=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,z2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=k2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=L,this}var rD=0,y0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let a=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(a),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new v0(e),a.set(e,n)),n}},v0=class{constructor(e){this.id=rD++,this.code=e,this.usedTimes=0}};function oD(t,e,a,n,i,s,r){let o=new Vu,l=new y0,u=new Set,f=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(C){return u.add(C),C===0?"uv":`uv${C}`}function m(C,M,R,P,z){let V=P.fog,X=z.geometry,q=C.isMeshStandardMaterial?P.environment:null,Q=(C.isMeshStandardMaterial?a:e).get(C.envMap||q),G=Q&&Q.mapping===uc?Q.image.height:null,se=x[C.type];C.precision!==null&&(p=i.getMaxPrecision(C.precision),p!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",p,"instead."));let ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ve=ce!==void 0?ce.length:0,He=0;X.morphAttributes.position!==void 0&&(He=1),X.morphAttributes.normal!==void 0&&(He=2),X.morphAttributes.color!==void 0&&(He=3);let ft,rt,nt,K;if(se){let it=si[se];ft=it.vertexShader,rt=it.fragmentShader}else ft=C.vertexShader,rt=C.fragmentShader,l.update(C),nt=l.getVertexShaderID(C),K=l.getFragmentShaderID(C);let $=t.getRenderTarget(),pe=t.state.buffers.depth.getReversed(),Ue=z.isInstancedMesh===!0,Ce=z.isBatchedMesh===!0,Qe=!!C.map,ca=!!C.matcap,w=!!Q,Tt=!!C.aoMap,Be=!!C.lightMap,Re=!!C.bumpMap,xe=!!C.normalMap,Lt=!!C.displacementMap,_e=!!C.emissiveMap,Ve=!!C.metalnessMap,Jt=!!C.roughnessMap,Bt=C.anisotropy>0,A=C.clearcoat>0,S=C.dispersion>0,B=C.iridescence>0,Z=C.sheen>0,j=C.transmission>0,W=Bt&&!!C.anisotropyMap,be=A&&!!C.clearcoatMap,ie=A&&!!C.clearcoatNormalMap,ye=A&&!!C.clearcoatRoughnessMap,Se=B&&!!C.iridescenceMap,ae=B&&!!C.iridescenceThicknessMap,fe=Z&&!!C.sheenColorMap,we=Z&&!!C.sheenRoughnessMap,Me=!!C.specularMap,le=!!C.specularColorMap,ke=!!C.specularIntensityMap,D=j&&!!C.transmissionMap,ne=j&&!!C.thicknessMap,re=!!C.gradientMap,he=!!C.alphaMap,ee=C.alphaTest>0,J=!!C.alphaHash,ge=!!C.extensions,Ne=Di;C.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ne=t.toneMapping);let _t={shaderID:se,shaderType:C.type,shaderName:C.name,vertexShader:ft,fragmentShader:rt,defines:C.defines,customVertexShaderID:nt,customFragmentShaderID:K,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&z._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&z.instanceColor!==null,instancingMorph:Ue&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?t.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:dr,alphaToCoverage:!!C.alphaToCoverage,map:Qe,matcap:ca,envMap:w,envMapMode:w&&Q.mapping,envMapCubeUVHeight:G,aoMap:Tt,lightMap:Be,bumpMap:Re,normalMap:xe,displacementMap:d&&Lt,emissiveMap:_e,normalMapObjectSpace:xe&&C.normalMapType===sC,normalMapTangentSpace:xe&&C.normalMapType===e0,metalnessMap:Ve,roughnessMap:Jt,anisotropy:Bt,anisotropyMap:W,clearcoat:A,clearcoatMap:be,clearcoatNormalMap:ie,clearcoatRoughnessMap:ye,dispersion:S,iridescence:B,iridescenceMap:Se,iridescenceThicknessMap:ae,sheen:Z,sheenColorMap:fe,sheenRoughnessMap:we,specularMap:Me,specularColorMap:le,specularIntensityMap:ke,transmission:j,transmissionMap:D,thicknessMap:ne,gradientMap:re,opaque:C.transparent===!1&&C.blending===cr&&C.alphaToCoverage===!1,alphaMap:he,alphaTest:ee,alphaHash:J,combine:C.combine,mapUv:Qe&&v(C.map.channel),aoMapUv:Tt&&v(C.aoMap.channel),lightMapUv:Be&&v(C.lightMap.channel),bumpMapUv:Re&&v(C.bumpMap.channel),normalMapUv:xe&&v(C.normalMap.channel),displacementMapUv:Lt&&v(C.displacementMap.channel),emissiveMapUv:_e&&v(C.emissiveMap.channel),metalnessMapUv:Ve&&v(C.metalnessMap.channel),roughnessMapUv:Jt&&v(C.roughnessMap.channel),anisotropyMapUv:W&&v(C.anisotropyMap.channel),clearcoatMapUv:be&&v(C.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&v(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(C.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(C.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(C.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(C.sheenRoughnessMap.channel),specularMapUv:Me&&v(C.specularMap.channel),specularColorMapUv:le&&v(C.specularColorMap.channel),specularIntensityMapUv:ke&&v(C.specularIntensityMap.channel),transmissionMapUv:D&&v(C.transmissionMap.channel),thicknessMapUv:ne&&v(C.thicknessMap.channel),alphaMapUv:he&&v(C.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(xe||Bt),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(Qe||he),fog:!!V,useFog:C.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:He,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:C.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Qe&&C.map.isVideoTexture===!0&&je.getTransfer(C.map.colorSpace)===ct,decodeVideoTextureEmissive:_e&&C.emissiveMap.isVideoTexture===!0&&je.getTransfer(C.emissiveMap.colorSpace)===ct,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===yn,flipSided:C.side===La,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:ge&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&C.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return _t.vertexUv1s=u.has(1),_t.vertexUv2s=u.has(2),_t.vertexUv3s=u.has(3),u.clear(),_t}function c(C){let M=[];if(C.shaderID?M.push(C.shaderID):(M.push(C.customVertexShaderID),M.push(C.customFragmentShaderID)),C.defines!==void 0)for(let R in C.defines)M.push(R),M.push(C.defines[R]);return C.isRawShaderMaterial===!1&&(g(M,C),y(M,C),M.push(t.outputColorSpace)),M.push(C.customProgramCacheKey),M.join()}function g(C,M){C.push(M.precision),C.push(M.outputColorSpace),C.push(M.envMapMode),C.push(M.envMapCubeUVHeight),C.push(M.mapUv),C.push(M.alphaMapUv),C.push(M.lightMapUv),C.push(M.aoMapUv),C.push(M.bumpMapUv),C.push(M.normalMapUv),C.push(M.displacementMapUv),C.push(M.emissiveMapUv),C.push(M.metalnessMapUv),C.push(M.roughnessMapUv),C.push(M.anisotropyMapUv),C.push(M.clearcoatMapUv),C.push(M.clearcoatNormalMapUv),C.push(M.clearcoatRoughnessMapUv),C.push(M.iridescenceMapUv),C.push(M.iridescenceThicknessMapUv),C.push(M.sheenColorMapUv),C.push(M.sheenRoughnessMapUv),C.push(M.specularMapUv),C.push(M.specularColorMapUv),C.push(M.specularIntensityMapUv),C.push(M.transmissionMapUv),C.push(M.thicknessMapUv),C.push(M.combine),C.push(M.fogExp2),C.push(M.sizeAttenuation),C.push(M.morphTargetsCount),C.push(M.morphAttributeCount),C.push(M.numDirLights),C.push(M.numPointLights),C.push(M.numSpotLights),C.push(M.numSpotLightMaps),C.push(M.numHemiLights),C.push(M.numRectAreaLights),C.push(M.numDirLightShadows),C.push(M.numPointLightShadows),C.push(M.numSpotLightShadows),C.push(M.numSpotLightShadowsWithMaps),C.push(M.numLightProbes),C.push(M.shadowMapType),C.push(M.toneMapping),C.push(M.numClippingPlanes),C.push(M.numClipIntersection),C.push(M.depthPacking)}function y(C,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),C.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),C.push(o.mask)}function _(C){let M=x[C.type],R;if(M){let P=si[M];R=gC.clone(P.uniforms)}else R=C.uniforms;return R}function T(C,M){let R;for(let P=0,z=f.length;P<z;P++){let V=f[P];if(V.cacheKey===M){R=V,++R.usedTimes;break}}return R===void 0&&(R=new sD(t,M,C,s),f.push(R)),R}function L(C){if(--C.usedTimes===0){let M=f.indexOf(C);f[M]=f[f.length-1],f.pop(),C.destroy()}}function E(C){l.remove(C)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:c,getUniforms:_,acquireProgram:T,releaseProgram:L,releaseShaderCache:E,programs:f,dispose:I}}function lD(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function uD(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function FC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function zC(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(h,d,p,x,v,m){let c=t[e];return c===void 0?(c={id:h.id,object:h,geometry:d,material:p,groupOrder:x,renderOrder:h.renderOrder,z:v,group:m},t[e]=c):(c.id=h.id,c.object=h,c.geometry=d,c.material=p,c.groupOrder=x,c.renderOrder=h.renderOrder,c.z=v,c.group=m),e++,c}function o(h,d,p,x,v,m){let c=r(h,d,p,x,v,m);p.transmission>0?n.push(c):p.transparent===!0?i.push(c):a.push(c)}function l(h,d,p,x,v,m){let c=r(h,d,p,x,v,m);p.transmission>0?n.unshift(c):p.transparent===!0?i.unshift(c):a.unshift(c)}function u(h,d){a.length>1&&a.sort(h||uD),n.length>1&&n.sort(d||FC),i.length>1&&i.sort(d||FC)}function f(){for(let h=e,d=t.length;h<d;h++){let p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:f,sort:u}}function cD(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new zC,t.set(n,[r])):i>=s.length?(r=new zC,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function fD(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new O,color:new Ze};break;case"SpotLight":a={position:new O,direction:new O,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new O,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":a={direction:new O,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":a={color:new Ze,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=a,a}}}function dD(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var hD=0;function pD(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function mD(t){let e=new fD,a=dD(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new O);let i=new O,s=new Nt,r=new Nt;function o(u){let f=0,h=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let p=0,x=0,v=0,m=0,c=0,g=0,y=0,_=0,T=0,L=0,E=0;u.sort(pD);for(let C=0,M=u.length;C<M;C++){let R=u[C],P=R.color,z=R.intensity,V=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=P.r*z,h+=P.g*z,d+=P.b*z;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],z);E++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,G=a.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=R.shadow.matrix,g++}n.directional[p]=q,p++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(P).multiplyScalar(z),q.distance=V,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[v]=q;let Q=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,Q.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[v]=Q.matrix,R.castShadow){let G=a.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=X,_++}v++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(P).multiplyScalar(z),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=q,m++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let Q=R.shadow,G=a.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=X,n.pointShadowMatrix[x]=R.shadow.matrix,y++}n.point[x]=q,x++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(z),q.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[c]=q,c++}}m>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==p||I.pointLength!==x||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==c||I.numDirectionalShadows!==g||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==T||I.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=c,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-L,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=E,I.directionalLength=p,I.pointLength=x,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=c,I.numDirectionalShadows=g,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=T,I.numLightProbes=E,n.version=hD++)}function l(u,f){let h=0,d=0,p=0,x=0,v=0,m=f.matrixWorldInverse;for(let c=0,g=u.length;c<g;c++){let y=u[c];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),h++}else if(y.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(y.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),x++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function kC(t){let e=new mD(t),a=[],n=[];function i(f){u.camera=f,a.length=0,n.length=0}function s(f){a.push(f)}function r(f){n.push(f)}function o(){e.setup(a)}function l(f){e.setupView(a,f)}let u={lightsArray:a,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function gD(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new kC(t),e.set(i,[o])):s>=r.length?(o=new kC(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}var xD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_D=`uniform sampler2D shadow_pass;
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
}`;function yD(t,e,a){let n=new jo,i=new Pe,s=new Pe,r=new Dt,o=new Gd({depthPacking:iC}),l=new qd,u={},f=a.maxTextureSize,h={[Ii]:La,[La]:Ii,[yn]:yn},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:xD,fragmentShader:_D}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ta;x.setAttribute("position",new $a(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ga(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kx;let c=this.type;this.render=function(L,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let C=t.getRenderTarget(),M=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),P=t.state;P.setBlending(Ri),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let z=c!==ni&&this.type===ni,V=c===ni&&this.type!==ni;for(let X=0,q=L.length;X<q;X++){let Q=L[X],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let se=G.getFrameExtents();if(i.multiply(se),s.copy(G.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/se.x),i.x=s.x*se.x,G.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/se.y),i.y=s.y*se.y,G.mapSize.y=s.y)),G.map===null||z===!0||V===!0){let ve=this.type!==ni?{minFilter:xn,magFilter:xn}:{};G.map!==null&&G.map.dispose(),G.map=new ei(i.x,i.y,ve),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}t.setRenderTarget(G.map),t.clear();let ce=G.getViewportCount();for(let ve=0;ve<ce;ve++){let He=G.getViewport(ve);r.set(s.x*He.x,s.y*He.y,s.x*He.z,s.y*He.w),P.viewport(r),G.updateMatrices(Q,ve),n=G.getFrustum(),_(E,I,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===ni&&g(G,I),G.needsUpdate=!1}c=this.type,m.needsUpdate=!1,t.setRenderTarget(C,M,R)};function g(L,E){let I=e.update(v);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ei(i.x,i.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,t.setRenderTarget(L.mapPass),t.clear(),t.renderBufferDirect(E,null,I,d,v,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,t.setRenderTarget(L.map),t.clear(),t.renderBufferDirect(E,null,I,p,v,null)}function y(L,E,I,C){let M=null,R=I.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(R!==void 0)M=R;else if(M=I.isPointLight===!0?l:o,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=M.uuid,z=E.uuid,V=u[P];V===void 0&&(V={},u[P]=V);let X=V[z];X===void 0&&(X=M.clone(),V[z]=X,E.addEventListener("dispose",T)),M=X}if(M.visible=E.visible,M.wireframe=E.wireframe,C===ni?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=t.properties.get(M);P.light=I}return M}function _(L,E,I,C,M){if(L.visible===!1)return;if(L.layers.test(E.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===ni)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,L.matrixWorld);let z=e.update(L),V=L.material;if(Array.isArray(V)){let X=z.groups;for(let q=0,Q=X.length;q<Q;q++){let G=X[q],se=V[G.materialIndex];if(se&&se.visible){let ce=y(L,se,C,M);L.onBeforeShadow(t,L,E,I,z,ce,G),t.renderBufferDirect(I,null,z,ce,L,G),L.onAfterShadow(t,L,E,I,z,ce,G)}}}else if(V.visible){let X=y(L,V,C,M);L.onBeforeShadow(t,L,E,I,z,X,null),t.renderBufferDirect(I,null,z,X,L,null),L.onAfterShadow(t,L,E,I,z,X,null)}}let P=L.children;for(let z=0,V=P.length;z<V;z++)_(P[z],E,I,C,M)}function T(L){L.target.removeEventListener("dispose",T);for(let I in u){let C=u[I],M=L.target.uuid;M in C&&(C[M].dispose(),delete C[M])}}}var vD={[ah]:nh,[ih]:oh,[sh]:lh,[fr]:rh,[nh]:ah,[oh]:ih,[lh]:sh,[rh]:fr};function SD(t,e){function a(){let D=!1,ne=new Dt,re=null,he=new Dt(0,0,0,0);return{setMask:function(ee){re!==ee&&!D&&(t.colorMask(ee,ee,ee,ee),re=ee)},setLocked:function(ee){D=ee},setClear:function(ee,J,ge,Ne,_t){_t===!0&&(ee*=Ne,J*=Ne,ge*=Ne),ne.set(ee,J,ge,Ne),he.equals(ne)===!1&&(t.clearColor(ee,J,ge,Ne),he.copy(ne))},reset:function(){D=!1,re=null,he.set(-1,0,0,0)}}}function n(){let D=!1,ne=!1,re=null,he=null,ee=null;return{setReversed:function(J){if(ne!==J){let ge=e.get("EXT_clip_control");J?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ne=J;let Ne=ee;ee=null,this.setClear(Ne)}},getReversed:function(){return ne},setTest:function(J){J?$(t.DEPTH_TEST):pe(t.DEPTH_TEST)},setMask:function(J){re!==J&&!D&&(t.depthMask(J),re=J)},setFunc:function(J){if(ne&&(J=vD[J]),he!==J){switch(J){case ah:t.depthFunc(t.NEVER);break;case nh:t.depthFunc(t.ALWAYS);break;case ih:t.depthFunc(t.LESS);break;case fr:t.depthFunc(t.LEQUAL);break;case sh:t.depthFunc(t.EQUAL);break;case rh:t.depthFunc(t.GEQUAL);break;case oh:t.depthFunc(t.GREATER);break;case lh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=J}},setLocked:function(J){D=J},setClear:function(J){ee!==J&&(ne&&(J=1-J),t.clearDepth(J),ee=J)},reset:function(){D=!1,re=null,he=null,ee=null,ne=!1}}}function i(){let D=!1,ne=null,re=null,he=null,ee=null,J=null,ge=null,Ne=null,_t=null;return{setTest:function(it){D||(it?$(t.STENCIL_TEST):pe(t.STENCIL_TEST))},setMask:function(it){ne!==it&&!D&&(t.stencilMask(it),ne=it)},setFunc:function(it,ri,Nn){(re!==it||he!==ri||ee!==Nn)&&(t.stencilFunc(it,ri,Nn),re=it,he=ri,ee=Nn)},setOp:function(it,ri,Nn){(J!==it||ge!==ri||Ne!==Nn)&&(t.stencilOp(it,ri,Nn),J=it,ge=ri,Ne=Nn)},setLocked:function(it){D=it},setClear:function(it){_t!==it&&(t.clearStencil(it),_t=it)},reset:function(){D=!1,ne=null,re=null,he=null,ee=null,J=null,ge=null,Ne=null,_t=null}}}let s=new a,r=new n,o=new i,l=new WeakMap,u=new WeakMap,f={},h={},d=new WeakMap,p=[],x=null,v=!1,m=null,c=null,g=null,y=null,_=null,T=null,L=null,E=new Ze(0,0,0),I=0,C=!1,M=null,R=null,P=null,z=null,V=null,X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Q=0,G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=Q>=2);let se=null,ce={},ve=t.getParameter(t.SCISSOR_BOX),He=t.getParameter(t.VIEWPORT),ft=new Dt().fromArray(ve),rt=new Dt().fromArray(He);function nt(D,ne,re,he){let ee=new Uint8Array(4),J=t.createTexture();t.bindTexture(D,J),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ge=0;ge<re;ge++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(ne,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,ee):t.texImage2D(ne+ge,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ee);return J}let K={};K[t.TEXTURE_2D]=nt(t.TEXTURE_2D,t.TEXTURE_2D,1),K[t.TEXTURE_CUBE_MAP]=nt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[t.TEXTURE_2D_ARRAY]=nt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),K[t.TEXTURE_3D]=nt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),$(t.DEPTH_TEST),r.setFunc(fr),Re(!1),xe(zx),$(t.CULL_FACE),Tt(Ri);function $(D){f[D]!==!0&&(t.enable(D),f[D]=!0)}function pe(D){f[D]!==!1&&(t.disable(D),f[D]=!1)}function Ue(D,ne){return h[D]!==ne?(t.bindFramebuffer(D,ne),h[D]=ne,D===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=ne),D===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ce(D,ne){let re=p,he=!1;if(D){re=d.get(ne),re===void 0&&(re=[],d.set(ne,re));let ee=D.textures;if(re.length!==ee.length||re[0]!==t.COLOR_ATTACHMENT0){for(let J=0,ge=ee.length;J<ge;J++)re[J]=t.COLOR_ATTACHMENT0+J;re.length=ee.length,he=!0}}else re[0]!==t.BACK&&(re[0]=t.BACK,he=!0);he&&t.drawBuffers(re)}function Qe(D){return x!==D?(t.useProgram(D),x=D,!0):!1}let ca={[bs]:t.FUNC_ADD,[Ib]:t.FUNC_SUBTRACT,[Rb]:t.FUNC_REVERSE_SUBTRACT};ca[Db]=t.MIN,ca[Pb]=t.MAX;let w={[Ub]:t.ZERO,[Ob]:t.ONE,[Nb]:t.SRC_COLOR,[Rd]:t.SRC_ALPHA,[Vb]:t.SRC_ALPHA_SATURATE,[kb]:t.DST_COLOR,[Fb]:t.DST_ALPHA,[Bb]:t.ONE_MINUS_SRC_COLOR,[Dd]:t.ONE_MINUS_SRC_ALPHA,[Hb]:t.ONE_MINUS_DST_COLOR,[zb]:t.ONE_MINUS_DST_ALPHA,[Gb]:t.CONSTANT_COLOR,[qb]:t.ONE_MINUS_CONSTANT_COLOR,[Xb]:t.CONSTANT_ALPHA,[Wb]:t.ONE_MINUS_CONSTANT_ALPHA};function Tt(D,ne,re,he,ee,J,ge,Ne,_t,it){if(D===Ri){v===!0&&(pe(t.BLEND),v=!1);return}if(v===!1&&($(t.BLEND),v=!0),D!==wb){if(D!==m||it!==C){if((c!==bs||_!==bs)&&(t.blendEquation(t.FUNC_ADD),c=bs,_=bs),it)switch(D){case cr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hx:t.blendFunc(t.ONE,t.ONE);break;case Vx:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Gx:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case cr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hx:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Vx:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gx:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}g=null,y=null,T=null,L=null,E.set(0,0,0),I=0,m=D,C=it}return}ee=ee||ne,J=J||re,ge=ge||he,(ne!==c||ee!==_)&&(t.blendEquationSeparate(ca[ne],ca[ee]),c=ne,_=ee),(re!==g||he!==y||J!==T||ge!==L)&&(t.blendFuncSeparate(w[re],w[he],w[J],w[ge]),g=re,y=he,T=J,L=ge),(Ne.equals(E)===!1||_t!==I)&&(t.blendColor(Ne.r,Ne.g,Ne.b,_t),E.copy(Ne),I=_t),m=D,C=!1}function Be(D,ne){D.side===yn?pe(t.CULL_FACE):$(t.CULL_FACE);let re=D.side===La;ne&&(re=!re),Re(re),D.blending===cr&&D.transparent===!1?Tt(Ri):Tt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);let he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_e(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?$(t.SAMPLE_ALPHA_TO_COVERAGE):pe(t.SAMPLE_ALPHA_TO_COVERAGE)}function Re(D){M!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),M=D)}function xe(D){D!==Ab?($(t.CULL_FACE),D!==R&&(D===zx?t.cullFace(t.BACK):D===Eb?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):pe(t.CULL_FACE),R=D}function Lt(D){D!==P&&(q&&t.lineWidth(D),P=D)}function _e(D,ne,re){D?($(t.POLYGON_OFFSET_FILL),(z!==ne||V!==re)&&(t.polygonOffset(ne,re),z=ne,V=re)):pe(t.POLYGON_OFFSET_FILL)}function Ve(D){D?$(t.SCISSOR_TEST):pe(t.SCISSOR_TEST)}function Jt(D){D===void 0&&(D=t.TEXTURE0+X-1),se!==D&&(t.activeTexture(D),se=D)}function Bt(D,ne,re){re===void 0&&(se===null?re=t.TEXTURE0+X-1:re=se);let he=ce[re];he===void 0&&(he={type:void 0,texture:void 0},ce[re]=he),(he.type!==D||he.texture!==ne)&&(se!==re&&(t.activeTexture(re),se=re),t.bindTexture(D,ne||K[D]),he.type=D,he.texture=ne)}function A(){let D=ce[se];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function S(){try{t.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{t.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{t.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{t.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{t.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{t.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{t.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{t.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{t.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{t.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(D){ft.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),ft.copy(D))}function we(D){rt.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),rt.copy(D))}function Me(D,ne){let re=u.get(ne);re===void 0&&(re=new WeakMap,u.set(ne,re));let he=re.get(D);he===void 0&&(he=t.getUniformBlockIndex(ne,D.name),re.set(D,he))}function le(D,ne){let he=u.get(ne).get(D);l.get(ne)!==he&&(t.uniformBlockBinding(ne,he,D.__bindingPointIndex),l.set(ne,he))}function ke(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},se=null,ce={},h={},d=new WeakMap,p=[],x=null,v=!1,m=null,c=null,g=null,y=null,_=null,T=null,L=null,E=new Ze(0,0,0),I=0,C=!1,M=null,R=null,P=null,z=null,V=null,ft.set(0,0,t.canvas.width,t.canvas.height),rt.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:$,disable:pe,bindFramebuffer:Ue,drawBuffers:Ce,useProgram:Qe,setBlending:Tt,setMaterial:Be,setFlipSided:Re,setCullFace:xe,setLineWidth:Lt,setPolygonOffset:_e,setScissorTest:Ve,activeTexture:Jt,bindTexture:Bt,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:Se,texImage3D:ae,updateUBOMapping:Me,uniformBlockBinding:le,texStorage2D:ie,texStorage3D:ye,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:W,compressedTexSubImage3D:be,scissor:fe,viewport:we,reset:ke}}function MD(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Pe,f=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,S){return p?new OffscreenCanvas(A,S):ku("canvas")}function v(A,S,B){let Z=1,j=Bt(A);if((j.width>B||j.height>B)&&(Z=B/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let W=Math.floor(Z*j.width),be=Math.floor(Z*j.height);h===void 0&&(h=x(W,be));let ie=S?x(W,be):h;return ie.width=W,ie.height=be,ie.getContext("2d").drawImage(A,0,0,W,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+W+"x"+be+")."),ie}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function m(A){return A.generateMipmaps}function c(A){t.generateMipmap(A)}function g(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function y(A,S,B,Z,j=!1){if(A!==null){if(t[A]!==void 0)return t[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=S;if(S===t.RED&&(B===t.FLOAT&&(W=t.R32F),B===t.HALF_FLOAT&&(W=t.R16F),B===t.UNSIGNED_BYTE&&(W=t.R8)),S===t.RED_INTEGER&&(B===t.UNSIGNED_BYTE&&(W=t.R8UI),B===t.UNSIGNED_SHORT&&(W=t.R16UI),B===t.UNSIGNED_INT&&(W=t.R32UI),B===t.BYTE&&(W=t.R8I),B===t.SHORT&&(W=t.R16I),B===t.INT&&(W=t.R32I)),S===t.RG&&(B===t.FLOAT&&(W=t.RG32F),B===t.HALF_FLOAT&&(W=t.RG16F),B===t.UNSIGNED_BYTE&&(W=t.RG8)),S===t.RG_INTEGER&&(B===t.UNSIGNED_BYTE&&(W=t.RG8UI),B===t.UNSIGNED_SHORT&&(W=t.RG16UI),B===t.UNSIGNED_INT&&(W=t.RG32UI),B===t.BYTE&&(W=t.RG8I),B===t.SHORT&&(W=t.RG16I),B===t.INT&&(W=t.RG32I)),S===t.RGB_INTEGER&&(B===t.UNSIGNED_BYTE&&(W=t.RGB8UI),B===t.UNSIGNED_SHORT&&(W=t.RGB16UI),B===t.UNSIGNED_INT&&(W=t.RGB32UI),B===t.BYTE&&(W=t.RGB8I),B===t.SHORT&&(W=t.RGB16I),B===t.INT&&(W=t.RGB32I)),S===t.RGBA_INTEGER&&(B===t.UNSIGNED_BYTE&&(W=t.RGBA8UI),B===t.UNSIGNED_SHORT&&(W=t.RGBA16UI),B===t.UNSIGNED_INT&&(W=t.RGBA32UI),B===t.BYTE&&(W=t.RGBA8I),B===t.SHORT&&(W=t.RGBA16I),B===t.INT&&(W=t.RGBA32I)),S===t.RGB&&(B===t.UNSIGNED_INT_5_9_9_9_REV&&(W=t.RGB9_E5),B===t.UNSIGNED_INT_10F_11F_11F_REV&&(W=t.R11F_G11F_B10F)),S===t.RGBA){let be=j?Fu:je.getTransfer(Z);B===t.FLOAT&&(W=t.RGBA32F),B===t.HALF_FLOAT&&(W=t.RGBA16F),B===t.UNSIGNED_BYTE&&(W=be===ct?t.SRGB8_ALPHA8:t.RGBA8),B===t.UNSIGNED_SHORT_4_4_4_4&&(W=t.RGBA4),B===t.UNSIGNED_SHORT_5_5_5_1&&(W=t.RGB5_A1)}return(W===t.R16F||W===t.R32F||W===t.RG16F||W===t.RG32F||W===t.RGBA16F||W===t.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function _(A,S){let B;return A?S===null||S===Is||S===al?B=t.DEPTH24_STENCIL8:S===ii?B=t.DEPTH32F_STENCIL8:S===el&&(B=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Is||S===al?B=t.DEPTH_COMPONENT24:S===ii?B=t.DEPTH_COMPONENT32F:S===el&&(B=t.DEPTH_COMPONENT16),B}function T(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==xn&&A.minFilter!==Dn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function L(A){let S=A.target;S.removeEventListener("dispose",L),I(S),S.isVideoTexture&&f.delete(S)}function E(A){let S=A.target;S.removeEventListener("dispose",E),M(S)}function I(A){let S=n.get(A);if(S.__webglInit===void 0)return;let B=A.source,Z=d.get(B);if(Z){let j=Z[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&C(A),Object.keys(Z).length===0&&d.delete(B)}n.remove(A)}function C(A){let S=n.get(A);t.deleteTexture(S.__webglTexture);let B=A.source,Z=d.get(B);delete Z[S.__cacheKey],r.memory.textures--}function M(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let j=0;j<S.__webglFramebuffer[Z].length;j++)t.deleteFramebuffer(S.__webglFramebuffer[Z][j]);else t.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)t.deleteFramebuffer(S.__webglFramebuffer[Z]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=A.textures;for(let Z=0,j=B.length;Z<j;Z++){let W=n.get(B[Z]);W.__webglTexture&&(t.deleteTexture(W.__webglTexture),r.memory.textures--),n.remove(B[Z])}n.remove(A)}let R=0;function P(){R=0}function z(){let A=R;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),R+=1,A}function V(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function X(A,S){let B=n.get(A);if(A.isVideoTexture&&Ve(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,A,S);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+S)}function q(A,S){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){K(B,A,S);return}a.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+S)}function Q(A,S){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){K(B,A,S);return}a.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+S)}function G(A,S){let B=n.get(A);if(A.version>0&&B.__version!==A.version){$(B,A,S);return}a.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+S)}let se={[Pd]:t.REPEAT,[Ms]:t.CLAMP_TO_EDGE,[Ud]:t.MIRRORED_REPEAT},ce={[xn]:t.NEAREST,[aC]:t.NEAREST_MIPMAP_NEAREST,[cc]:t.NEAREST_MIPMAP_LINEAR,[Dn]:t.LINEAR,[fh]:t.LINEAR_MIPMAP_NEAREST,[ws]:t.LINEAR_MIPMAP_LINEAR},ve={[rC]:t.NEVER,[dC]:t.ALWAYS,[oC]:t.LESS,[t0]:t.LEQUAL,[lC]:t.EQUAL,[fC]:t.GEQUAL,[uC]:t.GREATER,[cC]:t.NOTEQUAL};function He(A,S){if(S.type===ii&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Dn||S.magFilter===fh||S.magFilter===cc||S.magFilter===ws||S.minFilter===Dn||S.minFilter===fh||S.minFilter===cc||S.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,se[S.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,se[S.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,se[S.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,ce[S.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,ce[S.minFilter]),S.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,ve[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xn||S.minFilter!==cc&&S.minFilter!==ws||S.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ft(A,S){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",L));let Z=S.source,j=d.get(Z);j===void 0&&(j={},d.set(Z,j));let W=V(S);if(W!==A.__cacheKey){j[W]===void 0&&(j[W]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,B=!0),j[W].usedTimes++;let be=j[A.__cacheKey];be!==void 0&&(j[A.__cacheKey].usedTimes--,be.usedTimes===0&&C(S)),A.__cacheKey=W,A.__webglTexture=j[W].texture}return B}function rt(A,S,B){return Math.floor(Math.floor(A/B)/S)}function nt(A,S,B,Z){let W=A.updateRanges;if(W.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,B,Z,S.data);else{W.sort((ae,fe)=>ae.start-fe.start);let be=0;for(let ae=1;ae<W.length;ae++){let fe=W[be],we=W[ae],Me=fe.start+fe.count,le=rt(we.start,S.width,4),ke=rt(fe.start,S.width,4);we.start<=Me+1&&le===ke&&rt(we.start+we.count-1,S.width,4)===le?fe.count=Math.max(fe.count,we.start+we.count-fe.start):(++be,W[be]=we)}W.length=be+1;let ie=t.getParameter(t.UNPACK_ROW_LENGTH),ye=t.getParameter(t.UNPACK_SKIP_PIXELS),Se=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let ae=0,fe=W.length;ae<fe;ae++){let we=W[ae],Me=Math.floor(we.start/4),le=Math.ceil(we.count/4),ke=Me%S.width,D=Math.floor(Me/S.width),ne=le,re=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(t.UNPACK_SKIP_ROWS,D),a.texSubImage2D(t.TEXTURE_2D,0,ke,D,ne,re,B,Z,S.data)}A.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ie),t.pixelStorei(t.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(t.UNPACK_SKIP_ROWS,Se)}}function K(A,S,B){let Z=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=t.TEXTURE_3D);let j=ft(A,S),W=S.source;a.bindTexture(Z,A.__webglTexture,t.TEXTURE0+B);let be=n.get(W);if(W.version!==be.__version||j===!0){a.activeTexture(t.TEXTURE0+B);let ie=je.getPrimaries(je.workingColorSpace),ye=S.colorSpace===Pi?null:je.getPrimaries(S.colorSpace),Se=S.colorSpace===Pi||ie===ye?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ae=v(S.image,!1,i.maxTextureSize);ae=Jt(S,ae);let fe=s.convert(S.format,S.colorSpace),we=s.convert(S.type),Me=y(S.internalFormat,fe,we,S.colorSpace,S.isVideoTexture);He(Z,S);let le,ke=S.mipmaps,D=S.isVideoTexture!==!0,ne=be.__version===void 0||j===!0,re=W.dataReady,he=T(S,ae);if(S.isDepthTexture)Me=_(S.format===nl,S.type),ne&&(D?a.texStorage2D(t.TEXTURE_2D,1,Me,ae.width,ae.height):a.texImage2D(t.TEXTURE_2D,0,Me,ae.width,ae.height,0,fe,we,null));else if(S.isDataTexture)if(ke.length>0){D&&ne&&a.texStorage2D(t.TEXTURE_2D,he,Me,ke[0].width,ke[0].height);for(let ee=0,J=ke.length;ee<J;ee++)le=ke[ee],D?re&&a.texSubImage2D(t.TEXTURE_2D,ee,0,0,le.width,le.height,fe,we,le.data):a.texImage2D(t.TEXTURE_2D,ee,Me,le.width,le.height,0,fe,we,le.data);S.generateMipmaps=!1}else D?(ne&&a.texStorage2D(t.TEXTURE_2D,he,Me,ae.width,ae.height),re&&nt(S,ae,fe,we)):a.texImage2D(t.TEXTURE_2D,0,Me,ae.width,ae.height,0,fe,we,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){D&&ne&&a.texStorage3D(t.TEXTURE_2D_ARRAY,he,Me,ke[0].width,ke[0].height,ae.depth);for(let ee=0,J=ke.length;ee<J;ee++)if(le=ke[ee],S.format!==vn)if(fe!==null)if(D){if(re)if(S.layerUpdates.size>0){let ge=l0(le.width,le.height,S.format,S.type);for(let Ne of S.layerUpdates){let _t=le.data.subarray(Ne*ge/le.data.BYTES_PER_ELEMENT,(Ne+1)*ge/le.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,Ne,le.width,le.height,1,fe,_t)}S.clearLayerUpdates()}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,ae.depth,fe,le.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ee,Me,le.width,le.height,ae.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?re&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,0,le.width,le.height,ae.depth,fe,we,le.data):a.texImage3D(t.TEXTURE_2D_ARRAY,ee,Me,le.width,le.height,ae.depth,0,fe,we,le.data)}else{D&&ne&&a.texStorage2D(t.TEXTURE_2D,he,Me,ke[0].width,ke[0].height);for(let ee=0,J=ke.length;ee<J;ee++)le=ke[ee],S.format!==vn?fe!==null?D?re&&a.compressedTexSubImage2D(t.TEXTURE_2D,ee,0,0,le.width,le.height,fe,le.data):a.compressedTexImage2D(t.TEXTURE_2D,ee,Me,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?re&&a.texSubImage2D(t.TEXTURE_2D,ee,0,0,le.width,le.height,fe,we,le.data):a.texImage2D(t.TEXTURE_2D,ee,Me,le.width,le.height,0,fe,we,le.data)}else if(S.isDataArrayTexture)if(D){if(ne&&a.texStorage3D(t.TEXTURE_2D_ARRAY,he,Me,ae.width,ae.height,ae.depth),re)if(S.layerUpdates.size>0){let ee=l0(ae.width,ae.height,S.format,S.type);for(let J of S.layerUpdates){let ge=ae.data.subarray(J*ee/ae.data.BYTES_PER_ELEMENT,(J+1)*ee/ae.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,J,ae.width,ae.height,1,fe,we,ge)}S.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,fe,we,ae.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,Me,ae.width,ae.height,ae.depth,0,fe,we,ae.data);else if(S.isData3DTexture)D?(ne&&a.texStorage3D(t.TEXTURE_3D,he,Me,ae.width,ae.height,ae.depth),re&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,fe,we,ae.data)):a.texImage3D(t.TEXTURE_3D,0,Me,ae.width,ae.height,ae.depth,0,fe,we,ae.data);else if(S.isFramebufferTexture){if(ne)if(D)a.texStorage2D(t.TEXTURE_2D,he,Me,ae.width,ae.height);else{let ee=ae.width,J=ae.height;for(let ge=0;ge<he;ge++)a.texImage2D(t.TEXTURE_2D,ge,Me,ee,J,0,fe,we,null),ee>>=1,J>>=1}}else if(ke.length>0){if(D&&ne){let ee=Bt(ke[0]);a.texStorage2D(t.TEXTURE_2D,he,Me,ee.width,ee.height)}for(let ee=0,J=ke.length;ee<J;ee++)le=ke[ee],D?re&&a.texSubImage2D(t.TEXTURE_2D,ee,0,0,fe,we,le):a.texImage2D(t.TEXTURE_2D,ee,Me,fe,we,le);S.generateMipmaps=!1}else if(D){if(ne){let ee=Bt(ae);a.texStorage2D(t.TEXTURE_2D,he,Me,ee.width,ee.height)}re&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,fe,we,ae)}else a.texImage2D(t.TEXTURE_2D,0,Me,fe,we,ae);m(S)&&c(Z),be.__version=W.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function $(A,S,B){if(S.image.length!==6)return;let Z=ft(A,S),j=S.source;a.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+B);let W=n.get(j);if(j.version!==W.__version||Z===!0){a.activeTexture(t.TEXTURE0+B);let be=je.getPrimaries(je.workingColorSpace),ie=S.colorSpace===Pi?null:je.getPrimaries(S.colorSpace),ye=S.colorSpace===Pi||be===ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Se=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,fe=[];for(let J=0;J<6;J++)!Se&&!ae?fe[J]=v(S.image[J],!0,i.maxCubemapSize):fe[J]=ae?S.image[J].image:S.image[J],fe[J]=Jt(S,fe[J]);let we=fe[0],Me=s.convert(S.format,S.colorSpace),le=s.convert(S.type),ke=y(S.internalFormat,Me,le,S.colorSpace),D=S.isVideoTexture!==!0,ne=W.__version===void 0||Z===!0,re=j.dataReady,he=T(S,we);He(t.TEXTURE_CUBE_MAP,S);let ee;if(Se){D&&ne&&a.texStorage2D(t.TEXTURE_CUBE_MAP,he,ke,we.width,we.height);for(let J=0;J<6;J++){ee=fe[J].mipmaps;for(let ge=0;ge<ee.length;ge++){let Ne=ee[ge];S.format!==vn?Me!==null?D?re&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,Ne.width,Ne.height,Me,Ne.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,ke,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?re&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,Ne.width,Ne.height,Me,le,Ne.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,ke,Ne.width,Ne.height,0,Me,le,Ne.data)}}}else{if(ee=S.mipmaps,D&&ne){ee.length>0&&he++;let J=Bt(fe[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,he,ke,J.width,J.height)}for(let J=0;J<6;J++)if(ae){D?re&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,fe[J].width,fe[J].height,Me,le,fe[J].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ke,fe[J].width,fe[J].height,0,Me,le,fe[J].data);for(let ge=0;ge<ee.length;ge++){let _t=ee[ge].image[J].image;D?re&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,_t.width,_t.height,Me,le,_t.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,ke,_t.width,_t.height,0,Me,le,_t.data)}}else{D?re&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Me,le,fe[J]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ke,Me,le,fe[J]);for(let ge=0;ge<ee.length;ge++){let Ne=ee[ge];D?re&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Me,le,Ne.image[J]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,ke,Me,le,Ne.image[J])}}}m(S)&&c(t.TEXTURE_CUBE_MAP),W.__version=j.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function pe(A,S,B,Z,j,W){let be=s.convert(B.format,B.colorSpace),ie=s.convert(B.type),ye=y(B.internalFormat,be,ie,B.colorSpace),Se=n.get(S),ae=n.get(B);if(ae.__renderTarget=S,!Se.__hasExternalTextures){let fe=Math.max(1,S.width>>W),we=Math.max(1,S.height>>W);j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY?a.texImage3D(j,W,ye,fe,we,S.depth,0,be,ie,null):a.texImage2D(j,W,ye,fe,we,0,be,ie,null)}a.bindFramebuffer(t.FRAMEBUFFER,A),_e(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Z,j,ae.__webglTexture,0,Lt(S)):(j===t.TEXTURE_2D||j>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Z,j,ae.__webglTexture,W),a.bindFramebuffer(t.FRAMEBUFFER,null)}function Ue(A,S,B){if(t.bindRenderbuffer(t.RENDERBUFFER,A),S.depthBuffer){let Z=S.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,W=_(S.stencilBuffer,j),be=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=Lt(S);_e(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ie,W,S.width,S.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,ie,W,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,W,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,be,t.RENDERBUFFER,A)}else{let Z=S.textures;for(let j=0;j<Z.length;j++){let W=Z[j],be=s.convert(W.format,W.colorSpace),ie=s.convert(W.type),ye=y(W.internalFormat,be,ie,W.colorSpace),Se=Lt(S);B&&_e(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Se,ye,S.width,S.height):_e(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Se,ye,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,ye,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ce(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(t.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let j=Z.__webglTexture,W=Lt(S);if(S.depthTexture.format===Yo)_e(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,j,0,W):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,j,0);else if(S.depthTexture.format===nl)_e(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,j,0,W):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Qe(A){let S=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=Z}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Z=A.texture.mipmaps;Z&&Z.length>0?Ce(S.__webglFramebuffer[0],A):Ce(S.__webglFramebuffer,A)}else if(B){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=t.createRenderbuffer(),Ue(S.__webglDepthbuffer[Z],A,!1);else{let j=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer[Z];t.bindRenderbuffer(t.RENDERBUFFER,W),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,W)}}else{let Z=A.texture.mipmaps;if(Z&&Z.length>0?a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),Ue(S.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,W),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,W)}}a.bindFramebuffer(t.FRAMEBUFFER,null)}function ca(A,S,B){let Z=n.get(A);S!==void 0&&pe(Z.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),B!==void 0&&Qe(A)}function w(A){let S=A.texture,B=n.get(A),Z=n.get(S);A.addEventListener("dispose",E);let j=A.textures,W=A.isWebGLCubeRenderTarget===!0,be=j.length>1;if(be||(Z.__webglTexture===void 0&&(Z.__webglTexture=t.createTexture()),Z.__version=S.version,r.memory.textures++),W){B.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[ie]=[];for(let ye=0;ye<S.mipmaps.length;ye++)B.__webglFramebuffer[ie][ye]=t.createFramebuffer()}else B.__webglFramebuffer[ie]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)B.__webglFramebuffer[ie]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(be)for(let ie=0,ye=j.length;ie<ye;ie++){let Se=n.get(j[ie]);Se.__webglTexture===void 0&&(Se.__webglTexture=t.createTexture(),r.memory.textures++)}if(A.samples>0&&_e(A)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ie=0;ie<j.length;ie++){let ye=j[ie];B.__webglColorRenderbuffer[ie]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[ie]);let Se=s.convert(ye.format,ye.colorSpace),ae=s.convert(ye.type),fe=y(ye.internalFormat,Se,ae,ye.colorSpace,A.isXRRenderTarget===!0),we=Lt(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,we,fe,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.RENDERBUFFER,B.__webglColorRenderbuffer[ie])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=t.createRenderbuffer(),Ue(B.__webglDepthRenderbuffer,A,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(W){a.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture),He(t.TEXTURE_CUBE_MAP,S);for(let ie=0;ie<6;ie++)if(S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)pe(B.__webglFramebuffer[ie][ye],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye);else pe(B.__webglFramebuffer[ie],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(S)&&c(t.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(be){for(let ie=0,ye=j.length;ie<ye;ie++){let Se=j[ie],ae=n.get(Se),fe=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(fe=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(fe,ae.__webglTexture),He(fe,Se),pe(B.__webglFramebuffer,A,Se,t.COLOR_ATTACHMENT0+ie,fe,0),m(Se)&&c(fe)}a.unbindTexture()}else{let ie=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(ie,Z.__webglTexture),He(ie,S),S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)pe(B.__webglFramebuffer[ye],A,S,t.COLOR_ATTACHMENT0,ie,ye);else pe(B.__webglFramebuffer,A,S,t.COLOR_ATTACHMENT0,ie,0);m(S)&&c(ie),a.unbindTexture()}A.depthBuffer&&Qe(A)}function Tt(A){let S=A.textures;for(let B=0,Z=S.length;B<Z;B++){let j=S[B];if(m(j)){let W=g(A),be=n.get(j).__webglTexture;a.bindTexture(W,be),c(W),a.unbindTexture()}}}let Be=[],Re=[];function xe(A){if(A.samples>0){if(_e(A)===!1){let S=A.textures,B=A.width,Z=A.height,j=t.COLOR_BUFFER_BIT,W=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,be=n.get(A),ie=S.length>1;if(ie)for(let Se=0;Se<S.length;Se++)a.bindFramebuffer(t.FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,be.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let ye=A.texture.mipmaps;ye&&ye.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Se=0;Se<S.length;Se++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=t.STENCIL_BUFFER_BIT)),ie){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);let ae=n.get(S[Se]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ae,0)}t.blitFramebuffer(0,0,B,Z,0,0,B,Z,j,t.NEAREST),l===!0&&(Be.length=0,Re.length=0,Be.push(t.COLOR_ATTACHMENT0+Se),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Be.push(W),Re.push(W),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Re)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Be))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ie)for(let Se=0;Se<S.length;Se++){a.bindFramebuffer(t.FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);let ae=n.get(S[Se]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,be.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,ae,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function Lt(A){return Math.min(i.maxSamples,A.samples)}function _e(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ve(A){let S=r.render.frame;f.get(A)!==S&&(f.set(A,S),A.update())}function Jt(A,S){let B=A.colorSpace,Z=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==dr&&B!==Pi&&(je.getTransfer(B)===ct?(Z!==vn||j!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=z,this.resetTextureUnits=P,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=ca,this.setupRenderTarget=w,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=_e}function bD(t,e){function a(n,i=Pi){let s,r=je.getTransfer(i);if(n===On)return t.UNSIGNED_BYTE;if(n===hh)return t.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return t.UNSIGNED_SHORT_5_5_5_1;if(n===Zx)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===Kx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wx)return t.BYTE;if(n===Yx)return t.SHORT;if(n===el)return t.UNSIGNED_SHORT;if(n===dh)return t.INT;if(n===Is)return t.UNSIGNED_INT;if(n===ii)return t.FLOAT;if(n===tl)return t.HALF_FLOAT;if(n===Jx)return t.ALPHA;if(n===Qx)return t.RGB;if(n===vn)return t.RGBA;if(n===Yo)return t.DEPTH_COMPONENT;if(n===nl)return t.DEPTH_STENCIL;if(n===jx)return t.RED;if(n===mh)return t.RED_INTEGER;if(n===$x)return t.RG;if(n===gh)return t.RG_INTEGER;if(n===xh)return t.RGBA_INTEGER;if(n===fc||n===dc||n===hc||n===pc)if(r===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===fc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===fc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_h||n===yh||n===vh||n===Sh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_h)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mh||n===bh||n===Ch)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Mh||n===bh)return r===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ch)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Th||n===Lh||n===Ah||n===Eh||n===wh||n===Ih||n===Rh||n===Dh||n===Ph||n===Uh||n===Oh||n===Nh||n===Bh||n===Fh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Th)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lh)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ah)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eh)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wh)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ih)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rh)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dh)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ph)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oh)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nh)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bh)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fh)return r===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zh||n===kh||n===Hh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===zh)return r===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vh||n===Gh||n===qh||n===Xh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Vh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Gh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===al?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var CD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TD=`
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

}`,S0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new Qu(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new Un({vertexShader:CD,fragmentShader:TD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new ga(new gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},M0=class extends $n{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,f=null,h=null,d=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new S0,c={},g=a.getContextAttributes(),y=null,_=null,T=[],L=[],E=new Pe,I=null,C=new Oa;C.viewport=new Dt;let M=new Oa;M.viewport=new Dt;let R=[C,M],P=new eh,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let $=T[K];return $===void 0&&($=new Qo,T[K]=$),$.getTargetRaySpace()},this.getControllerGrip=function(K){let $=T[K];return $===void 0&&($=new Qo,T[K]=$),$.getGripSpace()},this.getHand=function(K){let $=T[K];return $===void 0&&($=new Qo,T[K]=$),$.getHandSpace()};function X(K){let $=L.indexOf(K.inputSource);if($===-1)return;let pe=T[$];pe!==void 0&&(pe.update(K.inputSource,K.frame,u||r),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",Q);for(let K=0;K<T.length;K++){let $=L[K];$!==null&&(L[K]=null,T[K].disconnect($))}z=null,V=null,m.reset();for(let K in c)delete c[K];e.setRenderTarget(y),p=null,d=null,h=null,i=null,_=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,a)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",q),i.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await a.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ue=null,Ce=null;g.depth&&(Ce=g.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,pe=g.stencil?nl:Yo,Ue=g.stencil?al:Is);let Qe={colorFormat:a.RGBA8,depthFormat:Ce,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ei(d.textureWidth,d.textureHeight,{format:vn,type:On,depthTexture:new Ju(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,a,pe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ei(p.framebufferWidth,p.framebufferHeight,{format:vn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),nt.setContext(i),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let $=0;$<K.removed.length;$++){let pe=K.removed[$],Ue=L.indexOf(pe);Ue>=0&&(L[Ue]=null,T[Ue].disconnect(pe))}for(let $=0;$<K.added.length;$++){let pe=K.added[$],Ue=L.indexOf(pe);if(Ue===-1){for(let Qe=0;Qe<T.length;Qe++)if(Qe>=L.length){L.push(pe),Ue=Qe;break}else if(L[Qe]===null){L[Qe]=pe,Ue=Qe;break}if(Ue===-1)break}let Ce=T[Ue];Ce&&Ce.connect(pe)}}let G=new O,se=new O;function ce(K,$,pe){G.setFromMatrixPosition($.matrixWorld),se.setFromMatrixPosition(pe.matrixWorld);let Ue=G.distanceTo(se),Ce=$.projectionMatrix.elements,Qe=pe.projectionMatrix.elements,ca=Ce[14]/(Ce[10]-1),w=Ce[14]/(Ce[10]+1),Tt=(Ce[9]+1)/Ce[5],Be=(Ce[9]-1)/Ce[5],Re=(Ce[8]-1)/Ce[0],xe=(Qe[8]+1)/Qe[0],Lt=ca*Re,_e=ca*xe,Ve=Ue/(-Re+xe),Jt=Ve*-Re;if($.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Jt),K.translateZ(Ve),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ce[10]===-1)K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Bt=ca+Ve,A=w+Ve,S=Lt-Jt,B=_e+(Ue-Jt),Z=Tt*w/A*Bt,j=Be*w/A*Bt;K.projectionMatrix.makePerspective(S,B,Z,j,Bt,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ve(K,$){$===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices($.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let $=K.near,pe=K.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),P.near=M.near=C.near=$,P.far=M.far=C.far=pe,(z!==P.near||V!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,V=P.far),P.layers.mask=K.layers.mask|6,C.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let Ue=K.parent,Ce=P.cameras;ve(P,Ue);for(let Qe=0;Qe<Ce.length;Qe++)ve(Ce[Qe],Ue);Ce.length===2?ce(P,C,M):P.projectionMatrix.copy(C.projectionMatrix),He(K,P,Ue)};function He(K,$,pe){pe===null?K.matrix.copy($.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply($.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Zo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(K){return c[K]};let ft=null;function rt(K,$){if(f=$.getViewerPose(u||r),x=$,f!==null){let pe=f.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ue=!1;pe.length!==P.cameras.length&&(P.cameras.length=0,Ue=!0);for(let w=0;w<pe.length;w++){let Tt=pe[w],Be=null;if(p!==null)Be=p.getViewport(Tt);else{let xe=h.getViewSubImage(d,Tt);Be=xe.viewport,w===0&&(e.setRenderTargetTextures(_,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(_))}let Re=R[w];Re===void 0&&(Re=new Oa,Re.layers.enable(w),Re.viewport=new Dt,R[w]=Re),Re.matrix.fromArray(Tt.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Tt.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Be.x,Be.y,Be.width,Be.height),w===0&&(P.matrix.copy(Re.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ue===!0&&P.cameras.push(Re)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let w=h.getDepthInformation(pe[0]);w&&w.isValid&&w.texture&&m.init(w,i.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let w=0;w<pe.length;w++){let Tt=pe[w].camera;if(Tt){let Be=c[Tt];Be||(Be=new Qu,c[Tt]=Be);let Re=h.getCameraImage(Tt);Be.sourceTexture=Re}}}}for(let pe=0;pe<T.length;pe++){let Ue=L[pe],Ce=T[pe];Ue!==null&&Ce!==void 0&&Ce.update(Ue,$,u||r)}ft&&ft(K,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}let nt=new HC;nt.setAnimationLoop(rt),this.setAnimationLoop=function(K){ft=K},this.dispose=function(){}}},br=new Pn,LD=new Nt;function AD(t,e){function a(m,c){m.matrixAutoUpdate===!0&&m.updateMatrix(),c.value.copy(m.matrix)}function n(m,c){c.color.getRGB(m.fogColor.value,s0(t)),c.isFog?(m.fogNear.value=c.near,m.fogFar.value=c.far):c.isFogExp2&&(m.fogDensity.value=c.density)}function i(m,c,g,y,_){c.isMeshBasicMaterial||c.isMeshLambertMaterial?s(m,c):c.isMeshToonMaterial?(s(m,c),h(m,c)):c.isMeshPhongMaterial?(s(m,c),f(m,c)):c.isMeshStandardMaterial?(s(m,c),d(m,c),c.isMeshPhysicalMaterial&&p(m,c,_)):c.isMeshMatcapMaterial?(s(m,c),x(m,c)):c.isMeshDepthMaterial?s(m,c):c.isMeshDistanceMaterial?(s(m,c),v(m,c)):c.isMeshNormalMaterial?s(m,c):c.isLineBasicMaterial?(r(m,c),c.isLineDashedMaterial&&o(m,c)):c.isPointsMaterial?l(m,c,g,y):c.isSpriteMaterial?u(m,c):c.isShadowMaterial?(m.color.value.copy(c.color),m.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(m,c){m.opacity.value=c.opacity,c.color&&m.diffuse.value.copy(c.color),c.emissive&&m.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(m.map.value=c.map,a(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.bumpMap&&(m.bumpMap.value=c.bumpMap,a(c.bumpMap,m.bumpMapTransform),m.bumpScale.value=c.bumpScale,c.side===La&&(m.bumpScale.value*=-1)),c.normalMap&&(m.normalMap.value=c.normalMap,a(c.normalMap,m.normalMapTransform),m.normalScale.value.copy(c.normalScale),c.side===La&&m.normalScale.value.negate()),c.displacementMap&&(m.displacementMap.value=c.displacementMap,a(c.displacementMap,m.displacementMapTransform),m.displacementScale.value=c.displacementScale,m.displacementBias.value=c.displacementBias),c.emissiveMap&&(m.emissiveMap.value=c.emissiveMap,a(c.emissiveMap,m.emissiveMapTransform)),c.specularMap&&(m.specularMap.value=c.specularMap,a(c.specularMap,m.specularMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest);let g=e.get(c),y=g.envMap,_=g.envMapRotation;y&&(m.envMap.value=y,br.copy(_),br.x*=-1,br.y*=-1,br.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),m.envMapRotation.value.setFromMatrix4(LD.makeRotationFromEuler(br)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=c.reflectivity,m.ior.value=c.ior,m.refractionRatio.value=c.refractionRatio),c.lightMap&&(m.lightMap.value=c.lightMap,m.lightMapIntensity.value=c.lightMapIntensity,a(c.lightMap,m.lightMapTransform)),c.aoMap&&(m.aoMap.value=c.aoMap,m.aoMapIntensity.value=c.aoMapIntensity,a(c.aoMap,m.aoMapTransform))}function r(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,c.map&&(m.map.value=c.map,a(c.map,m.mapTransform))}function o(m,c){m.dashSize.value=c.dashSize,m.totalSize.value=c.dashSize+c.gapSize,m.scale.value=c.scale}function l(m,c,g,y){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.size.value=c.size*g,m.scale.value=y*.5,c.map&&(m.map.value=c.map,a(c.map,m.uvTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function u(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.rotation.value=c.rotation,c.map&&(m.map.value=c.map,a(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function f(m,c){m.specular.value.copy(c.specular),m.shininess.value=Math.max(c.shininess,1e-4)}function h(m,c){c.gradientMap&&(m.gradientMap.value=c.gradientMap)}function d(m,c){m.metalness.value=c.metalness,c.metalnessMap&&(m.metalnessMap.value=c.metalnessMap,a(c.metalnessMap,m.metalnessMapTransform)),m.roughness.value=c.roughness,c.roughnessMap&&(m.roughnessMap.value=c.roughnessMap,a(c.roughnessMap,m.roughnessMapTransform)),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)}function p(m,c,g){m.ior.value=c.ior,c.sheen>0&&(m.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),m.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(m.sheenColorMap.value=c.sheenColorMap,a(c.sheenColorMap,m.sheenColorMapTransform)),c.sheenRoughnessMap&&(m.sheenRoughnessMap.value=c.sheenRoughnessMap,a(c.sheenRoughnessMap,m.sheenRoughnessMapTransform))),c.clearcoat>0&&(m.clearcoat.value=c.clearcoat,m.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(m.clearcoatMap.value=c.clearcoatMap,a(c.clearcoatMap,m.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,a(c.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(m.clearcoatNormalMap.value=c.clearcoatNormalMap,a(c.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===La&&m.clearcoatNormalScale.value.negate())),c.dispersion>0&&(m.dispersion.value=c.dispersion),c.iridescence>0&&(m.iridescence.value=c.iridescence,m.iridescenceIOR.value=c.iridescenceIOR,m.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(m.iridescenceMap.value=c.iridescenceMap,a(c.iridescenceMap,m.iridescenceMapTransform)),c.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=c.iridescenceThicknessMap,a(c.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),c.transmission>0&&(m.transmission.value=c.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),c.transmissionMap&&(m.transmissionMap.value=c.transmissionMap,a(c.transmissionMap,m.transmissionMapTransform)),m.thickness.value=c.thickness,c.thicknessMap&&(m.thicknessMap.value=c.thicknessMap,a(c.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=c.attenuationDistance,m.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(m.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(m.anisotropyMap.value=c.anisotropyMap,a(c.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=c.specularIntensity,m.specularColor.value.copy(c.specularColor),c.specularColorMap&&(m.specularColorMap.value=c.specularColorMap,a(c.specularColorMap,m.specularColorMapTransform)),c.specularIntensityMap&&(m.specularIntensityMap.value=c.specularIntensityMap,a(c.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,c){c.matcap&&(m.matcap.value=c.matcap)}function v(m,c){let g=e.get(c).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ED(t,e,a,n){let i={},s={},r=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,y){let _=y.program;n.uniformBlockBinding(g,_)}function u(g,y){let _=i[g.id];_===void 0&&(x(g),_=f(g),i[g.id]=_,g.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(g,T);let L=e.render.frame;s[g.id]!==L&&(d(g),s[g.id]=L)}function f(g){let y=h();g.__bindingPointIndex=y;let _=t.createBuffer(),T=g.__size,L=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,T,L),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,_),_}function h(){for(let g=0;g<o;g++)if(r.indexOf(g)===-1)return r.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(g){let y=i[g.id],_=g.uniforms,T=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let L=0,E=_.length;L<E;L++){let I=Array.isArray(_[L])?_[L]:[_[L]];for(let C=0,M=I.length;C<M;C++){let R=I[C];if(p(R,L,C,T)===!0){let P=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],V=0;for(let X=0;X<z.length;X++){let q=z[X],Q=v(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,t.bufferSubData(t.UNIFORM_BUFFER,P+V,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,P,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(g,y,_,T){let L=g.value,E=y+"_"+_;if(T[E]===void 0)return typeof L=="number"||typeof L=="boolean"?T[E]=L:T[E]=L.clone(),!0;{let I=T[E];if(typeof L=="number"||typeof L=="boolean"){if(I!==L)return T[E]=L,!0}else if(I.equals(L)===!1)return I.copy(L),!0}return!1}function x(g){let y=g.uniforms,_=0,T=16;for(let E=0,I=y.length;E<I;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,R=C.length;M<R;M++){let P=C[M],z=Array.isArray(P.value)?P.value:[P.value];for(let V=0,X=z.length;V<X;V++){let q=z[V],Q=v(q),G=_%T,se=G%Q.boundary,ce=G+se;_+=se,ce!==0&&T-ce<Q.storage&&(_+=T-ce),P.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=Q.storage}}}let L=_%T;return L>0&&(_+=T-L),g.__size=_,g.__cache={},this}function v(g){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=48,y.storage=48):g.isMatrix4?(y.boundary=64,y.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),y}function m(g){let y=g.target;y.removeEventListener("dispose",m);let _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),t.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function c(){for(let g in i)t.deleteBuffer(i[g]);r=[],i={},s={}}return{bind:l,update:u,dispose:c}}var Jh=class{constructor(e={}){let{canvas:a=hC(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=new Uint32Array(4),v=new Int32Array(4),m=null,c=null,g=[],y=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=ja;let L=0,E=0,I=null,C=-1,M=null,R=new Dt,P=new Dt,z=null,V=new Ze(0),X=0,q=a.width,Q=a.height,G=1,se=null,ce=null,ve=new Dt(0,0,q,Q),He=new Dt(0,0,q,Q),ft=!1,rt=new jo,nt=!1,K=!1,$=new Nt,pe=new O,Ue=new Dt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function ca(){return I===null?G:1}let w=n;function Tt(b,U){return a.getContext(b,U)}try{let b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"180"}`),a.addEventListener("webglcontextlost",re,!1),a.addEventListener("webglcontextrestored",he,!1),a.addEventListener("webglcontextcreationerror",ee,!1),w===null){let U="webgl2";if(w=Tt(U,b),w===null)throw Tt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Be,Re,xe,Lt,_e,Ve,Jt,Bt,A,S,B,Z,j,W,be,ie,ye,Se,ae,fe,we,Me,le,ke;function D(){Be=new WR(w),Be.init(),Me=new bD(w,Be),Re=new zR(w,Be,e,Me),xe=new SD(w,Be),Re.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),Lt=new KR(w),_e=new lD,Ve=new MD(w,Be,xe,_e,Re,Me,Lt),Jt=new HR(_),Bt=new XR(_),A=new tw(w),le=new BR(w,A),S=new YR(w,A,Lt,le),B=new QR(w,S,A,Lt),ae=new JR(w,Re,Ve),ie=new kR(_e),Z=new oD(_,Jt,Bt,Be,Re,le,ie),j=new AD(_,_e),W=new cD,be=new gD(Be),Se=new NR(_,Jt,Bt,xe,B,p,l),ye=new yD(_,B,Re),ke=new ED(w,Lt,Re,xe),fe=new FR(w,Be,Lt),we=new ZR(w,Be,Lt),Lt.programs=Z.programs,_.capabilities=Re,_.extensions=Be,_.properties=_e,_.renderLists=W,_.shadowMap=ye,_.state=xe,_.info=Lt}D();let ne=new M0(_,w);this.xr=ne,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let b=Be.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Be.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(q,Q,!1))},this.getSize=function(b){return b.set(q,Q)},this.setSize=function(b,U,k=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,Q=U,a.width=Math.floor(b*G),a.height=Math.floor(U*G),k===!0&&(a.style.width=b+"px",a.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(q*G,Q*G).floor()},this.setDrawingBufferSize=function(b,U,k){q=b,Q=U,G=k,a.width=Math.floor(b*k),a.height=Math.floor(U*k),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(ve)},this.setViewport=function(b,U,k,H){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,U,k,H),xe.viewport(R.copy(ve).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(He)},this.setScissor=function(b,U,k,H){b.isVector4?He.set(b.x,b.y,b.z,b.w):He.set(b,U,k,H),xe.scissor(P.copy(He).multiplyScalar(G).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(b){xe.setScissorTest(ft=b)},this.setOpaqueSort=function(b){se=b},this.setTransparentSort=function(b){ce=b},this.getClearColor=function(b){return b.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,k=!0){let H=0;if(b){let N=!1;if(I!==null){let te=I.texture.format;N=te===xh||te===gh||te===mh}if(N){let te=I.texture.type,ue=te===On||te===Is||te===el||te===al||te===hh||te===ph,me=Se.getClearColor(),de=Se.getClearAlpha(),Ee=me.r,De=me.g,Le=me.b;ue?(x[0]=Ee,x[1]=De,x[2]=Le,x[3]=de,w.clearBufferuiv(w.COLOR,0,x)):(v[0]=Ee,v[1]=De,v[2]=Le,v[3]=de,w.clearBufferiv(w.COLOR,0,v))}else H|=w.COLOR_BUFFER_BIT}U&&(H|=w.DEPTH_BUFFER_BIT),k&&(H|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",re,!1),a.removeEventListener("webglcontextrestored",he,!1),a.removeEventListener("webglcontextcreationerror",ee,!1),Se.dispose(),W.dispose(),be.dispose(),_e.dispose(),Jt.dispose(),Bt.dispose(),B.dispose(),le.dispose(),ke.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Nn),ne.removeEventListener("sessionend",A0),Rs.stop()};function re(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=Lt.autoReset,U=ye.enabled,k=ye.autoUpdate,H=ye.needsUpdate,N=ye.type;D(),Lt.autoReset=b,ye.enabled=U,ye.autoUpdate=k,ye.needsUpdate=H,ye.type=N}function ee(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function J(b){let U=b.target;U.removeEventListener("dispose",J),ge(U)}function ge(b){Ne(b),_e.remove(b)}function Ne(b){let U=_e.get(b).programs;U!==void 0&&(U.forEach(function(k){Z.releaseProgram(k)}),b.isShaderMaterial&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,k,H,N,te){U===null&&(U=Ce);let ue=N.isMesh&&N.matrixWorld.determinant()<0,me=QC(b,U,k,H,N);xe.setMaterial(H,ue);let de=k.index,Ee=1;if(H.wireframe===!0){if(de=S.getWireframeAttribute(k),de===void 0)return;Ee=2}let De=k.drawRange,Le=k.attributes.position,Ke=De.start*Ee,dt=(De.start+De.count)*Ee;te!==null&&(Ke=Math.max(Ke,te.start*Ee),dt=Math.min(dt,(te.start+te.count)*Ee)),de!==null?(Ke=Math.max(Ke,0),dt=Math.min(dt,de.count)):Le!=null&&(Ke=Math.max(Ke,0),dt=Math.min(dt,Le.count));let Pt=dt-Ke;if(Pt<0||Pt===1/0)return;le.setup(N,H,me,k,de);let bt,mt=fe;if(de!==null&&(bt=A.get(de),mt=we,mt.setIndex(bt)),N.isMesh)H.wireframe===!0?(xe.setLineWidth(H.wireframeLinewidth*ca()),mt.setMode(w.LINES)):mt.setMode(w.TRIANGLES);else if(N.isLine){let Ae=H.linewidth;Ae===void 0&&(Ae=1),xe.setLineWidth(Ae*ca()),N.isLineSegments?mt.setMode(w.LINES):N.isLineLoop?mt.setMode(w.LINE_LOOP):mt.setMode(w.LINE_STRIP)}else N.isPoints?mt.setMode(w.POINTS):N.isSprite&&mt.setMode(w.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Ko("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))mt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ae=N._multiDrawStarts,wt=N._multiDrawCounts,$e=N._multiDrawCount,Ba=de?A.get(de).bytesPerElement:1,Ar=_e.get(H).currentProgram.getUniforms();for(let Fa=0;Fa<$e;Fa++)Ar.setValue(w,"_gl_DrawID",Fa),mt.render(Ae[Fa]/Ba,wt[Fa])}else if(N.isInstancedMesh)mt.renderInstances(Ke,Pt,N.count);else if(k.isInstancedBufferGeometry){let Ae=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,wt=Math.min(k.instanceCount,Ae);mt.renderInstances(Ke,Pt,wt)}else mt.render(Ke,Pt)};function _t(b,U,k){b.transparent===!0&&b.side===yn&&b.forceSinglePass===!1?(b.side=La,b.needsUpdate=!0,yc(b,U,k),b.side=Ii,b.needsUpdate=!0,yc(b,U,k),b.side=yn):yc(b,U,k)}this.compile=function(b,U,k=null){k===null&&(k=b),c=be.get(k),c.init(U),y.push(c),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(c.pushLight(N),N.castShadow&&c.pushShadow(N))}),b!==k&&b.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(c.pushLight(N),N.castShadow&&c.pushShadow(N))}),c.setupLights();let H=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let te=N.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let me=te[ue];_t(me,k,N),H.add(me)}else _t(te,k,N),H.add(te)}),c=y.pop(),H},this.compileAsync=function(b,U,k=null){let H=this.compile(b,U,k);return new Promise(N=>{function te(){if(H.forEach(function(ue){_e.get(ue).currentProgram.isReady()&&H.delete(ue)}),H.size===0){N(b);return}setTimeout(te,10)}Be.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let it=null;function ri(b){it&&it(b)}function Nn(){Rs.stop()}function A0(){Rs.start()}let Rs=new HC;Rs.setAnimationLoop(ri),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(b){it=b,ne.setAnimationLoop(b),b===null?Rs.stop():Rs.start()},ne.addEventListener("sessionstart",Nn),ne.addEventListener("sessionend",A0),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,U,I),c=be.get(b,y.length),c.init(U),y.push(c),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),rt.setFromProjectionMatrix($,Rn,U.reversedDepth),K=this.localClippingEnabled,nt=ie.init(this.clippingPlanes,K),m=W.get(b,g.length),m.init(),g.push(m),ne.enabled===!0&&ne.isPresenting===!0){let te=_.xr.getDepthSensingMesh();te!==null&&ap(te,U,-1/0,_.sortObjects)}ap(b,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(se,ce),Qe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Qe&&Se.addToRenderList(m,b),this.info.render.frame++,nt===!0&&ie.beginShadows();let k=c.state.shadowsArray;ye.render(k,b,U),nt===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,N=m.transmissive;if(c.setupLights(),U.isArrayCamera){let te=U.cameras;if(N.length>0)for(let ue=0,me=te.length;ue<me;ue++){let de=te[ue];w0(H,N,b,de)}Qe&&Se.render(b);for(let ue=0,me=te.length;ue<me;ue++){let de=te[ue];E0(m,b,de,de.viewport)}}else N.length>0&&w0(H,N,b,U),Qe&&Se.render(b),E0(m,b,U);I!==null&&E===0&&(Ve.updateMultisampleRenderTarget(I),Ve.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(_,b,U),le.resetDefaultState(),C=-1,M=null,y.pop(),y.length>0?(c=y[y.length-1],nt===!0&&ie.setGlobalState(_.clippingPlanes,c.state.camera)):c=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function ap(b,U,k,H){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)c.pushLight(b),b.castShadow&&c.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||rt.intersectsSprite(b)){H&&Ue.setFromMatrixPosition(b.matrixWorld).applyMatrix4($);let ue=B.update(b),me=b.material;me.visible&&m.push(b,ue,me,k,Ue.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||rt.intersectsObject(b))){let ue=B.update(b),me=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ue.copy(b.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ue.copy(ue.boundingSphere.center)),Ue.applyMatrix4(b.matrixWorld).applyMatrix4($)),Array.isArray(me)){let de=ue.groups;for(let Ee=0,De=de.length;Ee<De;Ee++){let Le=de[Ee],Ke=me[Le.materialIndex];Ke&&Ke.visible&&m.push(b,ue,Ke,k,Ue.z,Le)}}else me.visible&&m.push(b,ue,me,k,Ue.z,null)}}let te=b.children;for(let ue=0,me=te.length;ue<me;ue++)ap(te[ue],U,k,H)}function E0(b,U,k,H){let N=b.opaque,te=b.transmissive,ue=b.transparent;c.setupLightsView(k),nt===!0&&ie.setGlobalState(_.clippingPlanes,k),H&&xe.viewport(R.copy(H)),N.length>0&&_c(N,U,k),te.length>0&&_c(te,U,k),ue.length>0&&_c(ue,U,k),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function w0(b,U,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[H.id]===void 0&&(c.state.transmissionRenderTarget[H.id]=new ei(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?tl:On,minFilter:ws,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let te=c.state.transmissionRenderTarget[H.id],ue=H.viewport||R;te.setSize(ue.z*_.transmissionResolutionScale,ue.w*_.transmissionResolutionScale);let me=_.getRenderTarget(),de=_.getActiveCubeFace(),Ee=_.getActiveMipmapLevel();_.setRenderTarget(te),_.getClearColor(V),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Qe&&Se.render(k);let De=_.toneMapping;_.toneMapping=Di;let Le=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),c.setupLightsView(H),nt===!0&&ie.setGlobalState(_.clippingPlanes,H),_c(b,k,H),Ve.updateMultisampleRenderTarget(te),Ve.updateRenderTargetMipmap(te),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let dt=0,Pt=U.length;dt<Pt;dt++){let bt=U[dt],mt=bt.object,Ae=bt.geometry,wt=bt.material,$e=bt.group;if(wt.side===yn&&mt.layers.test(H.layers)){let Ba=wt.side;wt.side=La,wt.needsUpdate=!0,I0(mt,k,H,Ae,wt,$e),wt.side=Ba,wt.needsUpdate=!0,Ke=!0}}Ke===!0&&(Ve.updateMultisampleRenderTarget(te),Ve.updateRenderTargetMipmap(te))}_.setRenderTarget(me,de,Ee),_.setClearColor(V,X),Le!==void 0&&(H.viewport=Le),_.toneMapping=De}function _c(b,U,k){let H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,te=b.length;N<te;N++){let ue=b[N],me=ue.object,de=ue.geometry,Ee=ue.group,De=ue.material;De.allowOverride===!0&&H!==null&&(De=H),me.layers.test(k.layers)&&I0(me,U,k,de,De,Ee)}}function I0(b,U,k,H,N,te){b.onBeforeRender(_,U,k,H,N,te),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(_,U,k,H,b,te),N.transparent===!0&&N.side===yn&&N.forceSinglePass===!1?(N.side=La,N.needsUpdate=!0,_.renderBufferDirect(k,U,H,N,b,te),N.side=Ii,N.needsUpdate=!0,_.renderBufferDirect(k,U,H,N,b,te),N.side=yn):_.renderBufferDirect(k,U,H,N,b,te),b.onAfterRender(_,U,k,H,N,te)}function yc(b,U,k){U.isScene!==!0&&(U=Ce);let H=_e.get(b),N=c.state.lights,te=c.state.shadowsArray,ue=N.state.version,me=Z.getParameters(b,N.state,te,U,k),de=Z.getProgramCacheKey(me),Ee=H.programs;H.environment=b.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(b.isMeshStandardMaterial?Bt:Jt).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ee===void 0&&(b.addEventListener("dispose",J),Ee=new Map,H.programs=Ee);let De=Ee.get(de);if(De!==void 0){if(H.currentProgram===De&&H.lightsStateVersion===ue)return D0(b,me),De}else me.uniforms=Z.getUniforms(b),b.onBeforeCompile(me,_),De=Z.acquireProgram(me,de),Ee.set(de,De),H.uniforms=me.uniforms;let Le=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=ie.uniform),D0(b,me),H.needsLights=$C(b),H.lightsStateVersion=ue,H.needsLights&&(Le.ambientLightColor.value=N.state.ambient,Le.lightProbe.value=N.state.probe,Le.directionalLights.value=N.state.directional,Le.directionalLightShadows.value=N.state.directionalShadow,Le.spotLights.value=N.state.spot,Le.spotLightShadows.value=N.state.spotShadow,Le.rectAreaLights.value=N.state.rectArea,Le.ltc_1.value=N.state.rectAreaLTC1,Le.ltc_2.value=N.state.rectAreaLTC2,Le.pointLights.value=N.state.point,Le.pointLightShadows.value=N.state.pointShadow,Le.hemisphereLights.value=N.state.hemi,Le.directionalShadowMap.value=N.state.directionalShadowMap,Le.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Le.spotShadowMap.value=N.state.spotShadowMap,Le.spotLightMatrix.value=N.state.spotLightMatrix,Le.spotLightMap.value=N.state.spotLightMap,Le.pointShadowMap.value=N.state.pointShadowMap,Le.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=De,H.uniformsList=null,De}function R0(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=ol.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function D0(b,U){let k=_e.get(b);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function QC(b,U,k,H,N){U.isScene!==!0&&(U=Ce),Ve.resetTextureUnits();let te=U.fog,ue=H.isMeshStandardMaterial?U.environment:null,me=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:dr,de=(H.isMeshStandardMaterial?Bt:Jt).get(H.envMap||ue),Ee=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,De=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!k.morphAttributes.position,Ke=!!k.morphAttributes.normal,dt=!!k.morphAttributes.color,Pt=Di;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Pt=_.toneMapping);let bt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,mt=bt!==void 0?bt.length:0,Ae=_e.get(H),wt=c.state.lights;if(nt===!0&&(K===!0||b!==M)){let _a=b===M&&H.id===C;ie.setState(H,b,_a)}let $e=!1;H.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==wt.state.version||Ae.outputColorSpace!==me||N.isBatchedMesh&&Ae.batching===!1||!N.isBatchedMesh&&Ae.batching===!0||N.isBatchedMesh&&Ae.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ae.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ae.instancing===!1||!N.isInstancedMesh&&Ae.instancing===!0||N.isSkinnedMesh&&Ae.skinning===!1||!N.isSkinnedMesh&&Ae.skinning===!0||N.isInstancedMesh&&Ae.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ae.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ae.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ae.instancingMorph===!1&&N.morphTexture!==null||Ae.envMap!==de||H.fog===!0&&Ae.fog!==te||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==Ee||Ae.vertexTangents!==De||Ae.morphTargets!==Le||Ae.morphNormals!==Ke||Ae.morphColors!==dt||Ae.toneMapping!==Pt||Ae.morphTargetsCount!==mt)&&($e=!0):($e=!0,Ae.__version=H.version);let Ba=Ae.currentProgram;$e===!0&&(Ba=yc(H,U,N));let Ar=!1,Fa=!1,ul=!1,It=Ba.getUniforms(),an=Ae.uniforms;if(xe.useProgram(Ba.program)&&(Ar=!0,Fa=!0,ul=!0),H.id!==C&&(C=H.id,Fa=!0),Ar||M!==b){xe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),It.setValue(w,"projectionMatrix",b.projectionMatrix),It.setValue(w,"viewMatrix",b.matrixWorldInverse);let Aa=It.map.cameraPosition;Aa!==void 0&&Aa.setValue(w,pe.setFromMatrixPosition(b.matrixWorld)),Re.logarithmicDepthBuffer&&It.setValue(w,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&It.setValue(w,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Fa=!0,ul=!0)}if(N.isSkinnedMesh){It.setOptional(w,N,"bindMatrix"),It.setOptional(w,N,"bindMatrixInverse");let _a=N.skeleton;_a&&(_a.boneTexture===null&&_a.computeBoneTexture(),It.setValue(w,"boneTexture",_a.boneTexture,Ve))}N.isBatchedMesh&&(It.setOptional(w,N,"batchingTexture"),It.setValue(w,"batchingTexture",N._matricesTexture,Ve),It.setOptional(w,N,"batchingIdTexture"),It.setValue(w,"batchingIdTexture",N._indirectTexture,Ve),It.setOptional(w,N,"batchingColorTexture"),N._colorsTexture!==null&&It.setValue(w,"batchingColorTexture",N._colorsTexture,Ve));let nn=k.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&ae.update(N,k,Ba),(Fa||Ae.receiveShadow!==N.receiveShadow)&&(Ae.receiveShadow=N.receiveShadow,It.setValue(w,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(an.envMap.value=de,an.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(an.envMapIntensity.value=U.environmentIntensity),Fa&&(It.setValue(w,"toneMappingExposure",_.toneMappingExposure),Ae.needsLights&&jC(an,ul),te&&H.fog===!0&&j.refreshFogUniforms(an,te),j.refreshMaterialUniforms(an,H,G,Q,c.state.transmissionRenderTarget[b.id]),ol.upload(w,R0(Ae),an,Ve)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ol.upload(w,R0(Ae),an,Ve),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&It.setValue(w,"center",N.center),It.setValue(w,"modelViewMatrix",N.modelViewMatrix),It.setValue(w,"normalMatrix",N.normalMatrix),It.setValue(w,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let _a=H.uniformsGroups;for(let Aa=0,np=_a.length;Aa<np;Aa++){let Ds=_a[Aa];ke.update(Ds,Ba),ke.bind(Ds,Ba)}}return Ba}function jC(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function $C(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,U,k){let H=_e.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),_e.get(b.texture).__webglTexture=U,_e.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:k,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let k=_e.get(b);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0};let e1=w.createFramebuffer();this.setRenderTarget=function(b,U=0,k=0){I=b,L=U,E=k;let H=!0,N=null,te=!1,ue=!1;if(b){let de=_e.get(b);if(de.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(w.FRAMEBUFFER,null),H=!1;else if(de.__webglFramebuffer===void 0)Ve.setupRenderTarget(b);else if(de.__hasExternalTextures)Ve.rebindTextures(b,_e.get(b.texture).__webglTexture,_e.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Le=b.depthTexture;if(de.__boundDepthTexture!==Le){if(Le!==null&&_e.has(Le)&&(b.width!==Le.image.width||b.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(b)}}let Ee=b.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ue=!0);let De=_e.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(De[U])?N=De[U][k]:N=De[U],te=!0):b.samples>0&&Ve.useMultisampledRTT(b)===!1?N=_e.get(b).__webglMultisampledFramebuffer:Array.isArray(De)?N=De[k]:N=De,R.copy(b.viewport),P.copy(b.scissor),z=b.scissorTest}else R.copy(ve).multiplyScalar(G).floor(),P.copy(He).multiplyScalar(G).floor(),z=ft;if(k!==0&&(N=e1),xe.bindFramebuffer(w.FRAMEBUFFER,N)&&H&&xe.drawBuffers(b,N),xe.viewport(R),xe.scissor(P),xe.setScissorTest(z),te){let de=_e.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,k)}else if(ue){let de=U;for(let Ee=0;Ee<b.textures.length;Ee++){let De=_e.get(b.textures[Ee]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ee,De.__webglTexture,k,de)}}else if(b!==null&&k!==0){let de=_e.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,de.__webglTexture,k)}C=-1},this.readRenderTargetPixels=function(b,U,k,H,N,te,ue,me=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(de=de[ue]),de){xe.bindFramebuffer(w.FRAMEBUFFER,de);try{let Ee=b.textures[me],De=Ee.format,Le=Ee.type;if(!Re.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-H&&k>=0&&k<=b.height-N&&(b.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+me),w.readPixels(U,k,H,N,Me.convert(De),Me.convert(Le),te))}finally{let Ee=I!==null?_e.get(I).__webglFramebuffer:null;xe.bindFramebuffer(w.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(b,U,k,H,N,te,ue,me=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(de=de[ue]),de)if(U>=0&&U<=b.width-H&&k>=0&&k<=b.height-N){xe.bindFramebuffer(w.FRAMEBUFFER,de);let Ee=b.textures[me],De=Ee.format,Le=Ee.type;if(!Re.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Ke),w.bufferData(w.PIXEL_PACK_BUFFER,te.byteLength,w.STREAM_READ),b.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+me),w.readPixels(U,k,H,N,Me.convert(De),Me.convert(Le),0);let dt=I!==null?_e.get(I).__webglFramebuffer:null;xe.bindFramebuffer(w.FRAMEBUFFER,dt);let Pt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await pC(w,Pt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Ke),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,te),w.deleteBuffer(Ke),w.deleteSync(Pt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,k=0){let H=Math.pow(2,-k),N=Math.floor(b.image.width*H),te=Math.floor(b.image.height*H),ue=U!==null?U.x:0,me=U!==null?U.y:0;Ve.setTexture2D(b,0),w.copyTexSubImage2D(w.TEXTURE_2D,k,0,0,ue,me,N,te),xe.unbindTexture()};let t1=w.createFramebuffer(),a1=w.createFramebuffer();this.copyTextureToTexture=function(b,U,k=null,H=null,N=0,te=null){te===null&&(N!==0?(Ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=N,N=0):te=0);let ue,me,de,Ee,De,Le,Ke,dt,Pt,bt=b.isCompressedTexture?b.mipmaps[te]:b.image;if(k!==null)ue=k.max.x-k.min.x,me=k.max.y-k.min.y,de=k.isBox3?k.max.z-k.min.z:1,Ee=k.min.x,De=k.min.y,Le=k.isBox3?k.min.z:0;else{let nn=Math.pow(2,-N);ue=Math.floor(bt.width*nn),me=Math.floor(bt.height*nn),b.isDataArrayTexture?de=bt.depth:b.isData3DTexture?de=Math.floor(bt.depth*nn):de=1,Ee=0,De=0,Le=0}H!==null?(Ke=H.x,dt=H.y,Pt=H.z):(Ke=0,dt=0,Pt=0);let mt=Me.convert(U.format),Ae=Me.convert(U.type),wt;U.isData3DTexture?(Ve.setTexture3D(U,0),wt=w.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ve.setTexture2DArray(U,0),wt=w.TEXTURE_2D_ARRAY):(Ve.setTexture2D(U,0),wt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,U.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,U.unpackAlignment);let $e=w.getParameter(w.UNPACK_ROW_LENGTH),Ba=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ar=w.getParameter(w.UNPACK_SKIP_PIXELS),Fa=w.getParameter(w.UNPACK_SKIP_ROWS),ul=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,bt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,bt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ee),w.pixelStorei(w.UNPACK_SKIP_ROWS,De),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Le);let It=b.isDataArrayTexture||b.isData3DTexture,an=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let nn=_e.get(b),_a=_e.get(U),Aa=_e.get(nn.__renderTarget),np=_e.get(_a.__renderTarget);xe.bindFramebuffer(w.READ_FRAMEBUFFER,Aa.__webglFramebuffer),xe.bindFramebuffer(w.DRAW_FRAMEBUFFER,np.__webglFramebuffer);for(let Ds=0;Ds<de;Ds++)It&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_e.get(b).__webglTexture,N,Le+Ds),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_e.get(U).__webglTexture,te,Pt+Ds)),w.blitFramebuffer(Ee,De,ue,me,Ke,dt,ue,me,w.DEPTH_BUFFER_BIT,w.NEAREST);xe.bindFramebuffer(w.READ_FRAMEBUFFER,null),xe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(N!==0||b.isRenderTargetTexture||_e.has(b)){let nn=_e.get(b),_a=_e.get(U);xe.bindFramebuffer(w.READ_FRAMEBUFFER,t1),xe.bindFramebuffer(w.DRAW_FRAMEBUFFER,a1);for(let Aa=0;Aa<de;Aa++)It?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,nn.__webglTexture,N,Le+Aa):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,nn.__webglTexture,N),an?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_a.__webglTexture,te,Pt+Aa):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,_a.__webglTexture,te),N!==0?w.blitFramebuffer(Ee,De,ue,me,Ke,dt,ue,me,w.COLOR_BUFFER_BIT,w.NEAREST):an?w.copyTexSubImage3D(wt,te,Ke,dt,Pt+Aa,Ee,De,ue,me):w.copyTexSubImage2D(wt,te,Ke,dt,Ee,De,ue,me);xe.bindFramebuffer(w.READ_FRAMEBUFFER,null),xe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else an?b.isDataTexture||b.isData3DTexture?w.texSubImage3D(wt,te,Ke,dt,Pt,ue,me,de,mt,Ae,bt.data):U.isCompressedArrayTexture?w.compressedTexSubImage3D(wt,te,Ke,dt,Pt,ue,me,de,mt,bt.data):w.texSubImage3D(wt,te,Ke,dt,Pt,ue,me,de,mt,Ae,bt):b.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,te,Ke,dt,ue,me,mt,Ae,bt.data):b.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,te,Ke,dt,bt.width,bt.height,mt,bt.data):w.texSubImage2D(w.TEXTURE_2D,te,Ke,dt,ue,me,mt,Ae,bt);w.pixelStorei(w.UNPACK_ROW_LENGTH,$e),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ba),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ar),w.pixelStorei(w.UNPACK_SKIP_ROWS,Fa),w.pixelStorei(w.UNPACK_SKIP_IMAGES,ul),te===0&&U.generateMipmaps&&w.generateMipmap(wt),xe.unbindTexture()},this.initRenderTarget=function(b){_e.get(b).__webglFramebuffer===void 0&&Ve.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ve.setTextureCube(b,0):b.isData3DTexture?Ve.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ve.setTexture2DArray(b,0):Ve.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){L=0,E=0,I=null,xe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),a.unpackColorSpace=je._getUnpackColorSpace()}};var xc=new O;function Sn(t,e,a,n,i,s){let r=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;xc.copy(e),xc[n]=0,xc.normalize();let u=.5*r/(r+o),f=1-xc.angleTo(t)/l;return Math.sign(xc[a])===1?f*u:o/(r+o)+u+u*(1-f)}var jh=class t extends ai{constructor(e=1,a=1,n=1,i=2,s=.1){let r=i*2+1;if(s=Math.min(e/2,a/2,n/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:e,height:a,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,u=new O,f=new O(e,a,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,x=h.length/6,v=new O,m=.5/r;for(let c=0,g=0;c<h.length;c+=3,g+=2)switch(l.fromArray(h,c),u.copy(l),u.x-=Math.sign(u.x)*m,u.y-=Math.sign(u.y)*m,u.z-=Math.sign(u.z)*m,u.normalize(),h[c+0]=f.x*Math.sign(l.x)+u.x*s,h[c+1]=f.y*Math.sign(l.y)+u.y*s,h[c+2]=f.z*Math.sign(l.z)+u.z*s,d[c+0]=u.x,d[c+1]=u.y,d[c+2]=u.z,Math.floor(c/x)){case 0:v.set(1,0,0),p[g+0]=Sn(v,u,"z","y",s,n),p[g+1]=1-Sn(v,u,"y","z",s,a);break;case 1:v.set(-1,0,0),p[g+0]=1-Sn(v,u,"z","y",s,n),p[g+1]=1-Sn(v,u,"y","z",s,a);break;case 2:v.set(0,1,0),p[g+0]=1-Sn(v,u,"x","z",s,e),p[g+1]=Sn(v,u,"z","x",s,n);break;case 3:v.set(0,-1,0),p[g+0]=1-Sn(v,u,"x","z",s,e),p[g+1]=1-Sn(v,u,"z","x",s,n);break;case 4:v.set(0,0,1),p[g+0]=1-Sn(v,u,"x","y",s,e),p[g+1]=1-Sn(v,u,"y","x",s,a);break;case 5:v.set(0,0,-1),p[g+0]=Sn(v,u,"x","y",s,e),p[g+1]=1-Sn(v,u,"y","x",s,a);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}};var WC={type:"change"},T0={type:"start"},ZC={type:"end"},$h=new pr,YC=new gn,ID=Math.cos(70*mc.DEG2RAD),Kt=new O,Na=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},C0=1e-6,ep=class extends lc{constructor(e,a=null){super(e,a),this.state=pt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:As.ROTATE,MIDDLE:As.DOLLY,RIGHT:As.PAN},this.touches={ONE:Es.ROTATE,TWO:Es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new _n,this._lastTargetPosition=new O,this._quat=new _n().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $o,this._sphericalDelta=new $o,this._scale=1,this._panOffset=new O,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new O,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=DD.bind(this),this._onPointerDown=RD.bind(this),this._onPointerUp=PD.bind(this),this._onContextMenu=kD.bind(this),this._onMouseWheel=ND.bind(this),this._onKeyDown=BD.bind(this),this._onTouchStart=FD.bind(this),this._onTouchMove=zD.bind(this),this._onMouseDown=UD.bind(this),this._onMouseMove=OD.bind(this),this._interceptControlDown=HD.bind(this),this._interceptControlUp=VD.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(WC),this.update(),this.state=pt.NONE}update(e=null){let a=this.object.position;Kt.copy(a).sub(this.target),Kt.applyQuaternion(this._quat),this._spherical.setFromVector3(Kt),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Na:n>Math.PI&&(n-=Na),i<-Math.PI?i+=Na:i>Math.PI&&(i-=Na),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Kt.setFromSpherical(this._spherical),Kt.applyQuaternion(this._quatInverse),a.copy(this.target).add(Kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Kt.length();r=this._clampDistance(o*this._scale);let l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let u=new O(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(o),this.object.updateMatrixWorld(),r=Kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):($h.origin.copy(this.object.position),$h.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($h.direction))<ID?this.object.lookAt(this.target):(YC.setFromNormalAndCoplanarPoint(this.object.up,this.target),$h.intersectPlane(YC,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>C0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>C0||this._lastTargetPosition.distanceToSquared(this.target)>C0?(this.dispatchEvent(WC),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Na/60*this.autoRotateSpeed*e:Na/60/60*this.autoRotateSpeed}_getZoomScale(e){let a=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*a)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,a){Kt.setFromMatrixColumn(a,0),Kt.multiplyScalar(-e),this._panOffset.add(Kt)}_panUp(e,a){this.screenSpacePanning===!0?Kt.setFromMatrixColumn(a,1):(Kt.setFromMatrixColumn(a,0),Kt.crossVectors(this.object.up,Kt)),Kt.multiplyScalar(e),this._panOffset.add(Kt)}_pan(e,a){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Kt.copy(i).sub(this.target);let s=Kt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*a*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(a*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,a){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,s=a-n.top,r=n.width,o=n.height;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let a=this.domElement;this._rotateLeft(Na*this._rotateDelta.x/a.clientHeight),this._rotateUp(Na*this._rotateDelta.y/a.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let a=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Na*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),a=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Na*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),a=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Na*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),a=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Na*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),a=!0;break}a&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let a=this._getSecondPointerPosition(e),n=.5*(e.pageX+a.x),i=.5*(e.pageY+a.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let a=this._getSecondPointerPosition(e),n=.5*(e.pageX+a.x),i=.5*(e.pageY+a.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let a=this._getSecondPointerPosition(e),n=e.pageX-a.x,i=e.pageY-a.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let a=this.domElement;this._rotateLeft(Na*this._rotateDelta.x/a.clientHeight),this._rotateUp(Na*this._rotateDelta.y/a.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let a=this._getSecondPointerPosition(e),n=.5*(e.pageX+a.x),i=.5*(e.pageY+a.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let a=this._getSecondPointerPosition(e),n=e.pageX-a.x,i=e.pageY-a.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+a.x)*.5,o=(e.pageY+a.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let a=0;a<this._pointers.length;a++)if(this._pointers[a]==e.pointerId){this._pointers.splice(a,1);return}}_isTrackingPointer(e){for(let a=0;a<this._pointers.length;a++)if(this._pointers[a]==e.pointerId)return!0;return!1}_trackPointer(e){let a=this._pointerPositions[e.pointerId];a===void 0&&(a=new Pe,this._pointerPositions[e.pointerId]=a),a.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let a=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[a]}_customWheelEvent(e){let a=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(a){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function RD(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function DD(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function PD(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ZC),this.state=pt.NONE;break;case 1:let e=this._pointers[0],a=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:a.x,pageY:a.y});break}}function UD(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case As.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=pt.DOLLY;break;case As.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=pt.ROTATE}break;case As.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(T0)}function OD(t){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function ND(t){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(t.preventDefault(),this.dispatchEvent(T0),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(ZC))}function BD(t){this.enabled!==!1&&this._handleKeyDown(t)}function FD(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=pt.TOUCH_ROTATE;break;case Es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case Es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=pt.TOUCH_DOLLY_PAN;break;case Es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(T0)}function zD(t){switch(this._trackPointer(t),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=pt.NONE}}function kD(t){this.enabled!==!1&&t.preventDefault()}function HD(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function VD(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KC(t,e){let a=new Yu,n=new Jh({alpha:!0,antialias:!0});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=th,t.append(n.domElement);let i=new _r(-6,6,5,-5,.1,80);i.up.set(0,0,1);let s=new ep(i,n.domElement);s.enablePan=!1,s.maxPolarAngle=1.22,s.minZoom=.8,s.maxZoom=3.5,s.zoomSpeed=.7,a.add(new rc(16775405,13230578,1.82));let r=new oc(16773597,2.02);r.position.set(-4,-6,12),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:30}),r.shadow.mapSize.set(2048,2048),r.shadow.normalBias=.014,r.shadow.bias=-2e-4,a.add(r);let o=new Map;function l(P){let z=new Ei;for(let[V,X,q,Q,G,se,ce,ve]of P){o.has(ce)||o.set(ce,new ac({color:"#"+ce,roughness:.82}));let He=Math.min(.065,Q*.13,G*.13,se*.25),ft=ve==="cyl"?new ju(Q/2,Q/2,se,28).rotateX(Math.PI/2):ve==="ball"?new ec(Q/2,24,16):He>.008?new jh(Q,G,se,2,He):new ai(Q,G,se),rt=new ga(ft,o.get(ce));rt.position.set(V,X,q),rt.castShadow=se>.045,rt.receiveShadow=!0,z.add(rt)}return a.add(z),z}l(e.home);let u=l(e.bot),f=l(e.person),h=l(e.crate);h.position.set(0,-2,0);let d=new ga(new gr(40,40),new tc({opacity:.13}));d.position.z=-.24,d.receiveShadow=!0,a.add(d);let p=new ga(new $u(.37,.44,56),new mr({color:35188,side:yn}));p.position.z=.041,u.add(p);let x=new Ku(new Ta,new nc({color:554343,dashSize:.138,gapSize:.093}));a.add(x);let v=[];function m(P,z,V,X,q=""){let Q=document.createElement("span");Q.className="maplabel "+q,Q.textContent=P,t.append(Q);let G=new O(z,V,X);return v.push({tag:Q,pos:G}),{tag:Q,pos:G}}m("Bedroom",-2.54,1.15,.17),m("Bathroom",2.48,1.2,.17),m("Living room",-2.68,-.95,.23),m("Kitchen",1.42,-1.3,.19);let c=m("H1",0,0,1.2,"pin"),g,y,_,T=!1,L=!0,E;function I(){g=t.clientWidth,y=t.clientHeight;let P=g/y,z=Math.max(T?4.65:4.83,(T?5.75:6.5)/P);Object.assign(i,{left:-z*P,right:z*P,top:z,bottom:-z}),i.updateProjectionMatrix(),n.setSize(g,y),L=!0}function C(P){T=P,i.position.set(...T?[0,-.001,18]:[4.9,-14.5,17]),s.target.set(0,0,.36),i.zoom=1,s.update(),I()}C(!1);let M=new ResizeObserver(I);M.observe(t),s.addEventListener("change",()=>L=!0);function R(){if(E=requestAnimationFrame(R),!_)return;let[P,z,V]=_.pose;if((Math.hypot(u.position.x-P,u.position.y-z)>.002||Math.abs(u.rotation.z-V)>.002)&&(u.position.lerp(new O(P,z,.01),.32),u.rotation.z+=.32*Math.atan2(Math.sin(V-u.rotation.z),Math.cos(V-u.rotation.z)),Math.abs(u.rotation.z-V)>6.27&&(u.rotation.z=V),L=!0),!!L){L=!1,c.pos.set(u.position.x,u.position.y,1.2),n.render(a,i);for(let{tag:X,pos:q}of v){let Q=q.clone().project(i);X.style.left=(Q.x+1)*g/2+"px",X.style.top=(1-Q.y)*y/2+"px",X.hidden=X!==c.tag&&(i.zoom>1.55||q.distanceTo(c.pos)<1.47)}}}return R(),{setView:C,zoom(P){i.zoom=mc.clamp(i.zoom*P,.8,3.5),i.updateProjectionMatrix(),L=!0},apply(P){if((!_||Math.hypot(P.pose[0]-_.pose[0],P.pose[1]-_.pose[1])>1)&&u.position.set(P.pose[0],P.pose[1],.01),_&&JSON.stringify([P.pose.map(X=>X.toFixed(3)),P.fallen,P.blocked,P.path,P.person])===JSON.stringify([_.pose.map(X=>X.toFixed(3)),_.fallen,_.blocked,_.path,_.person]))return;_=P;let[z,V]=P.person;f.position.set(z,V-(P.fallen?.87:0),P.fallen?.323:.02),f.rotation.x=P.fallen?-Math.PI/2:0,h.visible=P.blocked,x.geometry.dispose(),x.geometry=new Ta().setFromPoints([P.pose,...P.path].map(([X,q])=>new O(X,q,.049))),x.computeLineDistances(),L=!0},dispose(){cancelAnimationFrame(E),M.disconnect(),s.dispose(),n.dispose(),t.replaceChildren()}}}var Lr=t=>fetch("/command",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:t})}),L0=t=>[Math.floor(t/3600),Math.floor(t/60)%60,Math.floor(t%60)].map(e=>("0"+e).slice(-2)).join(":"),GD={system:ir,person:ps,fall:jn,charge:hs,assist:wo,medicine:Io,patrol:Lu,wifi:Do,block:Eo,check:ds},qD=[["fall","Fall",jn,"#ca4b43","#fce9e6"],["medicine","Medicine",Io,"#7862b5","#f0ebfd"],["assist","Assistance",wo,"#2671b3","#e5f2fe"],["block","Block path",Eo,"#b17020","#fff1d8"],["offline","Internet loss",Ro,"#526779","#ebeff5"],["low","Low battery",pu,"#bf602e","#ffecdf"]];function tp({label:t,icon:e,onClick:a}){return F.default.createElement("button",{className:"square","aria-label":t,title:t,onClick:a},F.default.createElement(e,{size:18}))}function XD({s:t,layout:e,stale:a}){let n=(0,F.useRef)(),i=(0,F.useRef)(),[s,r]=(0,F.useState)("3D"),[o,l]=(0,F.useState)(!1);(0,F.useEffect)(()=>{t.engine!=="Webots"&&s==="Cameras"&&r("3D")},[t.engine,s]),(0,F.useEffect)(()=>{try{i.current=KC(n.current,e)}catch(f){console.warn("WebGL unavailable",f),l(!0)}return()=>i.current?.dispose()},[]),(0,F.useEffect)(()=>i.current?.apply(t),[t]);let u=f=>{r(f),i.current?.setView(f==="Top")};return F.default.createElement("section",{className:"panel map"},F.default.createElement("div",{className:"maphead"},F.default.createElement("h2",null,F.default.createElement("span",{className:"live",style:{background:t.paused||a?"#d99139":""}}),"Live floor plan"),F.default.createElement("div",{className:"tabs"},(o?["Plan"]:["3D","Top"]).concat(t.engine==="Webots"?["Cameras"]:[]).map(f=>F.default.createElement("button",{key:f,className:f===s?"selected":"",onClick:()=>u(f)},f)))),F.default.createElement("div",{className:"stage"},F.default.createElement("div",{ref:n,className:"scene","aria-label":"Interactive model of the home"}),o&&F.default.createElement("svg",{className:"flat",viewBox:"-5.4 -4.4 10.8 8.8"},e.home.map(([f,h,d,p,x,v,m],c)=>F.default.createElement("rect",{key:c,x:f-p/2,y:-h-x/2,width:p,height:x,fill:"#"+m})),t.blocked&&F.default.createElement("rect",{x:"-.18",y:"1.24",width:".36",height:"1.52",fill:"#c57140"}),F.default.createElement("polyline",{points:[t.pose,...t.path].map(f=>f[0]+","+-f[1]).join(" "),fill:"none",stroke:"#027d73",strokeWidth:".04",strokeDasharray:".14 .08"}),F.default.createElement("circle",{cx:t.pose[0],cy:-t.pose[1],r:".27",fill:"#087469",stroke:"white",strokeWidth:".05"}),F.default.createElement("ellipse",{cx:t.person[0],cy:-t.person[1],rx:".22",ry:t.fallen?.84:.25,fill:"#cf5757"})),s==="Cameras"?F.default.createElement("div",{className:"feeds"},["front","rear"].map(f=>F.default.createElement("div",{key:f},F.default.createElement("img",{src:"/"+f+"?t="+Math.floor(t.t*3)}),F.default.createElement("small",null,f," camera")))):!o&&F.default.createElement("div",{className:"tools"},F.default.createElement(tp,{label:"Zoom in",icon:Cu,onClick:()=>i.current.zoom(1.2)}),F.default.createElement(tp,{label:"Zoom out",icon:Su,onClick:()=>i.current.zoom(1/1.2)}),F.default.createElement(tp,{label:"Reset view",icon:Au,onClick:()=>u("3D")}))),F.default.createElement("div",{className:"mapfoot"},F.default.createElement("span",null,F.default.createElement("i",null),"H1 robot"),F.default.createElement("span",null,F.default.createElement("i",null),"Resident"),F.default.createElement("span",null,F.default.createElement("b",null),"Planned route"),F.default.createElement("small",null,s==="Cameras"?t.vision:o?"2D fallback":"Drag to orbit")))}function WD({s:t,layout:e,stale:a}){let[n,i]=(0,F.useState)(!1),[s,r]=(0,F.useState)(!1),o=t.mqtt==="Connected"&&!t.offline&&!a,l=o?Do:Ro;return F.default.createElement(F.default.Fragment,null,F.default.createElement("header",null,F.default.createElement("nav",null,F.default.createElement("div",{className:"logo"},F.default.createElement(yu,{size:24,strokeWidth:2.2})),F.default.createElement("strong",null,"Hearth"),F.default.createElement("div",{className:"divider"}),F.default.createElement("span",null,"Caregiver dashboard"),F.default.createElement("div",{className:"grow"}),F.default.createElement("div",{className:"source"},F.default.createElement(gu,{size:16}),t.engine),F.default.createElement("div",{className:"mqtt "+(o?"":"down")},F.default.createElement(l,{size:16}),a?"Disconnected":t.offline?"Internet down":t.mqtt==="Local only"?"Local only":"MQTT "+t.mqtt.toLowerCase()))),F.default.createElement("main",null,F.default.createElement("div",{className:"bar"},F.default.createElement("h1",null,"Home overview"),F.default.createElement("div",{className:"controls"},F.default.createElement("span",{className:"clock"},F.default.createElement(_u,{size:16}),L0(t.t)),F.default.createElement("label",null,F.default.createElement("select",{"aria-label":"Simulation scenario",value:t.scenario,onChange:u=>Lr(u.target.value)},e.cases.map(u=>F.default.createElement("option",{key:u},u))),F.default.createElement(xu,{size:16})),t.engine!=="Webots"&&F.default.createElement("button",{className:"speed",onClick:()=>Lr((t.speed===4?1:t.speed*2)+"x")},t.speed,"\xD7"),F.default.createElement(tp,{label:"Restart scenario",icon:Tu,onClick:()=>Lr(t.scenario)}),F.default.createElement("button",{className:"primary",onClick:()=>Lr(t.paused?"resume":"pause")},t.paused?F.default.createElement(bu,null):F.default.createElement(Mu,null),t.paused?"Resume":"Pause"))),a&&F.default.createElement("div",{className:"notice"},"Controller unavailable. Showing the last received state."),t.offline&&F.default.createElement("div",{className:"notice"},"Internet failure simulated. Local controls remain available. ",t.buffered," MQTT events buffered."),F.default.createElement("div",{className:"grid"},F.default.createElement("div",{className:"left"},F.default.createElement(XD,{s:t,layout:e,stale:a}),F.default.createElement("section",{className:"panel actions"},F.default.createElement("h2",null,"Trigger an event"),F.default.createElement("div",null,qD.map(([u,f,h,d,p])=>{let x=u==="block"&&t.blocked?"clear":u==="offline"&&t.offline?"online":u;return F.default.createElement("button",{key:u,disabled:u==="fall"&&t.fallen,onClick:()=>Lr(x)},F.default.createElement("i",{style:{color:d,background:p}},F.default.createElement(h,{size:20})),x==="clear"?"Clear path":x==="online"?"Reconnect":f)})))),F.default.createElement("aside",null,F.default.createElement("section",{className:"robot"},F.default.createElement("div",{className:"row"},F.default.createElement("div",{className:"avatar"},F.default.createElement(mu,{size:26})),F.default.createElement("div",null,F.default.createElement("h2",null,"Hearth H1"),F.default.createElement("div",{className:"task"},t.paused?"Paused":t.status)),F.default.createElement("div",{className:"grow"}),!t.active&&!t.paused&&!a&&F.default.createElement("button",{className:"patrol",onClick:()=>Lr("patrol")},"Start patrol"),F.default.createElement("button",{className:"details",onClick:()=>r(!s),"aria-label":"Toggle telemetry",title:"Toggle telemetry"},s?F.default.createElement(wu,null):F.default.createElement(ir,null))),F.default.createElement("div",{className:"stats"},F.default.createElement("div",null,F.default.createElement("small",null,"Location"),F.default.createElement("strong",null,F.default.createElement(vu,null),t.room)),F.default.createElement("div",null,F.default.createElement("small",null,"Battery"),F.default.createElement("strong",null,F.default.createElement("span",{className:"battery"},F.default.createElement("i",{style:{width:t.battery+"%",background:t.battery<21?"#ffa97b":""}})),Math.round(t.battery),"%"))),t.queue.length>0&&F.default.createElement("p",null,"Waiting \xB7 ",t.queue.join(", ")),s&&F.default.createElement("div",{className:"metrics"},"Position (",t.pose.slice(0,2).map(u=>u.toFixed(2)).join(", "),") m",F.default.createElement("br",null),"Distance traveled ",t.travel.toFixed(1)," m \xB7 ",t.plans," plans",F.default.createElement("br",null),"Nearest sensor ",Math.min(...t.ranges).toFixed(2)," m",F.default.createElement("br",null),"Resident in ",t.resident.toLowerCase()," \xB7 ",t.completed," tasks done",t.engine==="Webots"&&F.default.createElement(F.default.Fragment,null,F.default.createElement("br",null),"Front camera \xB7 ",t.vision))),F.default.createElement("section",{className:"panel alerts "+(t.fallen?"alarm":"")},t.fallen?F.default.createElement(F.default.Fragment,null,F.default.createElement(jn,null),F.default.createElement("div",null,F.default.createElement("h2",null,"Fall in ",t.resident.toLowerCase()),F.default.createElement("span",null,t.acked?"Acknowledged \xB7 drill active":"Emergency \xB7 "+L0(t.alarm_time))),!t.acked&&F.default.createElement("button",{onClick:()=>Lr("ack")},"Acknowledge")):F.default.createElement(F.default.Fragment,null,F.default.createElement("div",{className:"shield"},F.default.createElement(Eu,{size:23})),F.default.createElement("div",null,F.default.createElement("h2",null,"Emergency alerts"),F.default.createElement("span",null,a?"Status unavailable":"No active alerts")))),F.default.createElement("section",{className:"panel history "+(n?"full":"")},F.default.createElement("div",{className:"row"},F.default.createElement("h2",null,"Activity history"),F.default.createElement("button",{onClick:()=>i(!n)},n?"Show less":"View all",F.default.createElement(hu,{size:14}))),F.default.createElement("div",{className:"entries"},t.history.map(u=>{let f=GD[u.kind]||ir;return F.default.createElement("div",{key:t.scenario+u.id,className:"entry "+u.kind},F.default.createElement("i",null,F.default.createElement(f,{size:16})),F.default.createElement("span",null,u.text),F.default.createElement("time",null,L0(u.at)))}))))),F.default.createElement("footer",null,"Simulation only \xB7 No real emergency services are contacted")))}function YD(){let[t,e]=(0,F.useState)(),[a,n]=(0,F.useState)(),[i,s]=(0,F.useState)(!1);return(0,F.useEffect)(()=>{let r=!1,o=!1;async function l(){try{r||(n(await(await fetch("/layout")).json()),r=!0),e(await(await fetch("/state",{signal:AbortSignal.timeout(2500)})).json()),s(!1)}catch{s(!0)}o||setTimeout(l,145)}return l(),()=>{o=!0}},[]),t&&a?F.default.createElement(WD,{s:t,layout:a,stale:i}):F.default.createElement("main",null,i?"Waiting for controller\u2026":"Connecting to Hearth\u2026")}(0,JC.createRoot)(document.getElementById("root")).render(F.default.createElement(YD,null));})();
