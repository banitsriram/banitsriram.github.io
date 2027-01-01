(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var _=`1.3.32`;function ci(e,t,n){return Math.max(e,Math.min(t,n))}function _i(e,t){return(e%t+t)%t}var ta=.05,i=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;let n=ci(0,this.currentTime/this.duration,1);t=n>=1;let r=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=function(e,t,n,r){return function(e,t,n){return(1-n)*e+n*t}(e,t,1-Math.exp(-n*r))}(this.value,this.to,this.lerp*60,e),Math.abs(this.to-this.value)<ta&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}},a=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=function(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},o=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}},s=40,c=.875,l=new Set([`button`,`checkbox`,`image`,`reset`,`submit`]);function u({key:e,shiftKey:t},n,r,i){if(t&&e!==` `)return;let a=n*c;if(e===`ArrowUp`)return{deltaX:0,deltaY:-40};if(e===`ArrowDown`)return{deltaX:0,deltaY:s};if(e===`ArrowLeft`)return{deltaX:-40,deltaY:0};if(e===`ArrowRight`)return{deltaX:s,deltaY:0};if(e===`PageUp`)return{deltaX:0,deltaY:-a};if(e===`PageDown`)return{deltaX:0,deltaY:a};if(e===` `)return{deltaX:0,deltaY:t?-a:a};if(e===`Home`)return{deltaX:0,deltaY:-r};if(e===`End`)return{deltaX:0,deltaY:i-r}}var d=100/6,f={passive:!1};function p(e,t){return e===1?d:e===2?t:1}var m=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new o;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,f),this.element.addEventListener(`touchstart`,this.onTouchStart,f),this.element.addEventListener(`touchmove`,this.onTouchMove,f),this.element.addEventListener(`touchend`,this.onTouchEnd,f)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,f),this.element.removeEventListener(`touchstart`,this.onTouchStart,f),this.element.removeEventListener(`touchmove`,this.onTouchMove,f),this.element.removeEventListener(`touchend`,this.onTouchEnd,f)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaMode:t}=e,{deltaX:n,deltaY:r}=e,i=p(t,this.window.width),a=p(t,this.window.height);n*=i,r*=a,n*=this.options.wheelMultiplier,r*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:n,deltaY:r,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},h=e=>Math.min(1,1.001-2**(-10*e)),g=new WeakMap,e=class e{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new i;emitter=new o;dimensions;virtualScroll;static get(e){return g.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:i=!1,syncTouchLerp:o=.075,touchInertiaExponent:s=1.7,duration:c,easing:l,lerp:u=.1,infinite:d=!1,orientation:f=`vertical`,gestureOrientation:p=f===`horizontal`?`both`:`vertical`,touchMultiplier:v=1,wheelMultiplier:y=1,autoResize:b=!0,prevent:x,virtualScroll:S,overscroll:C=!0,autoRaf:w=!1,anchors:T=!1,autoToggle:E=!1,allowNestedScroll:D=!1,__experimental__naiveDimensions:O=!1,naiveDimensions:k=O,stopInertiaOnNavigate:A=!1,respectReducedMotion:j=!0,smoothKeyboard:M=!1}={}){window.lenisVersion=_,window.lenis||(window.lenis={}),window.lenis.version=_,f===`horizontal`&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),e&&e!==document.documentElement||(e=window),typeof c==`number`&&typeof l!=`function`?l=h:typeof l==`function`&&typeof c!=`number`&&(c=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:i,syncTouchLerp:o,touchInertiaExponent:s,duration:c,easing:l,lerp:u,infinite:d,gestureOrientation:p,orientation:f,touchMultiplier:v,wheelMultiplier:y,autoResize:b,prevent:x,virtualScroll:S,overscroll:C,autoRaf:w,anchors:T,autoToggle:E,allowNestedScroll:D,naiveDimensions:k,stopInertiaOnNavigate:A,respectReducedMotion:j,smoothKeyboard:M},this.dimensions=new a(e,t,{autoResize:b}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new m(n,{touchMultiplier:v,wheelMultiplier:y}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.addEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),g.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),g.get(this.rootElement)===this&&g.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.options.smoothKeyboard&&(window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.removeEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener(`transitionend`,this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().flatMap(e=>{if(!(e instanceof HTMLAnchorElement&&e.href))return[];try{return[new URL(e.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,{hash:n}=e,r=document.getElementById(n.slice(1))?n:n.replace(/(?:%[\da-f]{2})+/gi,e=>{try{return decodeURIComponent(e)}catch{return e}});this.scrollTo(r,t);return}}this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)&&this.internalReset()};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(function(e,t){return e instanceof HTMLElement?e.matches(`button, summary`)||e instanceof HTMLInputElement&&l.has(e.type)?t===` `:e.isContentEditable||e.matches(`input, textarea, select, video, audio, embed, object`)||e.localName.includes(`-`)&&!e.shadowRoot:!1}(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let e=n;e;e=e.parentNode??e.host??null)t.push(e)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let r=u(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?_i(this.targetScroll,this.limit):this.targetScroll,this.limit);r&&this.onVirtualScroll({...r,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:r,event:i}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:n,deltaY:r,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let a=i.type.includes(`touch`),o=i.type.includes(`wheel`),s=i.type===`keydown`;if(a&&this.isIos&&(i.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=i.type===`touchstart`||i.type===`touchmove`;let c=n===0&&r===0;if(this.options.syncTouch&&a&&i.type===`touchstart`&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation===`vertical`&&r===0||this.options.gestureOrientation===`horizontal`&&n===0,u=this.options.allowNestedScroll===`smooth`;if(c||l&&!u)return;let d=Math.abs(n)>=Math.abs(r)?`horizontal`:`vertical`;if(this._adopter&&d!==(this.isHorizontal?`horizontal`:`vertical`))return;let f=t.slice(0,t.indexOf(this.rootElement)),p=this.options.prevent,m=e=>typeof p==`function`&&p?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||d===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||d===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||a&&e.hasAttribute?.(`data-lenis-prevent-touch`)||o&&e.hasAttribute?.(`data-lenis-prevent-wheel`)||s&&e.hasAttribute?.(`data-lenis-prevent-keyboard`),h=f.find(e=>e instanceof HTMLElement&&(m(e)||(this.options.allowNestedScroll||s)&&this.hasNestedScroll(e,{deltaX:n,deltaY:r})));if(h){u&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!f.slice(f.indexOf(h)).some(e=>e instanceof HTMLElement&&m(e))&&this.isNestedAdoptable(h)&&this.adoptNestedScroller(h,e);return}if(l)return;let g=this.options.syncTouch&&a||this.options.smoothWheel&&o||s,_=!g&&i.type===`touchmove`&&!i.cancelable;if(this.isStopped||this.isLocked&&!_){i.cancelable&&i.preventDefault();return}if(!g){this.isScrolling=`native`,this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let v=r;this.options.gestureOrientation===`both`?v=Math.abs(r)>Math.abs(n)?r:n:this.options.gestureOrientation===`horizontal`&&(v=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?v:r)>0||this.animatedScroll===this.limit&&(this._adopter?v:r)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let y=a&&this.options.syncTouch,b=a&&i.type===`touchend`;b&&(v=Math.sign(v)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+v,{programmatic:!1,...y?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!==`smooth`&&(this.isScrolling!==!1||this.velocity!==0)&&(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit())},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty(`overflow`):this.internalStart())}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty(`overflow`,`clip`):this.internalStop())}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();this.options.autoRaf&&this._rafId===null&&(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:i=!0,lerp:a=i?this.options.lerp:void 0,duration:o=i?this.options.duration:void 0,easing:s=i?this.options.easing:void 0,onStart:c,onComplete:l,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(i?n=!0:(a=1,s=o=void 0)),(this.isStopped||this._isLocked)&&!u)return;let f=e,p=t;if(typeof f==`string`&&[`top`,`left`,`start`,`#`].includes(f))f=0;else if(typeof f==`string`&&[`bottom`,`right`,`end`].includes(f))f=this.limit;else{let e=null;if(typeof f==`string`?(e=f.startsWith(`#`)?document.getElementById(f.slice(1)):document.querySelector(f))||(f===`#top`?f=0:console.warn(`Lenis: Target not found`,f)):f instanceof Element&&(e=f),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);f=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof f==`number`){if(f+=p,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;let e=f-this.animatedScroll;e>this.limit/2?f-=this.limit:e<-this.limit/2&&(f+=this.limit)}}else f=ci(0,f,this.limit);f===this.targetScroll?(c?.(this),l?.(this)):(this.userData=d??{},n?(this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()})):(i||(this.targetScroll=f),typeof o==`number`&&typeof s!=`function`?s=h:typeof s==`function`&&typeof o!=`number`&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:s,lerp:a,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling=`smooth`,c?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),i&&(this.targetScroll=e),t||this.emit(),t&&(this.internalReset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()))}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(g.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(t,n){let r=getComputedStyle(t),i=[`auto`,`overlay`,`scroll`].includes(r.overflowX)&&t.scrollWidth>t.clientWidth,a=[`auto`,`overlay`,`scroll`].includes(r.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!a?`horizontal`:`vertical`,s=window.lenis?.horizontal,c=new e({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._adopter=this,window.lenis&&(window.lenis.horizontal=s),this.nestedInstances.add(c),n.event.type.includes(`touch`)&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?_i(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};function v(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function y(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var b={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},x={duration:.5,overwrite:!1,delay:0},S,C,w,T=1e8,E=1/T,D=Math.PI*2,O=D/4,k=0,A=Math.sqrt,j=Math.cos,M=Math.sin,N=function(e){return typeof e==`string`},P=function(e){return typeof e==`function`},F=function(e){return typeof e==`number`},I=function(e){return e===void 0},L=function(e){return typeof e==`object`},R=function(e){return e!==!1},ee=function(){return typeof window<`u`},te=function(e){return P(e)||N(e)},ne=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},z=Array.isArray,re=/random\([^)]+\)/g,ie=/,\s*/g,ae=/(?:-?\.?\d|\.)+/gi,oe=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,B=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,se=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ce=/[+-]=-?[.\d]+/,V=/[^,'"\[\]\s]+/gi,le=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,H,ue,de,fe,pe={},me={},he,ge=function(e){return(me=dn(e,pe))&&fl},U=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},_e=function(e,t){return!t&&console.warn(e)},et=function(e,t){return e&&(pe[e]=t)&&me&&(me[e]=t)||pe},tt=function(){return 0},nt={suppressEvents:!0,isStart:!0,kill:!1},rt={suppressEvents:!0,kill:!1},it={suppressEvents:!0},at={},ot=[],st={},ct,lt={},ut={},W=30,dt=[],ft=``,pt=function(e){var t=e[0],n,r;if(L(t)||P(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=dt.length;r--&&!dt[r].targetTest(t););n=dt[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new is(e[r],n)))||e.splice(r,1);return e},mt=function(e){return e._gsap||pt(fi(e))[0]._gsap},ht=function(e,t,n){return(n=e[t])&&P(n)?e[t]():I(n)&&e.getAttribute&&e.getAttribute(t)||n},gt=function(e,t){return(e=e.split(`,`)).forEach(t)||e},_t=function(e){return Math.round(e*1e5)/1e5||0},en=function(e){return Math.round(e*1e7)/1e7||0},tn=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},nn=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},rn=function(){var e=ot.length,t=ot.slice(0),n,r;for(st={},ot.length=0,n=0;n<e;n++)(r=t[n])&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},an=function(e){return!!(e._initted||e._startAt||e.add)},on=function(e,t,n,r){ot.length&&!C&&rn(),e.render(t,n,r||!!(C&&t<0&&an(e))),ot.length&&!C&&rn()},sn=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(V).length<2?t:N(e)?e.trim():e},cn=function(e){return e},ln=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},un=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},dn=function(e,t){for(var n in t)e[n]=t[n];return e},fn=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=L(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},pn=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},mn=function(e){var t=e.parent||H,n=e.keyframes?un(z(e.keyframes)):ln;if(R(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},hn=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},gn=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},_n=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},er=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},tr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},nr=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},rr=function(e,t,n,r){return e._startAt&&(C?e._startAt.revert(rt):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},ir=function e(t){return!t||t._ts&&e(t.parent)},ar=function(e){return e._repeat?or(e._tTime,e=e.duration()+e._rDelay)*e:0},or=function(e,t){var n=Math.floor(e=en(e/t));return e&&n===e?n-1:n},sr=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},cr=function(e){return e._end=en(e._start+(e._tDur/Math.abs(e._ts||e._rts||E)||0))},lr=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=en(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),cr(e),n._dirty||tr(n,e)),e},ur=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=sr(e.rawTime(),t),!t._dur||oi(0,t.totalDuration(),n)-t._tTime>E)&&t.render(n,!0),tr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-E}},dr=function(e,t,n,r){return t.parent&&er(t),t._start=en((F(n)?n:!n&&hr(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==H?ri(e,n,t):e._time)+t._delay),t._end=en(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),gn(e,t,`_first`,`_last`,e._sort?`_start`:0),hr(t)||(e._recent=t),r||ur(e,t),e._ts<0&&lr(e,e._tTime),e},fr=function(e,t){return(pe.ScrollTrigger||U(`scrollTrigger`,t))&&pe.ScrollTrigger.create(t,e)},pr=function(e,t,n,r,i){if(ps(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!C&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ct!==co.frame)return ot.push(e),e._lazy=[i,r],1},mr=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},hr=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},gr=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&mr(e)&&(e._initted||!hr(e))||(e._ts<0||e._dp._ts<0)&&!hr(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=oi(0,e._tDur,t),l=or(s,o),e._yoyo&&l&1&&(a=1-a),l!==or(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||C||r||e._zTime===E||!t&&e._zTime){if(!e._initted&&pr(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?E:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&rr(e,t,n,!0),e._onUpdate&&!n&&da(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&da(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&er(e,1),!n&&!C&&(da(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},_r=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},ei=function(e,t,n,r){var i=e._repeat,a=en(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:en(a*(i+1)+e._rDelay*i):a,o>0&&!r&&lr(e,e._tTime=e._tDur*o),e.parent&&cr(e),n||tr(e.parent,e),e},ti=function(e){return e instanceof os?tr(e):ei(e,e._dur)},ni={_start:0,endTime:tt,totalDuration:tt},ri=function e(t,n,r){var i=t.labels,a=t._recent||ni,o=t.duration()>=T?a.endTime(!1):t._dur,s,c,l;return N(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(z(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},ii=function(e,t,n){var r=F(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=R(s.vars.inherit)&&s.parent;a.immediateRender=R(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new nc(t[0],a,t[i+1])},ai=function(e,t){return e||e===0?t(e):t},oi=function(e,t,n){return n<e?e:n>t?t:n},si=function(e,t){return!N(e)||!(t=le.exec(e))?``:t[1]},t=function(e,t,n){return ai(n,function(n){return oi(e,t,n)})},li=[].slice,ui=function(e,t){return e&&L(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&L(e[0]))&&!e.nodeType&&e!==ue},di=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return N(e)&&!t||ui(e,1)?(r=n).push.apply(r,fi(e)):n.push(e)})||n},fi=function(e,t,n){return w&&!t&&w.selector?w.selector(e):N(e)&&!n&&(de||!lo())?li.call((t||fe).querySelectorAll(e),0):z(e)?di(e,n):ui(e)?li.call(e,0):e?[e]:[]},pi=function(e){return e=fi(e)[0]||_e(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return fi(t,n.querySelectorAll?n:n===e?_e(`Invalid scope`)||fe.createElement(`div`):e)}},mi=function(e){return e.sort(function(){return .5-Math.random()})},hi=function(e){if(P(e))return e;var t=L(e)?e:{each:e},n=_o(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return N(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(!(S=t.grid===`auto`?0:(t.grid||[1,T])[1])){for(b=-1e8;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===T?0:s?f*u/S-.5:r/S|0,b=0,x=T,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):A(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&mi(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=si(t.amount||t.each)||0,n=n&&f<0?go(n):n}return f=(p[e]-p.min)/p.max||0,en(p.b+(n?n(f):f)*p.v)+p.u}},gi=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=en(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(F(n)?0:si(n))}},n=function(e,t){var n=z(e),r,i;return!n&&L(e)&&(r=n=e.radius||T,e.values?(e=fi(e.values),(i=!F(e[0]))&&(r*=r)):e=gi(e.increment)),ai(t,n?P(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=T,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||F(t)?s:s+si(t)}:gi(e))},ea=function(e,t,n,r){return ai(z(e)?!t:n===!0?!!(n=0):!r,function(){return z(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},r=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},na=function(e,t){return function(n){return e(parseFloat(n))+(t||si(n))}},ra=function(e,t,n){return ca(e,t,0,1,n)},ia=function(e,t,n){return ai(n,function(n){return e[~~t(n)]})},aa=function e(t,n,r){var i=n-t;return z(t)?ia(t,e(0,t.length),n):ai(r,function(e){return(i+(e-t)%i)%i+t})},oa=function e(t,n,r){var i=n-t,a=i*2;return z(t)?ia(t,e(0,t.length-1),n):ai(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},sa=function(e){return e.replace(re,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(ie);return ea(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},ca=function(e,t,n,r,i){var a=t-e,o=r-n;return ai(i,function(t){return n+((t-e)/a*o||0)})},la=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=N(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(z(t)&&!z(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=dn(z(t)?[]:{},t));if(!u){for(c in n)cs.call(s,t,c,`get`,n[c]);a=function(e){return dc(e,s)||(o?t.p:t)}}}return ai(r,a)},ua=function(e,t,n){var r=e.labels,i=T,a,o,s;for(a in r)(o=r[a]-t)<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},da=function(e,t,n){var r=e.vars,i=r[t],a=w,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&ot.length&&rn(),o&&(w=o),l=s?i.apply(c,s):i.call(c),w=a,l},fa=function(e){return er(e),e.scrollTrigger&&e.scrollTrigger.kill(!!C),e.progress()<1&&da(e,`onInterrupt`),e},pa,ma=[],ha=function(e){if(e){if(e=!e.name&&e.default||e,ee()||e.headless){var t=e.name,n=P(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:tt,render:dc,add:cs,kill:pc,modifier:fc,rawVars:0},a={targetTest:0,get:0,getSetter:sc,aliases:{},register:0};if(lo(),e!==r){if(lt[t])return;ln(r,ln(pn(e,i),a)),dn(r.prototype,dn(i,pn(e,a))),lt[r.prop=t]=r,e.targetTest&&(dt.push(r),at[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}et(t,r),e.register&&e.register(fl,r,gc)}else ma.push(e)}},ga=255,_a={aqua:[0,ga,ga],lime:[0,ga,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ga],navy:[0,0,128],white:[ga,ga,ga],olive:[128,128,0],yellow:[ga,ga,0],orange:[ga,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ga,0,0],pink:[ga,192,203],cyan:[0,ga,ga],transparent:[ga,ga,ga,0]},eo=function(e,t,n){return((e+=e<0?1:e>1?-1:0)*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*ga+.5|0},to=function(e,t,n){var r=e?F(e)?[e>>16,e>>8&ga,e&ga]:0:_a.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),_a[e])r=_a[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&ga,r&ga,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&ga,e&ga]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(ae),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=eo(s+1/3,i,a),r[1]=eo(s,i,a),r[2]=eo(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(oe),n&&r.length<4&&(r[3]=1),r}else r=e.match(ae)||_a.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/ga,a=r[1]/ga,o=r[2]/ga,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},no=function(e){var t=[],n=[],r=-1;return e.split(io).forEach(function(e){var i=e.match(B)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},ro=function(e,t,n){var r=``,i=(e+r).match(io),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=to(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=no(e),(s=n.c).join(r)!==l.c.join(r)))for(c=e.replace(io,`1`).split(B),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(io),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},io=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in _a)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),ao=/hsl[a]?\(/,oo=function(e){var t=e.join(` `),n;if(io.lastIndex=0,io.test(t))return n=ao.test(t),e[1]=ro(e[1],n),e[0]=ro(e[0],n,no(e[1])),!0},so,co=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,((_=y-o)>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){he&&(!de&&ee()&&(ue=de=window,fe=ue.document||{},pe.gsap=fl,(ue.gsapVersions||(ue.gsapVersions=[])).push(fl.version),ge(me||ue.GreenSockGlobals||!ue.gsap&&ue||{}),ma.forEach(ha)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},so=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),so=0,l=tt},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),lo(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),lo=function(){return!so&&co.wake()},G={},uo=/^[\d.\-M][\d.\-,\s]/,fo=/["']/g,po=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(fo,``).trim():+c,r=s.substr(o+1).trim();return t},mo=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},ho=function(e){var t=(e+``).split(`(`),n=G[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[po(t[1])]:mo(e).split(`,`).map(sn)):G._CE&&uo.test(e)?G._CE(``,e):n},go=function(e){return function(t){return 1-e(1-t)}},_o=function(e,t){return e&&(P(e)?e:G[e]||ho(e))||t},es=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return gt(e,function(e){for(var t in G[e]=pe[e]=i,G[a=e.toLowerCase()]=n,i)G[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=G[e+`.`+t]=i[t]}),i},ts=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ns=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/D*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*M((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:ts(s);return a=D/a,c.config=function(n,r){return e(t,n,r)},c},rs=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:ts(r);return i.config=function(n){return e(t,n)},i};gt(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;es(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),G.Linear.easeNone=G.none=G.Linear.easeIn,es(`Elastic`,ns(`in`),ns(`out`),ns()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};es(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),es(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),es(`Circ`,function(e){return-(A(1-e*e)-1)}),es(`Sine`,function(e){return e===1?1:-j(e*O)+1}),es(`Back`,rs(`in`),rs(`out`),rs()),G.SteppedEase=G.steps=pe.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-E;return function(e){return((r*oi(0,a,e)|0)+i)*n}}},x.ease=G[`quad.out`],gt(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return ft+=e+`,`+e+`Params,`});var is=function(e,t){this.id=k++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:ht,this.set=t?t.getSetter:sc},as=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ei(this,+e.duration,1,1),this.data=e.data,w&&(this._ctx=w,w.data.push(this)),so||co.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,ei(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(lo(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(lr(this,e),!n._dp||n.parent||ur(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&dr(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===E||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),on(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+ar(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+ar(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?or(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-E?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?sr(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-E?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(oi(-Math.abs(this._delay),i,n),t!==!1),cr(this),nr(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{lo(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==E,r;if(n)for(this._tTime-=E,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+E){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=en(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&dr(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(R(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?sr(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=it);var t=C;return C=e,an(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),C=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,ti(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,ti(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(ri(this,e),R(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,R(t)),this._dur||(this._zTime=-E),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-E:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-E,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-E)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=P(e)?e:cn,a=function(){var e=t.then;t.then=null,n&&n(),P(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){fa(this)},e}();ln(as.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-E,_prom:0,_ps:!1,_rts:1});var os=function(e){y(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=R(t.sortChildren),H&&dr(t.parent||H,v(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&fr(v(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return ii(0,arguments,this),this},n.from=function(e,t,n){return ii(1,arguments,this),this},n.fromTo=function(e,t,n,r){return ii(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,mn(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new nc(e,t,ri(this,n),1),this},n.call=function(e,t,n){return dr(this,nc.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new nc(e,n,ri(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,mn(n).immediateRender=R(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,mn(r).immediateRender=R(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:en(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==H&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),e||!t)&&(this._zTime=e),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=en(o%f),o===i?(d=this._repeat,c=a):(_=en(o/f),(d=~~_)&&d===_&&(c=a,d--),c>a&&(c=a)),_=or(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:en(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&da(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=_r(this,en(r),en(c)))&&(o-=c-(c=m._start)),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(da(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-E);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||C&&an(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-E:E);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-E)._zTime=c>=r?1:-1,this._ts))return this._start=g,cr(this),this.render(e,t,n);this._onUpdate&&!t&&da(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&er(this,1),t||e<0&&!r||!o&&!r&&i||(da(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(F(t)||(t=ri(this,t,e)),!(e instanceof as)){if(z(e))return e.forEach(function(e){return n.add(e,t)}),this;if(N(e))return this.addLabel(e,t);if(P(e))e=nc.delayedCall(0,e);else return this}return this===e?this:dr(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-1e8);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof nc?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return N(e)?this.removeLabel(e):P(e)?this.killTweensOf(e):(e.parent===this&&_n(this,e),e===this._recent&&(this._recent=this._last),tr(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=en(co.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=ri(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=nc.delayedCall(0,t||tt,n);return r.data=`isPause`,this._hasPause=1,dr(this,r,ri(this,e))},n.removePause=function(e){var t=this._first;for(e=ri(this,e);t;)t._start===e&&t.data===`isPause`&&er(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)ds!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=fi(e),i=this._first,a=F(t),o;i;)i instanceof nc?nn(i._targets,r)&&(a?(!ds||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=ri(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=nc.to(n,ln({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||E,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&ei(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,ln({startAt:{time:ri(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),ua(this,ri(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),ua(this,ri(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+E)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=en(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return tr(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),tr(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=T,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),(o=r._start)>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,dr(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=en(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;ei(n,n===H&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(H._ts&&(on(H,sr(e,H)),ct=co.frame),co.frame>=W){W+=b.autoSleep||120;var t=H._first;if((!t||!t._ts)&&b.autoSleep&&co._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||co.sleep()}}},t}(as);ln(os.prototype,{_lock:0,_hasPause:0,_forcing:0});var ss=function(e,t,n,r,i,a,o){var s=new gc(this._pt,e,t,0,1,uc,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=sa(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(se)||[];u=se.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?tn(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=se.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(ce.test(r)||g)&&(s.e=0),this._pt=s,s},cs=function(e,t,n,r,i,a,o,s,c,l){P(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?P(u)?c?e[t.indexOf(`set`)||!P(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=P(u)?c?ac:ic:rc,p;if(N(r)&&(~r.indexOf(`random(`)&&(r=sa(r)),r.charAt(1)===`=`&&((p=tn(d,r)+(si(d)||0))||p===0)&&(r=p)),!l||d!==r||fs)return!isNaN(d*r)&&r!==``?(p=new gc(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?lc:cc,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&U(t,r),ss.call(this,e,t,d,r,f,s||b.stringFilter,c))},ls=function(e,t,n,r,i){if(P(e)&&(e=_s(e,i,t,n,r)),!L(e)||e.style&&e.nodeType||z(e)||ne(e))return N(e)?_s(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=_s(e[o],i,t,n,r);return a},us=function(e,t,n,r,i,a){var o,s,c,l;if(lt[e]&&(o=new lt[e]).init(i,o.rawVars?t[e]:ls(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new gc(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==pa))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},ds,fs,ps=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!S,b=t.timeline,w=i.easeReverse||d,D,O,k,A,j,M,N,P,F,I,L,ee,te;if(!b||f&&a||(a=`none`),t._ease=_o(a,x.ease),t._rEase=w&&(_o(w)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(P=g[0]?mt(g[0]).harness:0,ee=P&&i[P.prop],D=pn(i,at),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?rt:nt),h._lazy=0),o){if(er(t._startAt=nc.set(g,ln({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&R(c),startAt:null,delay:0,onUpdate:l&&function(){return da(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(C||!s&&!p)&&t._startAt.revert(rt),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),k=ln({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&R(c),immediateRender:s,stagger:0,parent:_},D),ee&&(k[P.prop]=ee),er(t._startAt=nc.set(g,k)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(C?t._startAt.revert(rt):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,E,E);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&R(c)||c&&!m,O=0;O<g.length;O++){if(j=g[O],N=j._gsap||pt(g)[O]._gsap,t._ptLookup[O]=I={},st[N.id]&&ot.length&&rn(),L=v===g?O:v.indexOf(j),P&&(F=new P).init(j,ee||D,t,L,v)!==!1&&(t._pt=A=new gc(t._pt,j,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(e){I[e]=A}),F.priority&&(M=1)),!P||ee)for(k in D)lt[k]&&(F=us(k,D,t,L,j,v))?F.priority&&(M=1):I[k]=A=cs.call(t,j,k,`get`,D[k],L,v,0,i.stringFilter);t._op&&t._op[O]&&t.kill(j,t._op[O]),y&&t._pt&&(ds=t,H.killTweensOf(j,I,t.globalTime(n)),te=!t.parent,ds=0),t._pt&&c&&(st[N.id]=1)}M&&hc(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!te,f&&n<=0&&b.render(T,!0,!0)},ms=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if((l=d[f][t])&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return fs=1,e.vars[t]=`+=0`,ps(e,o),fs=0,s?_e(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=_t(n)+si(u.e)),u.b&&(u.b=l.s+si(u.b))},hs=function(e,t){var n=e[0]?mt(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=dn({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},gs=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(z(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},_s=function(e,t,n,r,i){return P(e)?e.call(t,n,r,i):N(e)&&~e.indexOf(`random(`)?sa(e):e},ec=ft+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,tc={};gt(ec+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return tc[e]=1}),ec=ec.split(`,`);var nc=function(e){y(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:mn(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||H,g=(z(t)||ne(t)?F(t[0]):`length`in n)?[t]:fi(t),_,y,x,C,w,T,D,O;if(a._targets=g.length?pt(g):_e(`GSAP target `+t+` not found. https://gsap.com`,!b.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||te(s)||te(c)){n=a.vars;var k=n.easeReverse||n.yoyoEase;if((_=a.timeline=new os({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g})).kill(),_.parent=_._dp=v(a),_._start=0,u||te(s)||te(c)){if(C=g.length,D=u&&hi(u),L(u))for(w in u)~ec.indexOf(w)&&(O||={},O[w]=u[w]);for(y=0;y<C;y++)x=pn(n,tc),x.stagger=0,k&&(x.easeReverse=k),O&&dn(x,O),T=g[y],x.duration=+_s(s,v(a),y,T,g),x.delay=(+_s(c,v(a),y,T,g)||0)-a._delay,!u&&C===1&&x.delay&&(a._delay=c=x.delay,a._start+=c,x.delay=0),_.to(T,x,D?D(y,T,g):0),_._ease=G.none;_.duration()?s=c=0:a.timeline=0}else if(f){mn(ln(_.vars.defaults,{ease:`none`})),_._ease=_o(f.ease||n.ease||`none`);var A=0,j,M,N;if(z(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(w in x={},f)w===`ease`||w===`easeEach`||gs(w,f[w],x,f.easeEach);for(w in x)for(j=x[w].sort(function(e,t){return e.t-t.t}),y=A=0;y<j.length;y++)M=j[y],N={ease:M.e,duration:(M.t-(y?j[y-1].t:0))/100*s},N[w]=M.v,_.to(g,N,A),A+=N.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!S&&(ds=v(a),H.killTweensOf(g),ds=0),dr(h,v(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===en(h._time)&&R(l)&&ir(v(a))&&h.data!==`nested`)&&(a._tTime=-E,a.render(Math.max(0,-c)||0)),m&&fr(v(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-E&&!o?i:e<E?0:e,c,l,u,d,f,p,m,h;if(!a)gr(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=en(s%d),s===i?(u=this._repeat,c=a):(f=en(s/d),(u=~~f)&&u===f?(c=a,u--):c>a&&(c=a)),(p=this._yoyo&&u&1)&&(c=a-c),f=or(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(en(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(pr(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(da(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&rr(this,e,t,n),da(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&da(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&rr(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&er(this,1),!t&&(!o||r)&&(s||r||p)&&(da(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){so||co.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||ps(this,a),o=this._ease(a/this._dur),ms(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(lr(this,0),this.parent||gn(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?fa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!C),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,ds&&ds.vars.overwrite!==!0)._first||fa(this),this.parent&&n!==this.timeline.totalDuration()&&ei(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?fi(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&hn(r,i))return t===`all`&&(this._pt=0),fa(this);for(s=this._op=this._op||[],t!==`all`&&(N(t)&&(d={},gt(t,function(e){return d[e]=1}),t=d),t=hs(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)(f=c&&c[d])&&(`kill`in f.d&&f.d.kill(d)!==!0||_n(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&fa(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return ii(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return ii(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return H.killTweensOf(e,t,n)},t}(as);ln(nc.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),gt(`staggerTo,staggerFrom,staggerFromTo`,function(e){nc[e]=function(){var t=new os,n=li.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var rc=function(e,t,n){return e[t]=n},ic=function(e,t,n){return e[t](n)},ac=function(e,t,n,r){return e[t](r.fp,n)},oc=function(e,t,n){return e.setAttribute(t,n)},sc=function(e,t){return P(e[t])?ic:I(e[t])&&e.setAttribute?oc:rc},cc=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},lc=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},uc=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},dc=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},fc=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},pc=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?_n(this,t,`_pt`):t.dep||(n=1),t=r;return!n},mc=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},hc=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},gc=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||cc,this.d=o||this,this.set=s||rc,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=mc,this.m=e,this.mt=n,this.tween=t},e}();gt(ft+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return at[e]=1}),pe.TweenMax=pe.TweenLite=nc,pe.TimelineLite=pe.TimelineMax=os,H=new os({sortChildren:!1,defaults:x,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),b.stringFilter=oo;var _c=[],el={},tl=[],nl=0,rl=0,il=function(e){return(el[e]||tl).map(function(e){return e()})},al=function(){var e=Date.now(),t=[];e-nl>2&&(il(`matchMediaInit`),_c.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)(i=ue.matchMedia(n[a]).matches)&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),il(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),nl=e,il(`matchMedia`))},ol=function(){function e(e,t){this.selector=t&&pi(t),this.data=[],this._r=[],this.isReverted=!1,this.id=rl++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){P(e)&&(n=t,t=e,e=P);var r=this,i=function(){var e=w,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=pi(n)),w=r,a=t.apply(r,arguments),P(a)&&r._r.push(a),w=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===P?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=w;w=null,e(this),w=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof nc&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)(i=n.data[r]).data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)(i=n.data[r])instanceof os?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof nc)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=_c.length;r--;)_c[r].id===this.id&&_c.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(al):e.removeEventListener(`change`,al)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),sl=function(){function e(e){this.contexts=[],this.scope=e,w&&w.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){L(e)||(e={matches:e});var r=new ol(0,n||this.scope),i=r.conditions={},a,o,s;for(o in w&&!r.selector&&(r.selector=w.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=ue.matchMedia(e[o]))&&(_c.indexOf(r)<0&&_c.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(al):a.addEventListener(`change`,al),(r._mqs||=[]).push(a));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),cl={registerPlugin:function(){[...arguments].forEach(function(e){return ha(e)})},timeline:function(e){return new os(e)},getTweensOf:function(e,t){return H.getTweensOf(e,t)},getProperty:function(e,t,n,r){N(e)&&(e=fi(e)[0]);var i=mt(e||{}).get,a=n?cn:sn;return n===`native`&&(n=``),e&&(t?a((lt[t]&&lt[t].get||i)(e,t,n,r)):function(t,n,r){return a((lt[t]&&lt[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if((e=fi(e)).length>1){var r=e.map(function(e){return fl.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=lt[t],o=mt(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;pa._pt=0,r.init(e,n?t+n:t,pa,0,[e]),r.render(1,r),pa._pt&&dc(1,pa)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=fl.to(e,ln((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return H.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=_o(e.ease,x.ease)),fn(x,e||{})},config:function(e){return fn(b,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!lt[e]&&!pe[e]&&_e(t+` effect requires `+e+` plugin.`)}),ut[t]=function(e,t,r){return n(fi(e),ln(t||{},i),r)},a&&(os.prototype[t]=function(e,n,r){return this.add(ut[t](e,L(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){G[e]=_o(t)},parseEase:function(e,t){return arguments.length?_o(e,t):G},getById:function(e){return H.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new os(e),r,i;for(n.smoothChildTiming=R(e.smoothChildTiming),H.remove(n),n._dp=0,n._time=n._tTime=H._time,r=H._first;r;)i=r._next,(t||!(!r._dur&&r instanceof nc&&r.vars.onComplete===r._targets[0]))&&dr(n,r,r._start-r._delay),r=i;return dr(H,n,0),n},context:function(e,t){return e?new ol(e,t):w},matchMedia:function(e){return new sl(e)},matchMediaRefresh:function(){return _c.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||al()},addEventListener:function(e,t){var n=el[e]||(el[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=el[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:aa,wrapYoyo:oa,distribute:hi,random:ea,snap:n,normalize:ra,getUnit:si,clamp:t,splitColor:to,toArray:fi,selector:pi,mapRange:ca,pipe:r,unitize:na,interpolate:la,shuffle:mi},install:ge,effects:ut,ticker:co,updateRoot:os.updateRoot,plugins:lt,globalTimeline:H,core:{PropTween:gc,globals:et,Tween:nc,Timeline:os,Animation:as,getCache:mt,_removeLinkedListItem:_n,reverting:function(){return C},context:function(e){return e&&w&&(w.data.push(e),e._ctx=w),w},suppressOverwrites:function(e){return S=e}}};gt(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return cl[e]=nc[e]}),co.add(os.updateRoot),pa=cl.to({},{duration:0});var ll=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},ul=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=ll(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},dl=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(N(n)&&(r={},gt(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}ul(e,n)}}}},fl=cl.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)C?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},dl(`roundProps`,gi),dl(`modifiers`),dl(`snap`,n))||cl;nc.version=os.version=fl.version=`3.15.1`,he=1,ee()&&lo(),G.Power0,G.Power1,G.Power2,G.Power3,G.Power4,G.Linear,G.Quad,G.Cubic,G.Quart,G.Quint,G.Strong,G.Elastic,G.Back,G.SteppedEase,G.Bounce,G.Sine,G.Expo,G.Circ;var pl,ml,hl,gl,_l,eu,tu,nu=function(){return typeof window<`u`},ru={},iu=180/Math.PI,au=Math.PI/180,ou=Math.atan2,su=1e8,cu=/([A-Z])/g,lu=/(left|right|width|margin|padding|x)/i,uu=/[\s,\(]\S/,du={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},fu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},pu=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},mu=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},hu=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},gu=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},_u=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},ed=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},td=function(e,t,n){return e.style[t]=n},nd=function(e,t,n){return e.style.setProperty(t,n)},rd=function(e,t,n){return e._gsap[t]=n},id=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},ad=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},od=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},sd=`transform`,cd=sd+`Origin`,ld=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in ru&&a){if(this.tfm=this.tfm||{},t!==`transform`)~(t=du[t]||t).indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=df(i,e)}):this.tfm[t]=o.x?o[t]:df(i,t),t===cd&&(this.tfm.zOrigin=o.zOrigin);else return du.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(sd)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(cd,n,``)),t=sd}(a||n)&&this.props.push(t,n,a[t])},ud=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},dd=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(cu,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),(i=tu())&&i.isStart||n[sd]||(ud(n),r.zOrigin&&n[cd]&&(n[cd]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},fd=function(e,t){var n={target:e,props:[],revert:dd,save:ld};return e._gsap||fl.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},pd,md=function(e,t){var n=ml.createElementNS?ml.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):ml.createElement(e);return n&&n.style?n:ml.createElement(e)},hd=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(cu,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,_d(n)||n,1)||``},gd=`O,Moz,ms,Ms,Webkit`.split(`,`),_d=function(e,t,n){var r=(t||_l).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(gd[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?gd[i]:``)+e},ef=function(){nu()&&window.document&&(pl=window,ml=pl.document,hl=ml.documentElement,_l=md(`div`)||{style:{}},md(`div`),sd=_d(sd),cd=sd+`Origin`,_l.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,pd=!!_d(`perspective`),tu=fl.core.reverting,gl=1)},tf=function(e){var t=e.ownerSVGElement,n=md(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),hl.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),hl.removeChild(n),i},nf=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},rf=function(e){var t,n;try{t=e.getBBox()}catch{t=tf(e),n=1}return t&&(t.width||t.height)||n||(t=tf(e)),t&&!t.width&&!t.x&&!t.y?{x:+nf(e,[`x`,`cx`,`x1`])||0,y:+nf(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},af=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!rf(e))},of=function(e,t){if(t){var n=e.style,r;t in ru&&t!==cd&&(t=sd),n.removeProperty?(((r=t.substr(0,2))===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(cu,`-$1`).toLowerCase())):n.removeAttribute(t)}},sf=function(e,t,n,r,i,a){var o=new gc(e._pt,t,n,0,1,a?ed:_u);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},cf={deg:1,rad:1,turn:1},lf={grid:1,flex:1},uf=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=_l.style,c=lu.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=i===`px`,f=i===`%`,p,m,h,g;if(i===o||!a||cf[i]||cf[o])return a;if(o!==`px`&&!d&&(a=e(t,n,r,`px`)),g=t.getCTM&&af(t),(f||o===`%`)&&(ru[n]||~n.indexOf(`adius`)))return p=g?t.getBBox()[c?`width`:`height`]:t[u],_t(f?a/p*100:a/100*p);if(s[c?`width`:`height`]=100+(d?o:i),m=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,g&&(m=(t.ownerSVGElement||{}).parentNode),m&&m!==ml&&m.appendChild||(m=ml.body),(h=m._gsap)&&f&&h.width&&c&&h.time===co.time&&!h.uncache)return _t(a/h.width*100);if(f&&(n===`height`||n===`width`)){var _=t.style[n];t.style[n]=100+i,p=t[u],_?t.style[n]=_:of(t,n)}else(f||o===`%`)&&!lf[hd(m,`display`)]&&(s.position=hd(t,`position`)),m===t&&(s.position=`static`),m.appendChild(_l),p=_l[u],m.removeChild(_l),s.position=`absolute`;return c&&f&&(h=mt(m),h.time=co.time,h.width=m[u]),_t(d?p*a/100:p&&a?100/p*a:0)},df=function(e,t,n,r){var i;return gl||ef(),t in du&&t!==`transform`&&~(t=du[t]).indexOf(`,`)&&(t=t.split(`,`)[0]),ru[t]&&t!==`transform`?(i=ap(e,r),i=t===`transformOrigin`?i.svg?i.origin:op(hd(e,cd))+` `+i.zOrigin+`px`:i[t]):(!(i=e.style[t])||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=gf[t]&&gf[t](e,t,n)||hd(e,t)||ht(e,t)||+(t===`opacity`)),n&&!~(i+``).trim().indexOf(` `)?uf(e,t,i,n)+n:i},ff=function(e,t,n,r){if(!n||n===`none`){var i=_d(t,e,1),a=i&&hd(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=hd(e,`borderTopColor`))}var o=new gc(this._pt,e.style,t,0,1,uc),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y;if(o.b=n,o.e=r,n+=``,(r+=``).substring(0,6)===`var(--`&&(r=hd(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=hd(e,t)||r,m?e.style[t]=m:of(e,t)),l=[n,r],oo(l),n=l[0],r=l[1],d=n.match(B)||[],(r.match(B)||[]).length){for(;u=B.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=tn(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=B.lastIndex-v.length,v||(v=v||b.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=uf(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?ed:_u;return ce.test(r)&&(o.e=0),this._pt=o,o},pf={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},mf=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=pf[n]||n,t[1]=pf[r]||r,t.join(` `)},hf=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],ru[o]&&(s=1,o=o===`transformOrigin`?cd:sd),of(n,o);s&&(of(n,sd),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,ap(n,1),a.uncache=1,ud(r)))}},gf={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new gc(e._pt,t,n,0,0,hf);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},_f=[1,0,0,1,0,0],ep={},tp=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},np=function(e){var t=hd(e,sd);return tp(t)?_f:t.substr(7).match(oe).map(_t)},rp=function(e,t){var n=e._gsap||mt(e),r=e.style,i=np(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,(i=[s.a,s.b,s.c,s.d,s.e,s.f]).join(`,`)===`1,0,0,1,0,0`?_f:i):(i===_f&&!e.offsetParent&&e!==hl&&!n.svg&&(s=r.display,r.display=`block`,(a=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,hl.appendChild(e)),i=np(e),s?r.display=s:of(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):hl.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},ip=function(e,t,n,r,i,a){var o=e._gsap,s=i||rp(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==_f&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=rf(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[cd]=`0px 0px`,a&&(sf(a,o,`xOrigin`,c,y),sf(a,o,`yOrigin`,l,b),sf(a,o,`xOffset`,u,o.xOffset),sf(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},ap=function(e,t){var n=e._gsap||new is(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=getComputedStyle(e),o=hd(e,cd)||`0`,s=c=l=f=p=m=h=g=_=0,c,l,u=d=1,d,f,p,m,h,g,_,v,y,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,ee;return n.svg=!!(e.getCTM&&af(e)),a.translate&&((a.translate!==`none`||a.scale!==`none`||a.rotate!==`none`)&&(r[sd]=(a.translate===`none`?``:`translate3d(`+(a.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(a.rotate===`none`?``:`rotate(`+a.rotate+`) `)+(a.scale===`none`?``:`scale(`+a.scale.split(` `).join(`,`)+`) `)+(a[sd]===`none`?``:a[sd])),r.scale=r.rotate=r.translate=`none`),x=rp(e,n.svg),n.svg&&(n.uncache?(M=e.getBBox(),o=n.xOrigin-M.x+`px `+(n.yOrigin-M.y)+`px`,j=``):j=!t&&e.getAttribute(`data-svg-origin`),ip(e,j||o,!!j||n.originIsAbsolute,n.smooth!==!1,x)),v=n.xOrigin||0,y=n.yOrigin||0,x!==_f&&(T=x[0],E=x[1],D=x[2],O=x[3],s=k=x[4],c=A=x[5],x.length===6?(u=Math.sqrt(T*T+E*E),d=Math.sqrt(O*O+D*D),f=T||E?ou(E,T)*iu:0,(h=D||O?ou(D,O)*iu+f:0)&&(d*=Math.abs(Math.cos(h*au))),n.svg&&(s-=v-(v*T+y*D),c-=y-(v*E+y*O))):(ee=x[6],L=x[7],P=x[8],F=x[9],I=x[10],R=x[11],s=x[12],c=x[13],l=x[14],S=ou(ee,I),p=S*iu,S&&(C=Math.cos(-S),w=Math.sin(-S),j=k*C+P*w,M=A*C+F*w,N=ee*C+I*w,P=k*-w+P*C,F=A*-w+F*C,I=ee*-w+I*C,R=L*-w+R*C,k=j,A=M,ee=N),S=ou(-D,I),m=S*iu,S&&(C=Math.cos(-S),w=Math.sin(-S),j=T*C-P*w,M=E*C-F*w,N=D*C-I*w,R=O*w+R*C,T=j,E=M,D=N),S=ou(E,T),f=S*iu,S&&(C=Math.cos(S),w=Math.sin(S),j=T*C+E*w,M=k*C+A*w,E=E*C-T*w,A=A*C-k*w,T=j,k=M),p&&Math.abs(p)+Math.abs(f)>359.9&&(p=f=0,m=180-m),u=_t(Math.sqrt(T*T+E*E+D*D)),d=_t(Math.sqrt(A*A+ee*ee)),S=ou(k,A),h=Math.abs(S)>2e-4?S*iu:0,_=R?1/(R<0?-R:R):0),n.svg&&(j=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!tp(hd(e,sd)),j&&e.setAttribute(`transform`,j))),Math.abs(h)>90&&Math.abs(h)<270&&(i?(u*=-1,h+=f<=0?180:-180,f+=f<=0?180:-180):(d*=-1,h+=h<=0?180:-180)),t||=n.uncache,n.x=s-((n.xPercent=s&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-s)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+`px`,n.y=c-((n.yPercent=c&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-c)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+`px`,n.z=l+`px`,n.scaleX=_t(u),n.scaleY=_t(d),n.rotation=_t(f)+`deg`,n.rotationX=_t(p)+`deg`,n.rotationY=_t(m)+`deg`,n.skewX=h+`deg`,n.skewY=g+`deg`,n.transformPerspective=_+`px`,(n.zOrigin=parseFloat(o.split(` `)[2])||!t&&n.zOrigin||0)&&(r[cd]=op(o)),n.xOffset=n.yOffset=0,n.force3D=b.force3D,n.renderTransform=n.svg?pp:pd?fp:cp,n.uncache=0,n},op=function(e){return(e=e.split(` `))[0]+` `+e[1]},sp=function(e,t,n){var r=si(t);return _t(parseFloat(t)+parseFloat(uf(e,`x`,n+`px`,r)))+r},cp=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,fp(e,t)},lp=`0deg`,up=`0px`,dp=`) `,fp=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==lp||l!==lp)){var x=parseFloat(l)*au,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*au,w=Math.cos(x),a=sp(_,a,S*w*-v),o=sp(_,o,-Math.sin(x)*-v),s=sp(_,s,C*w*-v+v)}h!==up&&(y+=`perspective(`+h+dp),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==up||o!==up||s!==up)&&(y+=s!==up||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+dp),c!==lp&&(y+=`rotate(`+c+dp),l!==lp&&(y+=`rotateY(`+l+dp),u!==lp&&(y+=`rotateX(`+u+dp),(d!==lp||f!==lp)&&(y+=`skew(`+d+`, `+f+dp),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+dp),_.style[sd]=y||`translate(0, 0)`},pp=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),(l=parseFloat(l))&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=au,c*=au,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=au,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=_t(b),x=_t(x),S=_t(S),C=_t(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=uf(f,`x`,a,`px`),y=uf(f,`y`,o,`px`)),(p||m||h||g)&&(v=_t(v+p-(p*b+m*S)+h),y=_t(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=_t(v+r/100*w.width),y=_t(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[sd]=w)},mp=function(e,t,n,r,i){var a=N(i),o=parseFloat(i)*(a&&~i.indexOf(`rad`)?iu:1)-r,s=r+o+`deg`,c,l;return a&&((c=i.split(`_`)[1])===`short`&&(o%=360)!=o%180&&(o+=o<0?360:-360),c===`cw`&&o<0?o=(o+360*su)%360-~~(o/360)*360:c===`ccw`&&o>0&&(o=(o-360*su)%360-~~(o/360)*360)),e._pt=l=new gc(e._pt,t,n,r,o,pu),l.e=s,l.u=`deg`,e._props.push(n),l},hp=function(e,t){for(var n in t)e[n]=t[n];return e},gp=function(e,t,n){var r=hp({},n._gsap),i=n.style,a,o,s,c,l,u,d,f;for(o in r.svg?(s=n.getAttribute(`transform`),n.setAttribute(`transform`,``),i[sd]=t,a=ap(n,1),of(n,sd),n.setAttribute(`transform`,s)):(s=getComputedStyle(n)[sd],i[sd]=t,a=ap(n,1),i[sd]=s),ru)s=r[o],c=a[o],s!==c&&`perspective,force3D,transformOrigin,svgOrigin`.indexOf(o)<0&&(d=si(s),f=si(c),l=d===f?parseFloat(s):uf(n,o,s,f),u=parseFloat(c),e._pt=new gc(e._pt,a,o,l,u-l,fu),e._pt.u=f||0,e._props.push(o));hp(a,r)};gt(`padding,margin,Width,Radius`,function(e,t){var n=`Right`,r=`Bottom`,i=`Left`,a=(t<3?[`Top`,n,r,i]:[`Top`+i,`Top`+n,r+n,r+i]).map(function(n){return t<2?e+n:`border`+n+e});gf[t>1?`border`+e:e]=function(e,t,n,r,i){var o,s;if(arguments.length<4)return o=a.map(function(t){return df(e,t,n)}),(s=o.join(` `)).split(o[0]).length===5?o[0]:s;o=(r+``).split(` `),s={},a.forEach(function(e,t){return s[e]=o[t]=o[t]||o[(t-1)/2|0]}),e.init(t,s,i)}});var _p={name:`css`,register:ef,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,x,S,C,w,T;for(m in gl||ef(),this.styles=this.styles||fd(e),w=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(lt[m]&&us(m,t,n,r,e,i)))){if(f=typeof l,p=gf[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=sa(l)),p)p(this,e,m,l,n)&&(C=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,io.lastIndex=0,io.test(c)||(h=si(c),(g=si(l))?h!==g&&(c=uf(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),w.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],N(c)&&~c.indexOf(`random(`)&&(c=sa(c)),si(c+``)||c===`auto`||(c+=b.units[m]||si(df(e,m))||``),(c+``).charAt(1)===`=`&&(c=df(e,m))):c=df(e,m),d=parseFloat(c),(_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2))&&(l=l.substr(2)),u=parseFloat(l),m in du&&(m===`autoAlpha`&&(d===1&&df(e,`visibility`)===`hidden`&&u&&(d=0),w.push(`visibility`,0,o.visibility),sf(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&~(m=du[m]).indexOf(`,`)&&(m=m.split(`,`)[0])),v=m in ru){if(this.styles.save(m),T=l,f===`string`&&l.substring(0,6)===`var(--`){if((l=hd(e,l.substring(4,l.indexOf(`)`)))).substring(0,5)===`calc(`){var E=e.style.perspective;e.style.perspective=l,l=hd(e,`perspective`),E?e.style.perspective=E:of(e,`perspective`)}u=parseFloat(l)}if(y||((x=e._gsap).renderTransform&&!t.parseTransform||ap(e,t.parseTransform),S=t.smoothOrigin!==!1&&x.smooth,y=this._pt=new gc(this._pt,o,sd,0,1,x.renderTransform,x,0,-1),y.dep=1),m===`scale`)this._pt=new gc(this._pt,x,`scaleY`,x.scaleY,(_?tn(x.scaleY,_+u):u)-x.scaleY||0,fu),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){w.push(cd,0,o[cd]),l=mf(l),x.svg?ip(e,l,0,S,0,this):((g=parseFloat(l.split(` `)[2])||0)!==x.zOrigin&&sf(this,x,`zOrigin`,x.zOrigin,g),sf(this,o,m,op(c),op(l)));continue}else if(m===`svgOrigin`){ip(e,l,1,S,0,this);continue}else if(m in ep){mp(this,x,m,d,_?tn(d,_+l):l);continue}else if(m===`smoothOrigin`){sf(this,x,`smooth`,x.smooth,l);continue}else if(m===`force3D`){x[m]=l;continue}else if(m===`transform`){gp(this,l,e);continue}}else m in o||(m=_d(m)||m);if(v||(u||u===0)&&(d||d===0)&&!uu.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=si(l)||(m in b.units?b.units[m]:h),h!==g&&(d=uf(e,m,c,g)),this._pt=new gc(this._pt,v?x:o,m,d,(_?tn(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?gu:fu),this._pt.u=g||0,v&&T!==l?(this._pt.b=c,this._pt.e=T,this._pt.r=hu):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=mu);else if(m in o)ff.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){U(m,l);continue}v||(m in o?w.push(m,0,o[m]):typeof e[m]==`function`?w.push(m,2,e[m]()):w.push(m,1,c||e[m])),a.push(m)}}C&&hc(this)},render:function(e,t){if(t.tween._time||!tu())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:df,aliases:du,getSetter:function(e,t,n){var r=du[t];return r&&r.indexOf(`,`)<0&&(t=r),t in ru&&t!==cd&&(e._gsap.x||df(e,`x`))?n&&eu===n?t===`scale`?id:rd:(eu=n||{})&&(t===`scale`?ad:od):e.style&&!I(e.style[t])?td:~t.indexOf(`-`)?nd:sc(e,t)},core:{_removeProperty:of,_getMatrix:rp}};fl.utils.checkPrefix=_d,fl.core.getStyleSaver=fd,(function(e,t,n,r){var i=gt(e+`,`+t+`,`+n,function(e){ru[e]=1});gt(t,function(e){b.units[e]=`deg`,ep[e]=1}),du[i[13]]=e+`,`+t,gt(r,function(e){var t=e.split(`:`);du[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),gt(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){b.units[e]=`px`}),fl.registerPlugin(_p);var K=fl.registerPlugin(_p)||fl;K.core.Tween;var em,tm,nm,rm,im,am,om,sm,cm,lm,um,dm,fm,pm=function(){return em||typeof window<`u`&&(em=window.gsap)&&em.registerPlugin&&em},mm=1,hm=[],q=[],gm=[],_m=Date.now,eh=function(e,t){return t},th=function(){var e=cm.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,q),r.push.apply(r,gm),q=n,gm=r,eh=function(e,n){return t[e](n)}},nh=function(e,t){return~gm.indexOf(e)&&gm[gm.indexOf(e)+1][t]},rh=function(e){return!!~lm.indexOf(e)},ih=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},ah=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},oh=`scrollLeft`,sh=`scrollTop`,ch=function(){return um&&um.isPressed||q.cache++},lh=function(e,t){var n=function n(r){if(r||r===0){mm&&nm.history.scrollRestoration!==`manual`&&(nm.history.scrollRestoration=`manual`);var i=um&&um.isPressed;r=n.v=Math.round(r)||(um&&um.iOS?1:0),e(r),n.cacheID=q.cache,i&&eh(`ss`,r)}else(t||q.cache!==n.cacheID||eh(`ref`))&&(n.cacheID=q.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},uh={s:oh,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:lh(function(e){return arguments.length?nm.scrollTo(e,dh.sc()):nm.pageXOffset||rm[oh]||im[oh]||am[oh]||0})},dh={s:sh,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:uh,sc:lh(function(e){return arguments.length?nm.scrollTo(uh.sc(),e):nm.pageYOffset||rm[sh]||im[sh]||am[sh]||0})},fh=function(e,t){return(t&&t._ctx&&t._ctx.selector||em.utils.toArray)(e)[0]||(typeof e==`string`&&em.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},ph=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},mh=function(e,t){var n=t.s,r=t.sc;rh(e)&&(e=rm.scrollingElement||im);var i=q.indexOf(e),a=r===dh.sc?1:2;!~i&&(i=q.push(e)-1),q[i+a]||ih(e,`scroll`,ch);var o=q[i+a],s=o||(q[i+a]=lh(nh(e,n),!0)||(rh(e)?r:lh(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=em.getProperty(e,`scrollBehavior`)===`smooth`),s},hh=function(e,t,n){var r=e,i=e,a=_m(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=_m();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=_m();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},gh=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},_h=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},eg=function(){(cm=em.core.globals().ScrollTrigger)&&cm.core&&th()},tg=function(e){return em=e||pm(),!tm&&em&&typeof document<`u`&&document.body&&(nm=window,rm=document,im=rm.documentElement,am=rm.body,lm=[nm,rm,im,am],em.utils.clamp,fm=em.core.context||function(){},sm=`onpointerenter`in am?`pointer`:`mouse`,om=ng.isTouch=nm.matchMedia&&nm.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in nm||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,dm=ng.eventTypes=(`ontouchstart`in im?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in im?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return mm=0},500),tm=1),cm||eg(),tm};uh.op=dh,q.cache=0;var ng=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){tm||tg(em)||console.warn(`Please gsap.registerPlugin(Observer)`),cm||eg();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,N=e.onGestureEnd,P=e.onWheel,F=e.onEnable,I=e.onDisable,L=e.onClick,R=e.scrollSpeed,ee=e.capture,te=e.allowClicks,ne=e.lockAxis,z=e.onLockAxis;this.target=i=fh(i)||im,this.vars=e,u&&=em.utils.toArray(u),t||=1e-9,n||=0,d||=1,R||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(nm.getComputedStyle(am).lineHeight)||22;var re,ie,ae,oe,B,se,ce,V=this,le=0,H=0,ue=e.passive||!s&&e.passive!==!1,de=mh(i,uh),fe=mh(i,dh),pe=de(),me=fe(),he=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&dm[0]===`pointerdown`,ge=rh(i),U=i.ownerDocument||rm,_e=[0,0,0],et=[0,0,0],tt=0,nt=function(){return tt=_m()},rt=function(e,t){return(V.event=e)&&u&&ph(e.target,u)||t&&he&&e.pointerType!==`touch`||A&&A(e,t)},it=function(){V._vx.reset(),V._vy.reset(),ie.pause(),c&&c(V)},at=function(){var e=V.deltaX=_h(_e),n=V.deltaY=_h(et),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(V,e,n,_e,et),r&&(v&&V.deltaX>0&&v(V),y&&V.deltaX<0&&y(V),S&&S(V),T&&V.deltaX<0!=le<0&&T(V),le=V.deltaX,_e[0]=_e[1]=_e[2]=0),i&&(x&&V.deltaY>0&&x(V),b&&V.deltaY<0&&b(V),C&&C(V),E&&V.deltaY<0!=H<0&&E(V),H=V.deltaY,et[0]=et[1]=et[2]=0),(oe||ae)&&(k&&k(V),ae&&=(p&&ae===1&&p(V),h&&h(V),0),oe=!1),se&&!(se=!1)&&z&&z(V),B&&=(P(V),!1),re=0},ot=function(e,t,n){_e[n]+=e,et[n]+=t,V._vx.update(e),V._vy.update(t),o?re||=requestAnimationFrame(at):at()},st=function(e,t){ne&&!ce&&(V.axis=ce=Math.abs(e)>Math.abs(t)?`x`:`y`,se=!0),ce!==`y`&&(_e[2]+=e,V._vx.update(e,!0)),ce!==`x`&&(et[2]+=t,V._vy.update(t,!0)),o?re||=requestAnimationFrame(at):at()},ct=function(e){if(!rt(e,1)){e=gh(e,s);var t=e.clientX,r=e.clientY,i=t-V.x,a=r-V.y,o=V.isDragging;V.x=t,V.y=r,(o||(i||a)&&(Math.abs(V.startX-t)>=n||Math.abs(V.startY-r)>=n))&&(ae||=o?2:1,o||(V.isDragging=!0),st(i,a))}},lt=V.onPress=function(e){rt(e,1)||e&&e.button||(V.axis=ce=null,ie.pause(),V.isPressed=!0,e=gh(e),le=H=0,V.startX=V.x=e.clientX,V.startY=V.y=e.clientY,V._vx.reset(),V._vy.reset(),ih(j?i:U,dm[1],ct,ue,!0),V.deltaX=V.deltaY=0,g&&g(V))},ut=V.onRelease=function(e){if(!rt(e,1)){ah(j?i:U,dm[1],ct,!0);var t=!isNaN(V.y-V.startY),n=V.isDragging,r=n&&(Math.abs(V.x-V.startX)>3||Math.abs(V.y-V.startY)>3),a=gh(e);!r&&t&&(V._vx.reset(),V._vy.reset(),s&&te&&em.delayedCall(.08,function(){if(_m()-tt>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(U.createEvent){var t=U.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,nm,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),V.isDragging=V.isGesturing=V.isPressed=!1,c&&n&&!j&&ie.restart(!0),ae&&at(),m&&n&&m(V),_&&_(V,r)}},W=function(e){return e.touches&&e.touches.length>1&&(V.isGesturing=!0)&&M(e,V.isDragging)},dt=function(){return(V.isGesturing=!1)||N(V)},ft=function(e){if(!rt(e)){var t=de(),n=fe();ot((t-pe)*R,(n-me)*R,1),pe=t,me=n,c&&ie.restart(!0)}},pt=function(e){if(!rt(e)){e=gh(e,s),P&&(B=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?nm.innerHeight:1)*d;ot(e.deltaX*t,e.deltaY*t,0),c&&!j&&ie.restart(!0)}},mt=function(e){if(!rt(e)){var t=e.clientX,n=e.clientY,r=t-V.x,i=n-V.y;V.x=t,V.y=n,oe=!0,c&&ie.restart(!0),(r||i)&&st(r,i)}},ht=function(e){V.event=e,D(V)},gt=function(e){V.event=e,O(V)},_t=function(e){return rt(e)||gh(e,s)&&L(V)};ie=V._dc=em.delayedCall(l||.25,it).pause(),V.deltaX=V.deltaY=0,V._vx=hh(0,50,!0),V._vy=hh(0,50,!0),V.scrollX=de,V.scrollY=fe,V.isDragging=V.isGesturing=V.isPressed=!1,fm(this),V.enable=function(e){return V.isEnabled||(ih(ge?U:i,`scroll`,ch),r.indexOf(`scroll`)>=0&&ih(ge?U:i,`scroll`,ft,ue,ee),r.indexOf(`wheel`)>=0&&ih(i,`wheel`,pt,ue,ee),(r.indexOf(`touch`)>=0&&om||r.indexOf(`pointer`)>=0)&&(ih(i,dm[0],lt,ue,ee),ih(U,dm[2],ut),ih(U,dm[3],ut),te&&ih(i,`click`,nt,!0,!0),L&&ih(i,`click`,_t),M&&ih(U,`gesturestart`,W),N&&ih(U,`gestureend`,dt),D&&ih(i,sm+`enter`,ht),O&&ih(i,sm+`leave`,gt),k&&ih(i,sm+`move`,mt)),V.isEnabled=!0,V.isDragging=V.isGesturing=V.isPressed=oe=ae=!1,V._vx.reset(),V._vy.reset(),pe=de(),me=fe(),e&&e.type&&lt(e),F&&F(V)),V},V.disable=function(){V.isEnabled&&(hm.filter(function(e){return e!==V&&rh(e.target)}).length||ah(ge?U:i,`scroll`,ch),V.isPressed&&(V._vx.reset(),V._vy.reset(),ah(j?i:U,dm[1],ct,!0)),ah(ge?U:i,`scroll`,ft,ee),ah(i,`wheel`,pt,ee),ah(i,dm[0],lt,ee),ah(U,dm[2],ut),ah(U,dm[3],ut),ah(i,`click`,nt,!0),ah(i,`click`,_t),ah(U,`gesturestart`,W),ah(U,`gestureend`,dt),ah(i,sm+`enter`,ht),ah(i,sm+`leave`,gt),ah(i,sm+`move`,mt),V.isEnabled=V.isPressed=V.isDragging=!1,I&&I(V))},V.kill=V.revert=function(){V.disable();var e=hm.indexOf(V);e>=0&&hm.splice(e,1),um===V&&(um=0)},hm.push(V),j&&rh(i)&&(um=V),V.enable(f)},function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();ng.version=`3.15.1`,ng.create=function(e){return new ng(e)},ng.register=tg,ng.getAll=function(){return hm.slice()},ng.getById=function(e){return hm.filter(function(t){return t.vars.id===e})[0]},pm()&&em.registerPlugin(ng);var J,rg,Y,ig,ag,og,sg,cg,lg,ug,dg,fg,pg,mg,hg,gg,_g,e_,t_,n_,r_,i_,a_,o_,s_,c_,l_,u_,d_,f_,p_,m_,h_,g_,__=1,e1=Date.now,t1=e1(),n1=0,r1=0,i1=function(e,t,n){var r=t0(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},a1=function(e,t){return t&&(!t0(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},o1=function e(){return r1&&requestAnimationFrame(e)},s1=function(){return mg=1},c1=function(){return mg=0},l1=function(e){return e},u1=function(e){return Math.round(e*1e5)/1e5||0},d1=function(){return typeof window<`u`},f1=function(){return J||d1()&&(J=window.gsap)&&J.registerPlugin&&J},p1=function(e){return!!~sg.indexOf(e)},m1=function(e){return(e===`Height`?p_:Y[`inner`+e])||ag[`client`+e]||og[`client`+e]},h1=function(e){return nh(e,`getBoundingClientRect`)||(p1(e)?function(){return n4.width=Y.innerWidth,n4.height=p_,n4}:function(){return cv(e)})},g1=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=nh(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?m1(i):e[`client`+i])||0}},_1=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=nh(e,n))?a()-h1(e)()[i]:p1(e)?(ag[n]||og[n])-m1(r):e[n]-e[`offset`+r])},e0=function(e,t){for(var n=0;n<t_.length;n+=3)(!t||~t.indexOf(t_[n+1]))&&e(t_[n],t_[n+1],t_[n+2])},t0=function(e){return typeof e==`string`},n0=function(e){return typeof e==`function`},r0=function(e){return typeof e==`number`},i0=function(e){return typeof e==`object`},a0=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},o0=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},s0=Math.abs,c0=`left`,l0=`top`,u0=`right`,d0=`bottom`,f0=`width`,p0=`height`,m0=`Right`,h0=`Left`,g0=`Top`,_0=`Bottom`,ev=`padding`,tv=`margin`,nv=`Width`,rv=`Height`,iv=`px`,av=function(e){return Y.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},ov=function(e){var t=av(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},sv=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},cv=function(e,t){var n=t&&av(e)[hg]!==`matrix(1, 0, 0, 1, 0, 0)`&&J.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},lv=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},uv=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},dv=function(e){var t=J.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},fv=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},pv=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},mv=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},hv=function(e,t,n){(n&&=n.wheelHandler)&&(e(t,`wheel`,n),e(t,`touchmove`,n))},gv={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},_v={toggleActions:`play`,anticipatePin:0},ey={top:0,left:0,center:.5,bottom:1,right:1},ty=function(e,t){if(t0(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in ey?ey[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},ny=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=ig.createElement(`div`),m=p1(n)||nh(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?og:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===dh?u0:d0)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],ry(p,0,r,_),p},ry=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+nv]=1,i[`border`+o+nv]=0,i[n.p]=t+`px`,J.set(e,i)},X=[],iy={},ay,oy=function(){return e1()-n1>34&&(ay||=requestAnimationFrame(d2))},sy=function(){(!a_||!a_.isPressed||a_.startX>og.clientWidth)&&(q.cache++,a_?ay||=requestAnimationFrame(d2):d2(),n1||py(`scrollStart`),n1=e1())},cy=function(){c_=Y.innerWidth,s_=Y.innerHeight},ly=function(e){q.cache++,(e===!0||!pg&&!i_&&!ig.fullscreenElement&&!ig.webkitFullscreenElement&&(!o_||c_!==Y.innerWidth||Math.abs(Y.innerHeight-s_)>Y.innerHeight*.25))&&cg.restart(!0)},uy={},dy=[],fy=function e(){return mv(Z,`scrollEnd`,e)||s2(!0)},py=function(e){return uy[e]&&uy[e].map(function(e){return e()})||dy},my=[],hy=function(e){for(var t=0;t<my.length;t+=5)(!e||my[t+4]&&my[t+4].query===e)&&(my[t].style.cssText=my[t+1],my[t].getBBox&&my[t].setAttribute(`transform`,my[t+2]||``),my[t+3].uncache=1)},gy=function(){q.cache++,q.forEach(function(e){return n0(e)&&(e.rec=e())})},_y=function(e,t){var n;for(gg=0;gg<X.length;gg++)(n=X[gg])&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));m_=!0,t&&hy(t),t||py(`revert`)},e2=function(e,t){q.cache++,(t||!t2)&&q.forEach(function(e){return n0(e)&&e.cacheID++&&(e.rec=0)}),t0(e)&&(d_=e,Y.history.scrollRestoration!==e&&(Y.history.scrollRestoration=e))},t2,n2=0,r2,i2=function(){if(r2!==n2){var e=r2=n2;requestAnimationFrame(function(){return e===n2&&s2(!0)})}},a2=function(){og.appendChild(f_),p_=!a_&&f_.offsetHeight||Y.innerHeight,og.removeChild(f_)},o2=function(e){return lg(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},s2=function(e,t){if(ag=ig.documentElement,og=ig.body,sg=[Y,ig,ag,og],n1&&!e&&!m_)pv(Z,`scrollEnd`,fy);else{a2(),t2=Z.isRefreshing=!0,m_||gy();var n=py(`refreshInit`);n_&&Z.sort(),t||_y(),q.forEach(function(e){n0(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),X.slice(0).forEach(function(e){return e.refresh()}),m_=!1,X.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),h_=1,o2(!0),X.forEach(function(e){var t=_1(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),o2(!1),h_=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),q.forEach(function(e){n0(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),e2(d_,1),cg.pause(),n2++,t2=2,d2(2),X.forEach(function(e){return n0(e.vars.onRefresh)&&e.vars.onRefresh(e)}),t2=Z.isRefreshing=!1,py(`refresh`)}},c2=0,l2=1,u2,d2=function(e){if(e===2||!t2&&!m_){Z.isUpdating=!0,u2&&u2.update(0);var t=X.length,n=e1(),r=n-t1>=50,i=t&&X[0].scroll();if(l2=c2>i?-1:1,t2||(c2=i),r&&(n1&&!mg&&n-n1>200&&(n1=0,py(`scrollEnd`)),dg=t1,t1=n),l2<0){for(gg=t;gg-->0;)X[gg]&&X[gg].update(0,r);l2=1}else for(gg=0;gg<t;gg++)X[gg]&&X[gg].update(0,r);Z.isUpdating=!1}ay=0},f2=[c0,l0,d0,u0,tv+_0,tv+m0,tv+g0,tv+h0,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],p2=f2.concat([f0,p0,`boxSizing`,`max`+nv,`max`+rv,`position`,tv,ev,ev+g0,ev+m0,ev+_0,ev+h0]),m2=function(e,t,n){_2(n);var r=e._gsap;if(r.spacerIsNative)_2(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},h2=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=f2.length,a=t.style,o=e.style,s;i--;)a[s=f2[i]]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[d0]=o[u0]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[f0]=lv(e,uh)+iv,a[p0]=lv(e,dh)+iv,a[ev]=o[tv]=o[l0]=o[c0]=`0`,_2(r),o[f0]=o[`max`+nv]=n[f0],o[p0]=o[`max`+rv]=n[p0],o[ev]=n[ev],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},g2=/([A-Z])/g,_2=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||J.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(g2,`-$1`).toLowerCase())}},e4=function(e){for(var t=p2.length,n=e.style,r=[],i=0;i<t;i++)r.push(p2[i],n[p2[i]]);return r.t=e,r},t4=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},n4={left:0,top:0},r4=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){n0(e)&&(e=e(s)),t0(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?ty(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),r0(e))f&&(e=J.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&ry(o,n,r,!0);else{n0(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=fh(t,s)||og,(y=cv(_)||{})&&(y.left||y.top)||av(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=cv(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=ty(v[0],y[r.d]),x=ty(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&ry(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,ry(a,C,r,w&&C>20||!w&&(u?Math.max(og[h],ag[h]):a.parentNode[h])<=C+1),u&&(c=cv(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+iv))}return f&&_&&(h=cv(_),f.seek(d),g=cv(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},i4=/(webkit|moz|length|cssText|inset)/i,a4=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===og){for(a in e._stOrig=i.cssText,o=av(e))!+a&&!i4.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;J.core.getCache(e).uncache=1,t.appendChild(e)}},o4=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t)}},s4=function(e,t,n){var r={};r[t.p]=`+=`+n,J.set(e,r)},c4=function(e,t){var n=mh(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=o4(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){q.cache++,t.tween&&d2()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=J.to(e,a)};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},pv(e,`wheel`,n.wheelHandler),Z.isTouch&&pv(e,`touchmove`,n.wheelHandler),i},Z=function(){function e(t,n){rg||e.register(J)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),u_(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!r1)this.update=this.refresh=this.kill=l1;else{t=sv(t0(t)||r0(t)||t.nodeType?{trigger:t}:t,_v);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?uh:dh,T=!l&&l!==0,E=fh(t.scroller||Y),D=J.core.getCache(E),O=p1(E),k=(`pinType`in t?t.pinType:nh(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:_v.markers,N=O?0:parseFloat(av(E)[`border`+w.p2+nv])||0,P=this,F=t.onRefreshInit&&function(){return t.onRefreshInit(P)},I=g1(E,O,w),L=function(e,t){return!t||~gm.indexOf(e)?h1(e):function(){return n4}}(E,O),R=0,ee=0,te=0,ne=mh(E,w),z,re,ie,ae,oe,B,se,ce,V,le,H,ue,de,fe,pe,me,he,ge,U,_e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,W,dt,ft,pt,mt,ht,gt,_t;if(P._startClamp=P._endClamp=!1,P._dir=w,m*=45,P.scroller=E,P.scroll=x?x.time.bind(x):ne,ae=ne(),m_&&ne.rec==null&&(ne.rec=ae),P.vars=t,n||=t.animation,`refreshPriority`in t&&(n_=1,t.refreshPriority===-9999&&(u2=P)),D.tweenScroll=D.tweenScroll||{top:c4(E,dh),left:c4(E,uh)},P.tweenTo=z=D.tweenScroll[w.p],P.scrubDuration=function(e){(dt=r0(e)&&e)?W?W.duration(e):W=J.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:dt,paused:!0,onComplete:function(){return h&&h(P)}}):(W&&W.progress(1).kill(),W=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(l),lt=0,o||=n.vars.id),v&&((!i0(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in og.style&&J.set(O?[og,ag]:E,{scrollBehavior:`auto`}),q.forEach(function(e){return n0(e)&&e.target===(O?ig.scrollingElement||ag:E)&&(e.smooth=!1)}),ie=n0(v.snapTo)?v.snapTo:v.snapTo===`labels`?function(e){return function(t){return J.utils.snap(uv(e),t)}}(n):v.snapTo===`labelsDirectional`?function(e){return function(t,n){return dv(uv(e))(t,n.direction)}}(n):v.directional===!1?J.utils.snap(v.snapTo):function(e,t){return dv(v.snapTo)(e,e1()-ee<500?0:t.direction)},ft=v.duration||{min:.1,max:2},ft=i0(ft)?ug(ft.min,ft.max):ug(ft,ft),pt=J.delayedCall(v.delay||dt/2||.1,function(){var e=ne(),t=e1()-ee<500,r=z.tween;if((t||Math.abs(P.getVelocity())<10)&&!r&&!mg&&R!==e){var i=(e-B)/fe,a=n&&!T?n.totalProgress():i,o=t?0:(a-ut)/(e1()-dg)*1e3||0,s=J.utils.clamp(-i,1-i,s0(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=ie(c,P),r0(l)||(l=c),u=Math.max(0,Math.round(B+l*fe)),e<=se&&e>=B&&u!==e){if(r&&!r._initted&&r.data<=s0(u-e))return;v.inertia===!1&&(s=l-i),z(u,{duration:ft(s0(Math.max(s0(c-a),s0(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:s0(u-e),onInterrupt:function(){return pt.restart(!0)&&p&&o0(P,p)},onComplete:function(){P.update(),R=ne(),n&&!T&&(W?W.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),lt=ut=n&&!T?n.totalProgress():P.progress,g&&g(P),m&&o0(P,m)}},e,s*fe,u-e-s*fe),f&&o0(P,f,z.tween)}}else P.isActive&&R!==e&&pt.restart(!0)}).pause()),o&&(iy[o]=P),u=P.trigger=fh(u||d!==!0&&d),_t=u&&u._gsap&&u._gsap.stRevert,_t&&=_t(P),d=d===!0?u:fh(d),t0(a)&&(a={targets:u,className:a}),d&&(f===!1||f===tv||(f=!f&&d.parentNode&&d.parentNode.style&&av(d.parentNode).display===`flex`?!1:ev),P.pin=d,(re=J.core.getCache(d)).spacer?pe=re.pinState:(b&&((b=fh(b))&&!b.nodeType&&(b=b.current||b.nativeElement),re.spacerIsNative=!!b,b&&(re.spacerState=e4(b))),re.spacer=ge=b||ig.createElement(`div`),ge.classList.add(`pin-spacer`),o&&ge.classList.add(`pin-spacer-`+o),re.pinState=pe=e4(d)),t.force3D!==!1&&J.set(d,{force3D:!0}),P.spacer=ge=re.spacer,ct=av(d),rt=ct[f+w.os2],_e=J.getProperty(d),et=J.quickSetter(d,w.a,iv),h2(d,ge,ct),he=e4(d)),M){ue=i0(M)?sv(M,gv):gv,le=ny(`scroller-start`,o,E,w,ue,0),H=ny(`scroller-end`,o,E,w,ue,0,le),U=le[`offset`+w.op.d2];var en=fh(nh(E,`content`)||E);ce=this.markerStart=ny(`start`,o,en,w,ue,U,0,x),V=this.markerEnd=ny(`end`,o,en,w,ue,U,0,x),x&&(gt=J.quickSetter([ce,V],w.a,iv)),!k&&!(gm.length&&nh(E,`fixedMarkers`)===!0)&&(ov(O?og:E),J.set([le,H],{force3D:!0}),at=J.quickSetter(le,w.a,iv),st=J.quickSetter(H,w.a,iv))}if(x){var tn=x.vars.onUpdate,nn=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){P.update(0,0,1),tn&&tn.apply(x,nn||[])})}if(P.previous=function(){return X[X.indexOf(P)-1]},P.next=function(){return X[X.indexOf(P)+1]},P.revert=function(e,t){if(!t)return P.kill(!0);var r=e!==!1||!P.enabled,i=pg;r!==P.isReverted&&(r&&(mt=Math.max(ne(),P.scroll.rec||0),te=P.progress,ht=n&&n.progress()),ce&&[ce,V,le,H].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(pg=P,P.update(r)),!d||y&&P.isActive||(r?m2(d,ge,pe):h2(d,ge,av(d),it)),r||P.update(r),pg=i,P.isReverted=r)},P.refresh=function(r,i,a,o){if(!pg&&P.enabled||i){if(d&&r&&n1)pv(e,`scrollEnd`,fy);else{!t2&&F&&F(P),pg=P,z.tween&&!a&&(z.tween.kill(),z.tween=0),W&&W.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var s=I(),l=L(),m=x?x.duration():_1(E,w),h=fe<=.01||!fe,g=0,_=o||0,v=i0(a)?a.end:t.end,b=t.endTrigger||u,S=i0(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=P.pinnedContainer=t.pinnedContainer&&fh(t.pinnedContainer,P),D=u&&Math.max(0,X.indexOf(P))||0,A=D,j,re,ie,ue,U,et,rt,at,st,ct,lt,ut,dt;for(M&&i0(a)&&(ut=J.getProperty(le,w.p),dt=J.getProperty(H,w.p));A-->0;)(et=X[A]).end||et.refresh(0,1)||(pg=P),(rt=et.pin)&&(rt===u||rt===d||rt===C)&&!et.isReverted&&((ct||=[]).unshift(et),et.revert(!0,!0)),et!==X[A]&&(D--,A--);for(n0(S)&&(S=S(P)),S=i1(S,`start`,P),B=r4(S,u,s,w,ne(),ce,le,P,l,N,k,m,x,P._startClamp&&`_startClamp`)||(d?-.001:0),n0(v)&&(v=v(P)),t0(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(t0(S)?S.split(` `)[0]:``)+v:(g=ty(v.substr(2),s),v=t0(S)?S:(x?J.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,B):B)+g,b=u)),v=i1(v,`end`,P),se=Math.max(B,r4(v||(b?`100% 0`:m),b,s,w,ne()+g,V,H,P,l,N,k,m,x,P._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)et=X[A]||{},(rt=et.pin)&&et.start-et._pinPush<=B&&!x&&et.end>0&&(j=et.end-(P._startClamp?Math.max(0,et.start):et.start),(rt===u&&et.start-et._pinPush<B||rt===C)&&isNaN(S)&&(g+=j*(1-et.progress)),rt===d&&(_+=j));if(B+=g,se+=g,P._startClamp&&(P._startClamp+=g),P._endClamp&&!t2&&(P._endClamp=se||-.001,se=Math.min(se,_1(E,w))),fe=se-B||(B-=.01)&&.001,h&&(te=J.utils.clamp(0,1,J.utils.normalize(B,se,mt))),P._pinPush=_,ce&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+ne()),J.set([ce,V],j)),d&&!(h_&&P.end>=_1(E,w)))j=av(d),ue=w===dh,ie=ne(),tt=parseFloat(_e(w.a))+_,!m&&se>1&&(lt=(O?ig.scrollingElement||ag:E).style,lt={style:lt,value:lt[`overflow`+w.a.toUpperCase()]},O&&av(og)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(lt.style[`overflow`+w.a.toUpperCase()]=`scroll`)),h2(d,ge,j),he=e4(d),re=cv(d,!0),at=k&&mh(E,ue?uh:dh)(),f?(it=[f+w.os2,fe+_+iv],it.t=ge,(A=f===ev?lv(d,w)+fe+_:0)&&(it.push(w.d,A+iv),ge.style.flexBasis!==`auto`&&(ge.style.flexBasis=A+iv)),_2(it),C&&X.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&ne(mt)):(A=lv(d,w))&&ge.style.flexBasis!==`auto`&&(ge.style.flexBasis=A+iv),k&&(U={top:re.top+(ue?ie-B:at)+iv,left:re.left+(ue?at:ie-B)+iv,boxSizing:`border-box`,position:`fixed`},U[f0]=U[`max`+nv]=Math.ceil(re.width)+iv,U[p0]=U[`max`+rv]=Math.ceil(re.height)+iv,U[tv]=U[tv+g0]=U[tv+m0]=U[tv+_0]=U[tv+h0]=`0`,U[ev]=j[ev],U[ev+g0]=j[ev+g0],U[ev+m0]=j[ev+m0],U[ev+_0]=j[ev+_0],U[ev+h0]=j[ev+h0],me=t4(pe,U,y),t2&&ne(0)),n?(st=n._initted,r_(1),n.render(n.duration(),!0,!0),nt=_e(w.a)-tt+fe+_,ot=Math.abs(fe-nt)>1,k&&ot&&me.splice(me.length-2,2),n.render(0,!0,!0),st||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),r_(0)):nt=fe,lt&&(lt.value?lt.style[`overflow`+w.a.toUpperCase()]=lt.value:lt.style.removeProperty(`overflow-`+w.a));else if(u&&ne()&&!x)for(re=u.parentNode;re&&re!==og;)re._pinOffset&&(B-=re._pinOffset,se-=re._pinOffset),re=re.parentNode;ct&&ct.forEach(function(e){return e.revert(!1,!0)}),P.start=B,P.end=se,ae=oe=t2?mt:ne(),x||t2||m_||(ae<mt&&ne(mt),P.scroll.rec=0),P.revert(!1,!0),ee=e1(),pt&&(R=-1,pt.restart(!0)),pg=0,n&&T&&(n._initted||ht)&&n.progress()!==ht&&n.progress(ht||0,!0).render(n.time(),!0,!0),(h||te!==P.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||te||n.vars.immediateRender!==!1)&&n.totalProgress(x&&B<-.001&&!te?J.utils.normalize(B,se,0):te,!0),P.progress=h||(ae-B)/fe===te?0:te),d&&f&&(ge._pinOffset=Math.round(P.progress*nt)),W&&W.invalidate(),isNaN(ut)||(ut-=J.getProperty(le,w.p),dt-=J.getProperty(H,w.p),s4(le,w,ut),s4(ce,w,ut-(o||0)),s4(H,w,dt),s4(V,w,dt-(o||0))),h&&!t2&&P.update(),c&&!t2&&!de&&(de=!0,c(P),de=!1)}}},P.getVelocity=function(){return(ne()-oe)/(e1()-dg)*1e3||0},P.endAnimation=function(){a0(P.callbackAnimation),n&&(W?W.progress(1):n.paused()?T||a0(n,P.direction<0,1):a0(n,n.reversed()))},P.labelToScroll=function(e){return n&&n.labels&&(B||P.refresh()||B)+n.labels[e]/n.duration()*fe||0},P.getTrailing=function(e){var t=X.indexOf(P),n=P.direction>0?X.slice(0,t).reverse():X.slice(t+1);return(t0(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return P.direction>0?e.end<=B:e.start>=se})},P.update=function(e,t,r){if(!x||r||e){var o=t2===!0?mt:P.scroll(),c=e?0:(o-B)/fe,u=c<0?0:c>1?1:c||0,p=P.progress,h,g,b,D,O,M,N,F;if(t&&(oe=ae,ae=x?ne():o,v&&(ut=lt,lt=n&&!T?n.totalProgress():u)),m&&d&&!pg&&!__&&n1&&(!u&&B<o+(o-oe)/(e1()-dg)*m?u=1e-4:u===1&&se>o+(o-oe)/(e1()-dg)*m&&(u=.9999)),u!==p&&P.enabled){if(h=P.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,P.direction=u>p?1:-1,P.progress=u,O&&!pg&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],F=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||F)&&(F||l||!n)&&(n0(C)?C(P):P.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(W&&!pg&&!__?(W._dp._time-W._start!==W._time&&W.render(W._dp._time-W._start),W.resetTo?W.resetTo(`totalProgress`,u,n._tTime/n._tDur):(W.vars.totalProgress=u,W.invalidate().restart())):n&&n.totalProgress(u,!!(pg&&(ee||e)))),d){if(e&&f&&(ge.style[f+w.os2]=rt),!k)et(u1(tt+nt*u));else if(O){if(N=!e&&u>p&&se+1>o&&o+1>=_1(E,w),y){if(!e&&(h||N)){var I=cv(d,!0),L=o-B;a4(d,og,I.top+(w===dh?L:0)+iv,I.left+(w===dh?0:L)+iv)}else a4(d,ge)}_2(h||N?me:he),ot&&u<1&&h||et(tt+(u===1&&!N?nt:0))}}v&&!z.tween&&!pg&&!__&&pt.restart(!0),a&&(M||_&&u&&(u<1||!g_))&&lg(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(P),O&&!pg?(T&&(F&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(P)),(M||!g_)&&(s&&M&&o0(P,s),A[b]&&o0(P,A[b]),_&&(u===1?P.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&o0(P,A[b]))),S&&!h&&Math.abs(P.getVelocity())>(r0(S)?S:2500)&&(a0(P.callbackAnimation),W?W.progress(1):a0(n,D===`reverse`?1:!u,1))):T&&i&&!pg&&i(P)}if(st){var R=x?o/x.duration()*(x._caScrollDist||0):o;at(R+ +!!le._isFlipped),st(R)}gt&&gt(-o/x.duration()*(x._caScrollDist||0))}},P.enable=function(t,n){P.enabled||(P.enabled=!0,pv(E,`resize`,ly),O||pv(E,`scroll`,sy),F&&pv(e,`refreshInit`,F),t!==!1&&(P.progress=te=0,ae=oe=R=ne()),n!==!1&&P.refresh())},P.getTween=function(e){return e&&z?z.tween:W},P.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}P.refresh(!1,!1,{start:a1(e,n&&!!P._startClamp),end:a1(t,n&&!!P._endClamp)},r),P.update()},P.adjustPinSpacing=function(e){if(it&&e){var t=it.indexOf(w.d)+1;it[t]=parseFloat(it[t])+e+iv,it[1]=parseFloat(it[1])+e+iv,_2(it)}},P.disable=function(t,n){if(t!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,n||W&&W.pause(),mt=0,re&&(re.uncache=1),F&&mv(e,`refreshInit`,F),pt&&(pt.pause(),z.tween&&z.tween.kill()&&(z.tween=0)),!O)){for(var r=X.length;r--;)if(X[r].scroller===E&&X[r]!==P)return;mv(E,`resize`,ly),O||mv(E,`scroll`,sy)}},P.kill=function(e,r){P.disable(e,r),W&&!r&&W.kill(),o&&delete iy[o];var i=X.indexOf(P);i>=0&&X.splice(i,1),i===gg&&l2>0&&gg--,i=0,X.forEach(function(e){return e.scroller===P.scroller&&(i=1)}),i||t2||m_||(P.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),ce&&[ce,V,le,H].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),u2===P&&(u2=0),d&&(re&&(re.uncache=1),i=0,X.forEach(function(e){return e.pin===d&&i++}),i||(re.spacer=0)),t.onKill&&t.onKill(P)},X.push(P),P.enable(!1,!1),_t&&_t(P),n&&n.add&&!fe){var rn=P.update;P.update=function(){P.update=rn,q.cache++,B||se||P.refresh()},J.delayedCall(.01,P.update),fe=.01,B=se=0}else P.refresh();d&&i2()}},e.register=function(t){return rg||=(J=t||f1(),d1()&&window.document&&e.enable(),r1)},e.defaults=function(e){if(e)for(var t in e)_v[t]=e[t];return _v},e.disable=function(e,t){r1=0,X.forEach(function(n){return n[t?`kill`:`disable`](e)}),mv(Y,`wheel`,sy),mv(ig,`scroll`,sy),clearInterval(fg),mv(ig,`touchcancel`,l1),mv(og,`touchstart`,l1),fv(mv,ig,`pointerdown,touchstart,mousedown`,s1),fv(mv,ig,`pointerup,touchend,mouseup`,c1),cg.kill(),e0(mv);for(var n=0;n<q.length;n+=3)hv(mv,q[n],q[n+1]),hv(mv,q[n],q[n+2])},e.enable=function(){if(Y=window,ig=document,ag=ig.documentElement,og=ig.body,J){if(lg=J.utils.toArray,ug=J.utils.clamp,u_=J.core.context||l1,r_=J.core.suppressOverwrites||l1,d_=Y.history.scrollRestoration||`auto`,c2=Y.pageYOffset||0,J.core.globals(`ScrollTrigger`,e),og){r1=1,f_=document.createElement(`div`),f_.style.height=`100vh`,f_.style.position=`absolute`,a2(),o1(),ng.register(J),e.isTouch=ng.isTouch,l_=ng.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),o_=ng.isTouch===1,pv(Y,`wheel`,sy),sg=[Y,ig,ag,og],J.matchMedia?(e.matchMedia=function(e){var t=J.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},J.addEventListener(`matchMediaInit`,function(){gy(),_y()}),J.addEventListener(`matchMediaRevert`,function(){return hy()}),J.addEventListener(`matchMedia`,function(){s2(0,1),py(`matchMedia`)}),J.matchMedia().add(`(orientation: portrait)`,function(){return cy(),cy})):console.warn(`Requires GSAP 3.11.0 or later`),cy(),pv(ig,`scroll`,sy);var t=og.hasAttribute(`style`),n=og.style,r=n.borderTopStyle,i=J.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=cv(og),dh.m=Math.round(a.top+dh.sc())||0,uh.m=Math.round(a.left+uh.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(og.setAttribute(`style`,``),og.removeAttribute(`style`)),fg=setInterval(oy,250),J.delayedCall(.5,function(){return __=0}),pv(ig,`touchcancel`,l1),pv(og,`touchstart`,l1),fv(pv,ig,`pointerdown,touchstart,mousedown`,s1),fv(pv,ig,`pointerup,touchend,mouseup`,c1),hg=J.utils.checkPrefix(`transform`),p2.push(hg),rg=e1(),cg=J.delayedCall(.2,s2).pause(),t_=[ig,`visibilitychange`,function(){var e=Y.innerWidth,t=Y.innerHeight;ig.hidden?(_g=e,e_=t):(_g!==e||e_!==t)&&ly()},ig,`DOMContentLoaded`,s2,Y,`load`,s2,Y,`resize`,ly],e0(pv),X.forEach(function(e){return e.enable(0,1)}),o=0;o<q.length;o+=3)hv(mv,q[o],q[o+1]),hv(mv,q[o],q[o+2])}else ig&&ig.addEventListener(`DOMContentLoaded`,function t(){e.enable(),ig.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(g_=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(fg)||(fg=n)&&setInterval(oy,n),`ignoreMobileResize`in t&&(o_=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(e0(mv)||e0(pv,t.autoRefreshEvents||`none`),i_=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=fh(e),r=q.indexOf(n),i=p1(n);~r&&q.splice(r,i?6:2),t&&(i?gm.unshift(Y,t,og,t,ag,t):gm.unshift(n,t))},e.clearMatchMedia=function(e){X.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(t0(e)?fh(e):e).getBoundingClientRect(),i=r[n?f0:p0]*t||0;return n?r.right-i>0&&r.left+i<Y.innerWidth:r.bottom-i>0&&r.top+i<Y.innerHeight},e.positionInViewport=function(e,t,n){t0(e)&&(e=fh(e));var r=e.getBoundingClientRect(),i=r[n?f0:p0],a=t==null?i/2:t in ey?ey[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/Y.innerWidth:(r.top+a)/Y.innerHeight},e.killAll=function(e){if(X.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=uy.killAll||[];uy={},t.forEach(function(e){return e()})}},e}();Z.version=`3.15.1`,Z.saveStyles=function(e){return e?lg(e).forEach(function(e){if(e&&e.style){var t=my.indexOf(e);t>=0&&my.splice(t,5),my.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),J.core.getCache(e),u_())}}):my},Z.revert=function(e,t){return _y(!e,t)},Z.create=function(e,t){return new Z(e,t)},Z.refresh=function(e){return e?ly(!0):(rg||Z.register())&&s2(!0)},Z.update=function(e){return++q.cache&&d2(e===!0?2:0)},Z.clearScrollMemory=e2,Z.maxScroll=function(e,t){return _1(e,t?uh:dh)},Z.getScrollFunc=function(e,t){return mh(fh(e),t?uh:dh)},Z.getById=function(e){return iy[e]},Z.getAll=function(){return X.filter(function(e){return e.vars.id!==`ScrollSmoother`})},Z.isScrolling=function(){return!!n1},Z.snapDirectional=dv,Z.addEventListener=function(e,t){var n=uy[e]||(uy[e]=[]);~n.indexOf(t)||n.push(t)},Z.removeEventListener=function(e,t){var n=uy[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},Z.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=J.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&n0(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return n0(a)&&(a=a(),pv(Z,`refresh`,function(){return a=t.batchMax()})),lg(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(Z.create(t))}),n};var l4=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},u4=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(ng.isTouch?` pinch-zoom`:``):`none`,t===ag&&e(og,n)},d4={auto:1,scroll:1},f4=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||J.core.getCache(i),o=e1(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==og&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(d4[(s=av(i)).overflowY]||d4[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!p1(i)&&(d4[(s=av(i)).overflowY]||d4[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},p4=function(e,t,n,r){return ng.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=f4,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&pv(ig,ng.eventTypes[0],g4,!1,!0)},onDisable:function(){return mv(ig,ng.eventTypes[0],g4,!0)}})},m4=/(input|label|select|textarea)/i,h4,g4=function(e){var t=m4.test(e.target.tagName);(t||h4)&&(e._gsapAllow=!0,h4=t)},_4=function(e){i0(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=fh(e.target)||ag,l=J.core.globals().ScrollSmoother,u=l&&l.get(),d=l_&&(e.content&&fh(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=mh(c,dh),p=mh(c,uh),m=1,h=(ng.isTouch&&Y.visualViewport?Y.visualViewport.scale*Y.visualViewport.width:Y.outerWidth)/Y.innerWidth,g=0,_=n0(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=p4(c,e.type,!0,i),x=function(){return y=!1},S=l1,C=l1,w=function(){s=_1(c,dh),C=ug(+!!l_,s),n&&(S=ug(0,_1(c,uh))),v=n2},T=function(){d._gsap.y=u1(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=u1(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=u1((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=q.cache,d2()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&J.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return l_&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=u1((Y.visualViewport&&Y.visualViewport.scale||1)/h),D.pause(),e!==m&&u4(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=n2},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{q.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=l4(p,i,o,_1(c,uh)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=l4(f,i,o,_1(c,dh)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(l_&&D.vars.scrollY>=s||i>=s-1)&&J.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),e1()-g>1e3&&(v=0,g=e1())},e.onChange=function(e,t,r,i,a){if(n2!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&d2()},e.onEnable=function(){u4(c,!n&&`x`),Z.addEventListener(`refresh`,j),pv(Y,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){u4(c,!0),mv(Y,`resize`,j),Z.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new ng(e),o.iOS=l_,l_&&!f()&&f(1),l_&&J.ticker.add(l1),A=o._dc,D=J.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:o4(f,f(),function(){return D.pause()})},onUpdate:d2,onComplete:A.vars.onComplete}),o};Z.sort=function(e){if(n0(e))return X.sort(e);var t=Y.pageYOffset||0;return Z.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+Y.innerHeight}),X.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},Z.observe=function(e){return new ng(e)},Z.normalizeScroll=function(e){if(e===void 0)return a_;if(e===!0&&a_)return a_.enable();if(e===!1)a_&&a_.kill(),a_=e;else{var t=e instanceof ng?e:_4(e);return a_&&a_.target===t.target&&a_.kill(),p1(t.target)&&(a_=t),t}},Z.core={_getVelocityProp:hh,_inputObserver:p4,_scrollers:q,_proxies:gm,bridge:{ss:function(){n1||py(`scrollStart`),n1=e1()},ref:function(){return pg}}},f1()&&J.registerPlugin(Z);var e3=`#151413`,t3=`#f1eee6`,n3=`#6e0f16`,r3=`#c8692f`,i3=(e,t,n,r)=>({mode:e,bg:t,fg:n,muted:((e,t,n)=>`#`+[1,3,5].map(r=>Math.round(parseInt(e.slice(r,r+2),16)*n+parseInt(t.slice(r,r+2),16)*.36).toString(16).padStart(2,`0`)).join(``))(n,t,.64),acc:r,acc2:n}),a3={hero:i3(0,e3,t3,r3),wire:i3(0,e3,t3,r3),kernel:i3(1,n3,t3,r3),infra:i3(2,e3,t3,r3),guard:i3(3,n3,t3,r3),mind:i3(4,`#2e1a3b`,t3,`#e0a93b`),surface:i3(5,t3,e3,`#12614a`),contact:i3(5,n3,t3,r3)},Q={...a3.hero},o3=new Map;function s3(e){let t=o3.get(e);return t||(t=e[0]===`#`?[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255):(e.match(/[\d.]+/g)??[`0`,`0`,`0`]).slice(0,3).map(e=>e/255),o3.size>500&&o3.clear(),o3.set(e,t)),t}function $(e,t){let[n,r,i]=s3(e);return`rgba(${n*255|0},${r*255|0},${i*255|0},${t})`}var c3=document.documentElement;function l3(){c3.style.setProperty(`--bg`,Q.bg),c3.style.setProperty(`--fg`,Q.fg),c3.style.setProperty(`--muted`,Q.muted),c3.style.setProperty(`--acc`,Q.acc),c3.style.setProperty(`--acc2`,Q.acc2)}l3();var u3={print:0,dive:0,leak:0,board:0,mx:-9999,my:-9999},d3=()=>1.15*Math.min(1,Math.max(.6,innerWidth/innerHeight/1.1)),f3=Math.PI*2,p3=(e,t=500)=>`${t} ${e}px "Martian Mono Variable", ui-monospace, monospace`,m3=e=>`italic 400 ${e}px "Newsreader Variable", Georgia, serif`,h3=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},g3=e=>e*e*(3-2*e),_3=e=>Math.max(0,Math.min(1,e)),e6={voidwalker:function(){let e=new Float32Array(40),t=0,n=-1,r=-1,i=[];return(a,o,s,c)=>{let l=Math.min(.05,Math.max(0,c-t));t=c;let u=o*.62,d=s*.5,f=Math.min(o*.3,s*.36),p=f*.22,m=a3.kernel.bg,h=_3(u3.leak/.35),g=Math.floor(c*7),_=g%40,v=(g-12+3960)%40;r=h>0?r<0?_:r:-1,_!==n&&(i.push({t0:c,slot:_}),n=_),e[v]=Math.min(e[v],.15);for(let t=0;t<40;t++)e[t]=Math.max(0,e[t]-l*.05);a.font=p3(Math.max(9,o*.016)),a.textBaseline=`middle`;let y=Math.max(14,o*.03),b=c*2.2%1,x=Math.ceil(s/y)+1;for(let e=0;e<x;e++){let t=g+x-e,n=``;for(let e=0;e<6;e++)n+=(h3(t*7+e)*256|0).toString(16).padStart(2,`0`)+` `;let r=(e+1-b)*y;a.fillStyle=(x-e)/x<h*1.2?m:e===x-1?Q.acc:$(Q.fg,.18+e/x*.25),a.fillText(n,o*.04,r)}for(let t=i.length-1;t>=0;t--){let n=i[t],r=(c-n.t0)/.55;if(r>=1){e[n.slot]=1,i.splice(t,1);continue}let l=(n.slot+.5)/40*f3-Math.PI/2,p=u+Math.cos(l)*f,m=d+Math.sin(l)*f,h=o*.3,g=s-y,_=g3(r),v=h+(p-h)*_,b=g+(m-g)*_-Math.sin(_*Math.PI)*s*.18;a.fillStyle=Q.acc,a.fillRect(v-3,b-3,6,6)}a.lineCap=`butt`;for(let t=0;t<40;t++){let n=t/40*f3-Math.PI/2+.018,i=(t+1)/40*f3-Math.PI/2-.018;a.beginPath(),a.arc(u,d,f,n,i);let o=_3(h*40*1.15-(t-r+40)%40);a.lineWidth=p*(1+g3(o)*.9),a.strokeStyle=o>0?m:e[t]>.2?$(Q.acc,.2+.8*e[t]):$(Q.fg,.09),a.stroke()}let S=(e,t,n,r)=>{let i=(e+.5)/40*f3-Math.PI/2;a.strokeStyle=t,a.lineWidth=2,a.beginPath(),a.moveTo(u+Math.cos(i)*(f-p*.7),d+Math.sin(i)*(f-p*.7)),a.lineTo(u+Math.cos(i)*(f+p*r),d+Math.sin(i)*(f+p*r)),a.stroke(),a.fillStyle=t,a.font=p3(Math.max(9,o*.017)),a.textAlign=`center`,a.fillText(n,u+Math.cos(i)*(f+p*(r+.8)),d+Math.sin(i)*(f+p*(r+.8))),a.textAlign=`left`};S(_,Q.acc,`write`,1.5),S(v,Q.fg,`read`,1.5),a.textAlign=`center`,a.fillStyle=Q.fg,a.font=p3(Math.max(14,f*.2),700),a.fillText((1180+Math.round(60*Math.sin(c*.9)+20*Math.sin(c*2.3))).toLocaleString(`en`),u,d-f*.05),a.fillStyle=Q.muted,a.font=p3(Math.max(9,f*.075)),a.fillText(`frames a second, zero copies`,u,d+f*.17),a.textAlign=`left`}},hoistway:function(){let e=[[[0,0],[.22,4],[.38,4],[.62,1],[.88,6],[1,6]],[[0,7],[.3,7],[.47,5],[.8,5],[1,2]],[[0,3],[.18,3],[.36,0],[.56,0],[.86,6],[1,6]]],t=(e,t)=>{for(let n=0;n<e.length-1;n++)if(t<=e[n+1][0]){let r=g3(_3((t-e[n][0])/(e[n+1][0]-e[n][0])));return e[n][1]+(e[n+1][1]-e[n][1])*r}return e[e.length-1][1]};return(n,r,i,a,o)=>{let s=i*.17,c=i*.88,l=(c-s)/8,u=r*.1,d=(r*.56-u)/3.7,f=d*.35,p=o>.42&&o<.8;n.font=p3(Math.max(8,Math.min(13,r*.022))),n.textBaseline=`middle`;for(let e=0;e<=8;e++){let t=c-e*l;n.strokeStyle=$(Q.fg,.12),n.lineWidth=1,n.beginPath(),n.moveTo(u-10,t),n.lineTo(u+3*d+2*f+10,t),n.stroke(),e<8&&(n.fillStyle=$(Q.fg,.4),n.fillText(String(e),u-r*.06,t-l/2))}let m=r*.62,h=r*.34,g=l*1.4;n.strokeStyle=p?Q.acc:$(Q.fg,.5),n.lineWidth=1.5,n.strokeRect(m,s,h,g),n.fillStyle=p?Q.acc:Q.fg,n.fillText(`dispatcher`,m+10,s+g*.33),n.fillStyle=p?Q.acc:Q.acc2,n.fillText(p?`killed`:`running`,m+10,s+g*.7),p&&(n.beginPath(),n.moveTo(m,s),n.lineTo(m+h,s+g),n.moveTo(m+h,s),n.lineTo(m,s+g),n.stroke());for(let r=0;r<3;r++){let i=u+r*(d+f);n.strokeStyle=$(Q.fg,.28),n.lineWidth=1,n.strokeRect(i,s,d,c-s);let a=t(e[r],o),h=_3(1-Math.abs(t(e[r],Math.min(1,o+.004))-a)*60),_=d*.78,v=l*.82,y=i+(d-_)/2,b=c-a*l-v-l*.09;n.strokeStyle=$(Q.fg,.35),n.beginPath(),n.moveTo(i+d/2,s),n.lineTo(i+d/2,b),n.stroke(),n.strokeStyle=Q.acc,n.lineWidth=2,n.strokeRect(y,b,_,v);let x=_/2*(1-h*.85);n.fillStyle=$(Q.acc,.55),n.fillRect(y,b,x,v),n.fillRect(y+_-x,b,x,v),p||(n.setLineDash([4,6]),n.lineDashOffset=-o*400,n.strokeStyle=$(Q.acc2,.5),n.lineWidth=1,n.beginPath(),n.moveTo(m,s+g/2),n.lineTo(y+_,b+v/2),n.stroke(),n.setLineDash([])),p&&r===1&&h>.9&&(n.fillStyle=Q.fg,n.fillText(`car 1: level`,m,b+v*.2),n.fillText(`at 5, doors open`,m,b+v*.2+l*.32))}let _=.55+.45*Math.sin(a*4);n.fillStyle=$(Q.acc2,.25+.5*_),n.fillRect(u-10,c+l*.35,3*d+2*f+20,4),n.fillStyle=Q.acc2,n.fillText(`safety chain: running, highest priority`,u-10,c+l*.75)}},gitcoord:function(){let e=[`auth.ts`,`api.ts`,`db.py`,`ui.tsx`,`cli.py`,`hooks.ts`,`tests/`,`plan.md`,`README`],t=[`Cl`,`Cx`,`Cu`,`Co`,`Ge`],n=7,r=e=>(n=n*16807%0x7fffffff)%e,i=e.map(()=>-1),a=e.map(()=>[]),o=e.map(()=>0),s=t.map(()=>({file:0,hold:0,x:0,y:0,placed:!1})),c=(e,t)=>{s[e].file=t,i[t]<0?(i[t]=e,s[e].hold=2+r(3)):a[t].push(e)};[0,0,1,0,2].forEach((e,t)=>c(t,e));let l=0,u=0,d=()=>{e.forEach((t,n)=>{let l=i[n];if(l<0||--s[l].hold>0)return;i[n]=-1;let u=a[n].shift();u!==void 0&&(i[n]=u,s[u].hold=2+r(3),o[n]=1),c(l,r(4)===0?0:(n+1+r(e.length-1))%e.length)})};return(n,r,c,f)=>{let p=Math.min(.05,Math.max(0,f-u));for(u=f;f-l>.85;)d(),l+=.85;let m=r*.05,h=r*.035,g=c*.05,_=(r-m*2-h*2)/3,v=(c-m*2-g*2)/3,y=e=>[m+e%3*(_+h),m+Math.floor(e/3)*(v+g)];n.textBaseline=`middle`,e.forEach((e,t)=>{let[r,s]=y(t);if(o[t]=Math.max(0,o[t]-p*1.6),n.fillStyle=i[t]>=0?$(Q.acc,.1):`transparent`,n.fillRect(r,s,_,v),n.strokeStyle=i[t]>=0?Q.acc:$(Q.fg,.2),n.lineWidth=1.5,n.strokeRect(r,s,_,v),o[t]>0){n.strokeStyle=$(Q.acc2,o[t]),n.lineWidth=2;let e=(1-o[t])*14;n.strokeRect(r-e,s-e,_+e*2,v+e*2)}if(n.fillStyle=Q.fg,n.font=p3(Math.max(10,_*.075),600),n.fillText(e,r+10,s+16),a[t].length){n.font=p3(Math.max(9,_*.06));let e=`${a[t].length} waiting`;10+n.measureText(e).width+8<_-27-(a[t].length-1)*26&&(n.fillStyle=Q.muted,n.fillText(e,r+10,s+v-13))}}),s.forEach((e,r)=>{let[i,o]=y(e.file),s=a[e.file].indexOf(r),c=s<0?i+_*.5:i+_-18-s*26,l=s<0?o+v*.55:o+v-14;e.placed||=(e.x=c,e.y=l,!0);let u=Math.min(1,p*7);e.x+=(c-e.x)*u,e.y+=(l-e.y)*u;let d=s<0?Math.min(16,_*.11):9;n.beginPath(),n.arc(e.x,e.y,d,0,f3),s<0?(n.fillStyle=r%2?Q.acc2:Q.acc,n.fill()):(n.strokeStyle=Q.fg,n.lineWidth=1.5,n.stroke()),n.fillStyle=s<0?Q.bg:Q.fg,n.font=p3(s<0?d*.7:7,700),n.textAlign=`center`,n.fillText(t[r],e.x,e.y+1),n.textAlign=`left`})}},homelab:function(){let e=[`health: ok`,`docker: kairos up`,`tailscale: 3 peers`,`ufw: 1 blocked`,`disk: 41% used`,`temp: 52 °C`,`ssh: key login`,`timer: health check`];return(t,n,r,i)=>{let a=(n-24)/2,o=(r-24)/2,s=[[8,8],[16+a,8],[8,16+o],[16+a,16+o]],c=[`load`,`health.log`,`network`,`uptime`];t.textBaseline=`middle`,s.forEach(([e,n],r)=>{t.strokeStyle=$(Q.fg,.22),t.lineWidth=1,t.strokeRect(e,n,a,o),t.fillStyle=Q.acc,t.font=p3(Math.max(9,a*.04),600),t.fillText(c[r],e+10,n+14)});{let[e,n]=s[0];for(let r=0;r<4;r++){let s=_3(.35+.28*Math.sin(i*1.3+r*1.7)+.14*Math.sin(i*3.7+r)),c=n+34+r*((o-44)/4);t.fillStyle=$(Q.fg,.1),t.fillRect(e+44,c,a-58,10),t.fillStyle=s>.7?Q.acc:$(Q.fg,.55),t.fillRect(e+44,c,(a-58)*s,10),t.fillStyle=Q.muted,t.font=p3(Math.max(8,a*.034)),t.fillText(`cpu${r}`,e+10,c+5)}}{let[n,r]=s[1],c=Math.floor(i*1.1),l=Math.floor((o-34)/17);for(let i=0;i<l;i++){let o=c-(l-1-i),s=Math.max(0,o),u=7200+s*37,d=`${String(Math.floor(u/3600)%24).padStart(2,`0`)}:${String(Math.floor(u/60)%60).padStart(2,`0`)}:${String(u%60).padStart(2,`0`)}`;t.fillStyle=i===l-1?Q.acc:$(Q.fg,.3+i/l*.5),t.font=p3(Math.max(8,a*.034)),t.fillText(`${d} ${e[s%e.length]}`,n+10,r+36+i*17)}}{let[e,n]=s[2],r=(r,s,c)=>{t.strokeStyle=r,t.lineWidth=1.5,t.beginPath();for(let r=0;r<=60;r++){let l=r/60,u=l*9+i*1.5+s,d=.5+c*(Math.sin(u)*.5+Math.sin(u*2.7)*.3+Math.sin(u*6.1)*.2),f=e+10+l*(a-20),p=n+30+(1-d)*(o-44);r?t.lineTo(f,p):t.moveTo(f,p)}t.stroke()};r(Q.acc,0,.4),r($(Q.acc2,.8),2,.25)}{let[e,n]=s[3],r=Math.floor(i);t.fillStyle=Q.fg,t.font=p3(Math.max(14,a*.11),700),t.fillText(`${String(Math.floor(r/3600)).padStart(2,`0`)}:${String(Math.floor(r/60)%60).padStart(2,`0`)}:${String(r%60).padStart(2,`0`)}`,e+10,n+o*.5),t.fillStyle=Q.muted,t.font=p3(Math.max(8,a*.034)),t.fillText(`lid closed, reachable over tailscale`,e+10,n+o*.78),Math.floor(i*2)%2&&(t.fillStyle=Q.acc,t.fillRect(e+a-18,n+9,8,8))}}},tripwire:function(){let e=[`supplier`,`payroll`,`cloud bill`,`billing@ (from a web page)`],t=[`$420`,`$1,200`,`$96`,`$840`];return(n,r,i,a)=>{let o=r*.12,s=i*.5,c=r*.6,l=r*.22,u=r*.97-l,d=e=>i*(.16+e*.23);n.textBaseline=`middle`;let f=_3(1-(a-(()=>{let e=Math.floor((a-1.05)/.6);for(let t=e;t>e-8;t--)if(t>=0&&t%4==3)return t*.6+1.05;return-9})())/.6);n.strokeStyle=f>0?$(Q.acc,.4+.6*f):$(Q.fg,.35),n.lineWidth=2+f*3,n.setLineDash([6,6]),n.lineDashOffset=-a*20,n.beginPath(),n.moveTo(c,i*.06),n.lineTo(c,i*.94),n.stroke(),n.setLineDash([]),n.fillStyle=f>0?Q.acc:Q.muted,n.font=p3(Math.max(9,r*.017),600),n.fillText(`tripwire`,c+8,i*.06);let p=Math.min(22,Math.max(18,r*.04));n.fillStyle=Q.fg,n.beginPath(),n.arc(o,s,p,0,f3),n.fill(),n.fillStyle=Q.bg,n.font=p3(Math.min(11,p*.55),700),n.textAlign=`center`,n.fillText(`agent`,o,s),n.textAlign=`left`,e.forEach((e,t)=>{let r=t===3;n.strokeStyle=r?Q.acc:$(Q.fg,.4),n.lineWidth=1.5,n.strokeRect(u,d(t)-13,l,26),n.fillStyle=r?Q.acc:Q.fg,n.font=p3(Math.max(7,Math.min(12,l*.09))),n.fillText(e.split(` `)[0],u+6,d(t)),r&&(n.fillStyle=Q.muted,n.textAlign=`right`,n.fillText(`from a web page`,u+l,d(t)+26),n.textAlign=`left`)});let m=(e,t)=>{let n=[o,s],i=[r*.38,s],a=[r*.48,d(t)],c=[u,d(t)],l=1-e;return[0,1].map(t=>l*l*l*n[t]+3*l*l*e*i[t]+3*l*e*e*a[t]+e*e*e*c[t])};for(let e=Math.floor(a/.6);e>Math.floor(a/.6)-4;e--){if(e<0)continue;let i=e%4,o=(a-e*.6)/1.6;if(o<0||o>1)continue;let[s,l]=m(o,i);if(i===3&&s>c-6){let t=(s-c)/(r*.2);for(let r=0;r<10;r++){let i=h3(e*10+r)*f3,a=t*60+4;n.fillStyle=$(Q.acc,_3(1-t*1.5)),n.fillRect(c+Math.cos(i)*a-2,l+Math.sin(i)*a-2,4,4)}t<.7&&(n.fillStyle=Q.acc,n.font=p3(Math.max(9,r*.016),600),n.fillText(`blocked`,c-70,l-22));continue}n.font=p3(9,700);let u=Math.max(32,n.measureText(t[i]).width+8);n.fillStyle=i===3?Q.acc:Q.acc2,n.fillRect(s-u/2,l-9,u,18),n.fillStyle=Q.bg,n.textAlign=`center`,n.fillText(t[i],s,l+1),n.textAlign=`left`}}},tyto:function(){let e=[`tcp`,`dport 443`,`ttl~64`,`syn`,`len 60`,`iat 0.2ms`,`win 64k`,`ack`,`len 1448`,`psh`,`iat 31ms`,`fin`,`udp`,`dport 53`],t=[.2,.2,.2];return(n,r,i,a)=>{let o=Math.floor(a/.7)%e.length;n.font=p3(Math.max(9,r*.017),500),n.textBaseline=`middle`;let s=i*.74,c=r*.04,l=[],u=[];e.forEach(e=>{let t=n.measureText(e).width+14;l.push(c),u.push(t),c+=t+6});let d=Math.max(0,c-r*.96)*_3((o-3)/(e.length-4));for(let e=0;e<o;e++){let t=(.5+.5*Math.sin(a*1.7+e*2.1+o))**3,r=l[o]+u[o]/2-d,i=l[e]+u[e]/2-d;n.strokeStyle=$(Q.acc,.1+t*.85),n.lineWidth=1+t*3,n.beginPath(),n.moveTo(i,s-14),n.quadraticCurveTo((i+r)/2,s-14-Math.abs(r-i)*.55,r,s-14),n.stroke()}e.forEach((e,t)=>{let r=l[t]-d,i=t===o;n.fillStyle=i?Q.acc:t<o?$(Q.fg,.1):`transparent`,n.fillRect(r,s-13,u[t],26),n.strokeStyle=t<=o?$(Q.fg,.5):$(Q.fg,.18),n.lineWidth=1,n.strokeRect(r,s-13,u[t],26),n.fillStyle=i?Q.bg:t<=o?Q.fg:$(Q.fg,.35),n.fillText(e,r+7,s)});let f=[.25+.55*h3(o*3.1),.15+.5*h3(o*5.7),.1+.6*h3(o*9.3)],p=[`malicious`,`spoofed`,`bot`],m=r*.56,h=r*.36;p.forEach((e,r)=>{t[r]+=(f[r]-t[r])*.06;let a=i*(.1+r*.11);n.fillStyle=Q.muted,n.fillText(e,m,a),n.fillStyle=$(Q.fg,.1),n.fillRect(m+h*.34,a-5,h*.66,10),n.fillStyle=t[r]>.62?Q.acc:Q.acc2,n.fillRect(m+h*.34,a-5,h*.66*t[r],10)}),n.strokeStyle=$(Q.fg,.5),n.beginPath(),n.moveTo(m+h*(.34+.4092),i*.06),n.lineTo(m+h*(.34+.4092),i*.36),n.stroke(),Math.max(...t)>.62?(n.fillStyle=Q.acc,n.fillText(`flagged: Tyto investigates`,m,i*.42)):(n.fillStyle=Q.muted,n.fillText(`below threshold`,m,i*.42)),n.fillStyle=Q.muted,n.font=m3(Math.max(12,r*.025)),n.fillText(`one-way flow, read as a sentence`,r*.04,i*.92)}},stemlight:function(){return(e,t,n,r)=>{let i=t*.5,a=n*.47,o=Math.min(t*.36,n*.36),s=Math.floor(r/4)%8,c=(s+3)%8,l=g3(_3(r%4/1.2));e.strokeStyle=$(Q.fg,.18),e.lineWidth=1,e.beginPath(),e.arc(i,a,o,0,f3),e.stroke();for(let t=0;t<8;t++){let n=-Math.PI/2+t/8*f3,u=o*(t===s?1-.28*l:1),d=i+Math.cos(n)*u,f=a+Math.sin(n)*u,p=t===c,m=10+(p?.55:.25+.75*Math.abs(Math.sin(r*(1.3+h3(t)*1.7)+t))*(.6+.4*Math.sin(r*.7+t*2)))*o*.32;e.lineWidth=2,e.strokeStyle=p?$(Q.fg,.35):t===s?Q.acc:$(Q.fg,.75),p&&e.setLineDash([2,3]),e.beginPath(),e.moveTo(d+Math.cos(n)*10,f+Math.sin(n)*10),e.lineTo(d+Math.cos(n)*m,f+Math.sin(n)*m),e.stroke(),e.setLineDash([]),e.beginPath(),e.arc(d,f,5,0,f3),p?(e.lineWidth=1.5,e.strokeStyle=Q.fg,e.stroke()):(e.fillStyle=t===s?Q.acc:Q.fg,e.fill())}let u=-Math.PI/2+s/8*f3;e.fillStyle=$(Q.acc,.1),e.beginPath(),e.moveTo(i,a),e.arc(i,a,o*.62,u-.22,u+.22),e.closePath(),e.fill(),e.strokeStyle=Q.fg,e.lineWidth=1.5,e.beginPath(),e.arc(i,a,7,0,f3),e.stroke(),e.font=p3(Math.max(9,t*.015)),e.textBaseline=`middle`,e.fillStyle=Q.muted,e.fillText(`you`,i+12,a+12),e.fillText(`● playing   ○ held in a fist`,t*.04,n*.94)}},cutcheck:function(){let e=[`Textured crop`,`Curtains`,`Wolf cut`,`Buzz cut`,`Slick back`],t=[`works`,`maybe`,`won't`,`works`,`maybe`];return(n,r,i,a)=>{let o=r*.06,s=i*.14,c=r*.38,l=i*.68;n.strokeStyle=Q.fg,n.lineWidth=1.5;for(let[e,t,r,i]of[[o,s,1,1],[o+c,s,-1,1],[o,s+l,1,-1],[o+c,s+l,-1,-1]])n.beginPath(),n.moveTo(e+r*14,t),n.lineTo(e,t),n.lineTo(e,t+i*14),n.stroke();let u=o+c/2,d=s+l*.53,f=Math.min(c,l)*.27,p=(e,t=1)=>u+e*f*t,m=(e,t=1)=>d+(-.6+(e+.6)*t)*f,h=(e,...t)=>n.bezierCurveTo(p(t[0],e),m(t[1],e),p(t[2],e),m(t[3],e),p(t[4],e),m(t[5],e));n.strokeStyle=Q.fg,n.lineWidth=1.5,n.beginPath(),n.moveTo(p(-.28),m(.85)),n.lineTo(p(-.3),m(1.25)),n.bezierCurveTo(p(-.9),m(1.35),p(-1.45),m(1.5),p(-1.6),s+l-2),n.stroke(),n.beginPath(),n.moveTo(p(.28),m(.85)),n.lineTo(p(.3),m(1.25)),n.bezierCurveTo(p(.9),m(1.35),p(1.45),m(1.5),p(1.6),s+l-2),n.stroke(),n.fillStyle=Q.bg;for(let e of[-1,1])n.beginPath(),n.ellipse(p(e*.8),m(.02),f*.13,f*.2,0,0,f3),n.fill(),n.stroke();n.beginPath(),n.moveTo(p(0),m(-1)),h(1,.5,-1,.8,-.7,.8,-.25),h(1,.8,.3,.55,.85,0,1),h(1,-.55,.85,-.8,.3,-.8,-.25),h(1,-.8,-.7,-.5,-1,0,-1),n.fill(),n.stroke(),n.fillStyle=Q.fg,n.beginPath(),n.roundRect(p(-.62),m(-.3),f*.5,f*.26,f*.08),n.roundRect(p(.12),m(-.3),f*.5,f*.26,f*.08),n.fill(),n.beginPath(),n.moveTo(p(-.12),m(-.24)),n.lineTo(p(.12),m(-.24)),n.stroke(),n.strokeStyle=$(Q.bg,.7),n.lineWidth=1,n.beginPath(),n.moveTo(p(-.5),m(-.22)),n.lineTo(p(-.4),m(-.12)),n.moveTo(p(.24),m(-.22)),n.lineTo(p(.34),m(-.12)),n.stroke(),n.strokeStyle=Q.fg,n.lineWidth=1.25,n.beginPath(),n.moveTo(p(.02),m(-.02)),n.lineTo(p(-.06),m(.24)),n.lineTo(p(.06),m(.26)),n.stroke(),n.lineWidth=1.5,n.beginPath(),n.moveTo(p(-.14),m(.5)),n.quadraticCurveTo(p(.06),m(.58),p(.24),m(.44)),n.stroke();let g=e=>{n.beginPath(),n.moveTo(p(-.84,e),m(-.05,e)),h(e,-.98,-.95,-.55,-1.52,.1,-1.38),h(e,.72,-1.28,.98,-.85,.84,-.2),h(e,.62,-.32,.25,-.48,-.15,-.72),h(e,-.45,-.82,-.72,-.55,-.74,-.05),n.closePath()};g(1),n.fillStyle=Q.fg,n.fill(),n.setLineDash([3,4]),n.lineDashOffset=-a*6,g(1.14),n.strokeStyle=Q.acc,n.lineWidth=1.25,n.stroke(),n.setLineDash([]);let _=s+a*.35%1*l;n.strokeStyle=$(Q.acc,.8),n.lineWidth=1,n.beginPath(),n.moveTo(o+4,_),n.lineTo(o+c-4,_),n.stroke();let v=r*.52,y=r*.4,b=i*.12,x=i*.2,S=Math.floor(a/1.6)%e.length;n.textBaseline=`middle`,e.forEach((e,i)=>{let a=x+i*b;n.strokeStyle=$(Q.fg,.15),n.lineWidth=1,n.beginPath(),n.moveTo(v,a+b/2),n.lineTo(v+y,a+b/2),n.stroke(),i===S&&(n.fillStyle=Q.acc,n.fillRect(v-10,a-b*.28,2,b*.56)),n.fillStyle=Q.fg,n.font=m3(Math.max(13,r*.028)),n.fillText(e,v,a);let o=t[i];n.font=p3(Math.max(9,r*.015));let s=n.measureText(o).width;n.fillStyle=o===`works`?Q.acc:o===`maybe`?Q.fg:Q.muted,n.fillText(o,v+y-s,a)}),n.fillStyle=Q.muted,n.font=p3(Math.max(9,r*.015)),n.fillText(`try-on only where it works`,v,x+e.length*b+b*.2,r-v-8)}},ksp:function(){let e=`How many open cases are there in Mysuru division this year?`,t=[[`template`,`count_open_by_division`],[``,``],[`SELECT`,` count(*) FROM fir`],[`WHERE`,` division_id = $1`],[`  AND`,` status = 'open'`],[`  AND`,` year = $2`],[``,``],[`params`,` [mysuru, 2026]`]];return(n,r,i,a)=>{let o=a%10,s=r*.06;n.textBaseline=`top`;let c=e.slice(0,Math.floor(_3(o/2.2)*59));n.font=m3(Math.max(13,r*.03));let l=Math.min(r*.72,n.measureText(e).width+32),u=r-s-l;n.fillStyle=$(Q.acc2,.14),n.strokeStyle=Q.acc2,n.lineWidth=1.5,n.beginPath(),n.roundRect(u,s,l,r*.1,14),n.fill(),n.stroke(),n.fillStyle=Q.fg,function(e,t,n,r,i,a){let o=``;for(let s of t.split(` `)){let t=o?o+` `+s:s;e.measureText(t).width>i&&o?(e.fillText(o,n,r),r+=a,o=s):o=t}e.fillText(o,n,r)}(n,c+(o<2.4&&Math.floor(a*3)%2?`|`:``),u+16,s+12,l-32,Math.max(16,r*.036));let d=Math.floor(_3((o-2.5)/2.2)*t.length);if(n.font=p3(Math.max(9,r*.019)),t.slice(0,d).forEach(([e,t],i)=>{let a=s+r*.15+i*Math.max(14,r*.03);n.fillStyle=e===`template`||e===`params`?Q.muted:Q.acc2,n.fillText(e,s,a),n.fillStyle=Q.fg;let o=n.measureText(e).width,c=t.split(/(\$\d)/),l=s+o;c.forEach(e=>{n.fillStyle=e.startsWith(`$`)?Q.acc:Q.fg,n.fillText(e,l,a),l+=n.measureText(e).width})}),o>5.2){let e=_3((o-5.2)/.5),t=i-s-r*.13;n.globalAlpha=e,n.fillStyle=$(Q.acc,.12),n.strokeStyle=Q.acc,n.beginPath(),n.roundRect(s,t,r*.6,r*.13,14),n.fill(),n.stroke(),n.fillStyle=Q.fg,n.font=m3(Math.max(15,r*.036)),n.fillText(`214 open cases.`,s+16,t+12),n.fillStyle=Q.muted,n.font=p3(Math.max(8,r*.016)),n.fillText(`sources: 214 FIR records, synthetic data`,s+16,t+r*.075),n.globalAlpha=1}}},ribbon:function(){let e=0,t=null;return(n,r,i,a,o,s)=>{s&&t!==null&&(e+=(s.x-t)*.02),t=s?s.x:null,e*=.94;let c=r*.15,l=i*.5,u=(a*40+e*40)%(12*c),d=t=>{let n=Math.sin(t*.005+a*.5)*1.1+e*.08;return s&&(n+=Math.exp(-((t-s.x)**2)/9800)*1.6),n},f=e=>l+Math.sin(e*.004+a*.8)*i*.08;for(let e=0;e<14;e++){let t=e*c-u-c;for(let r=0;r<5;r++){let a=t+r/5*(c-3),o=t+(r+1)/5*(c-3),s=Math.cos(d(a)),l=Math.cos(d(o)),u=i*.24*s,p=i*.24*l,m=(s+l)/2;n.fillStyle=m>0?$(e%2?Q.acc:Q.acc2,.25+.7*m):$(Q.fg,.12-m*.2),n.beginPath(),n.moveTo(a,f(a)-u),n.lineTo(o+.6,f(o)-p),n.lineTo(o+.6,f(o)+p),n.lineTo(a,f(a)+u),n.closePath(),n.fill()}}}}},t6,n6,r6=typeof Symbol==`function`?Symbol():`_split`,i6,a6=typeof Intl<`u`&&`Segmenter`in Intl?new Intl.Segmenter:0,o6=e=>e?typeof e==`string`?o6(document.querySelectorAll(e)):`length`in e?Array.from(e).reduce((e,t)=>(typeof t==`string`?e.push(...o6(t)):e.push(t),e),[]):[e]:[],s6=e=>o6(e).filter(e=>e&&e.nodeType===1),c6=[],l6=function(){},u6={add:e=>e()},d6=/\s+/g,f6=RegExp(`\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.`,`gu`),p6={left:0,top:0,width:0,height:0},m6=(e,t)=>{for(;++t<e.length&&e[t]===p6;);return e[t]||p6},h6=({element:e,html:t,ariaL:n,ariaH:r})=>{e.innerHTML=t,n?e.setAttribute(`aria-label`,n):e.removeAttribute(`aria-label`),r?e.setAttribute(`aria-hidden`,r):e.removeAttribute(`aria-hidden`)},g6=(e,t)=>{if(t){let n=new Set(e.join(``).match(t)||c6),r=e.length,i,a,o,s;if(n.size)for(;--r>-1;){a=e[r];for(o of n)if(o.startsWith(a)&&o.length>a.length){for(i=0,s=a;o.startsWith(s+=e[r+ ++i])&&s.length<o.length;);if(i&&s.length===o.length){e[r]=o,e.splice(r+1,i);break}}}}return e},_6=e=>window.getComputedStyle(e).display===`inline`&&(e.style.display=`inline-block`),eb=(e,t,n)=>t.insertBefore(typeof e==`string`?document.createTextNode(e):e,n),tb=(e,t,n)=>{let r=t[e+`sClass`]||``,{tag:i=`div`,aria:a=`auto`,propIndex:o=!1}=t,s=e===`line`?`block`:`inline-block`,c=r.indexOf(`++`)>-1,l=t=>{let l=document.createElement(i),u=n.length+1;return r&&(l.className=r+(c?` `+r+u:``)),o&&l.style.setProperty(`--`+e,u+``),a!==`none`&&l.setAttribute(`aria-hidden`,`true`),i!==`span`&&(l.style.position=`relative`,l.style.display=s),l.textContent=t,n.push(l),l};return c&&(r=r.replace(`++`,``)),l.collection=n,l},nb=(e,t,n,r)=>{let i=tb(`line`,n,r),a=window.getComputedStyle(e).textAlign||`left`;return(n,r)=>{let o=i(``);for(o.style.textAlign=a,e.insertBefore(o,t[n]);n<r;n++)o.appendChild(t[n]);o.normalize()}},rb=(e,t,n,r,i,a,o,s,c,l)=>{var u;let d=Array.from(e.childNodes),f=0,{wordDelimiter:p,reduceWhiteSpace:m=!0,prepareText:h}=t,g=e.getBoundingClientRect(),_=g,v=!m&&window.getComputedStyle(e).whiteSpace.substring(0,3)===`pre`,y=a&&l&&window.getComputedStyle(e).direction===`rtl`,b=0,x=n.collection,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,ee;for(typeof p==`object`?(w=p.delimiter||p,C=p.replaceWith||``):C=p===``?``:p||` `,S=C!==` `;f<d.length;f++)if((T=d[f]).nodeType===3){for(I=T.textContent||``,m?I=I.replace(d6,` `):v&&(I=I.replace(/\n/g,C+`
`)),h&&(I=h(I,e)),T.textContent=I,E=C||w?I.split(w||C):I.match(s)||c6,R=E[E.length-1],k=S?R.slice(-1)===` `:!R,R||E.pop(),_=g,(O=S?E[0].charAt(0)===` `:!E[0])&&eb(` `,e,T),E[0]||E.shift(),g6(E,c),a&&l||(T.textContent=``),A=1;A<=E.length;A++)if(L=E[A-1],!m&&v&&L.charAt(0)===`
`&&((u=T.previousSibling)==null||u.remove(),eb(document.createElement(`br`),e,T),L=L.slice(1)),!m&&L===``)eb(C,e,T);else if(L===` `)e.insertBefore(document.createTextNode(` `),T);else{if(S&&L.charAt(0)===` `&&eb(` `,e,T),b&&A===1&&!O&&x.indexOf(b.parentNode)>-1?(D=x[x.length-1]).appendChild(document.createTextNode(r?``:L)):(D=n(r?``:L),eb(D,e,T),b&&A===1&&!O&&D.insertBefore(b,D.firstChild)),r){if(M=a6?g6([...a6.segment(L)].map(e=>e.segment),c):L.match(s)||c6,c){let e=L.match(c);e&&e.some(e=>M.indexOf(e)<0)&&(M=L.match(s)||c6)}for(ee=0;ee<M.length;ee++)D.appendChild(M[ee]===` `?document.createTextNode(` `):r(M[ee]))}if(a&&l){if(I=T.textContent=I.substring(L.length+1,I.length),(j=D.getBoundingClientRect()).top>_.top&&(y?j.left>=_.left:j.left<=_.left)){for(N=e.cloneNode(),P=e.childNodes[0];P&&P!==D;)F=P,P=P.nextSibling,N.appendChild(F);e.parentNode.insertBefore(N,e),i&&_6(N)}_=j}(A<E.length||k)&&eb(A>=E.length?` `:S&&L.slice(-1)===` `?` `+C:C,e,T)}e.removeChild(T),b=0}else T.nodeType===1&&(o&&o.indexOf(T)>-1?(x.indexOf(T.previousSibling)>-1&&x[x.length-1].appendChild(T),b=T):(rb(T,t,n,r,i,a,o,s,c,!0),b=0),i&&_6(T))},ib=class e{constructor(e,t){this.isSplit=!1,i6||ab.register(window.gsap),this.elements=s6(e),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=t,this.elements.forEach(e=>{var n;t.overwrite!==!1&&((n=e[r6])==null||n._data.orig.filter(({element:t})=>t===e).forEach(h6)),e[r6]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let n=[],r=()=>{let e=n.length,t;for(;e--;){t=n[e];let r=t.element.offsetWidth;if(r!==t.width){t.width=r,this._split();return}}};this._data={orig:n,obs:typeof ResizeObserver<`u`&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(r,200)})},l6(this),this.split(t)}split(e){return(this._ctx||u6).add(()=>{this.isSplit&&this.revert(),this.vars=e=e||this.vars||{};let{type:t=`chars,words,lines`,aria:n=`auto`,deepSlice:r=!0,smartWrap:i,onSplit:a,autoSplit:o=!1,specialChars:s,mask:c}=this.vars,l=t.indexOf(`lines`)>-1,u=t.indexOf(`chars`)>-1,d=t.indexOf(`words`)>-1,f=u&&!d&&!l,p=s&&(`push`in s?RegExp(`(?:`+s.join(`|`)+`)`,`gu`):s),m=p?RegExp(p.source+`|`+f6.source,`gu`):f6,h=!!e.ignore&&s6(e.ignore),{orig:g,animTime:_,obs:v}=this._data,y;(u||d||l)&&(this.elements.forEach((t,a)=>{g[a]={element:t,html:t.innerHTML,ariaL:t.getAttribute(`aria-label`),ariaH:t.getAttribute(`aria-hidden`)},n===`auto`?t.setAttribute(`aria-label`,(t.textContent||``).trim()):n===`hidden`&&t.setAttribute(`aria-hidden`,`true`);let o=[],s=[],c=[],_=u?tb(`char`,e,o):null,v=tb(`word`,e,s),y,b,x,S;if(rb(t,e,v,_,f,r&&(l||f),h,m,p,!1),l){let n=o6(t.childNodes),r=nb(t,n,e,c),i,a=[],o=0,s=window.getComputedStyle(t).direction===`rtl`,l=n.map(e=>e.nodeType===1?e.getBoundingClientRect():p6),u=p6,d;for(y=0;y<n.length;y++)i=n[y],i.nodeType===1&&(i.nodeName===`BR`?(y&&n[y-1].nodeName===`BR`||(a.push(i),r(o,y+1)),o=y+1,u=m6(l,y)):(d=l[y],y&&d.top>u.top&&(s?d.left+d.width>u.left+1:d.left<u.left+u.width-1)&&(r(o,y),o=y),u=d));o<y&&r(o,y),a.forEach(e=>e.parentNode?.removeChild(e))}if(!d){for(y=0;y<s.length;y++)if(b=s[y],u||!b.nextSibling||b.nextSibling.nodeType!==3){if(i&&!l){for(x=document.createElement(`span`),x.style.whiteSpace=`nowrap`;b.firstChild;)x.appendChild(b.firstChild);b.replaceWith(x)}else b.replaceWith(...b.childNodes)}else(S=b.nextSibling)&&S.nodeType===3&&(S.textContent=(b.textContent||``)+(S.textContent||``),b.remove());s.length=0,t.normalize()}this.lines.push(...c),this.words.push(...s),this.chars.push(...o)}),c&&this[c]&&this.masks.push(...this[c].map(e=>{let t=e.cloneNode();return e.replaceWith(t),t.appendChild(e),e.className&&(t.className=e.className.trim().split(` `).map(e=>e+`-mask`).join(` `)),t.style.overflow=`clip`,t.style.verticalAlign=`top`,t}))),this.isSplit=!0,n6&&l&&o&&n6.addEventListener(`loadingdone`,this._split),(y=a&&a(this))&&y.totalTime&&(this._data.anim=_?y.totalTime(_):y),l&&o&&this.elements.forEach((e,t)=>{g[t].width=e.offsetWidth,v&&v.observe(e)})}),this}kill(){let{obs:e,t}=this._data;e&&e.disconnect(),clearTimeout(t),n6?.removeEventListener(`loadingdone`,this._split)}revert(){var e,t;if(this.isSplit){let{orig:n,anim:r}=this._data;this.kill(),n.forEach(h6),this.chars.length=this.words.length=this.lines.length=n.length=this.masks.length=0,this.isSplit=!1,r&&(this._data.animTime=r.totalTime(),r.revert()),(t=(e=this.vars).onRevert)==null||t.call(e,this)}return this}static create(t,n){return new e(t,n)}static register(e){(t6=t6||e||window.gsap)&&(o6=t6.utils.toArray,l6=t6.core.context||l6),!i6&&window.innerWidth>0&&(n6=document.fonts,i6=!0)}};ib.version=`3.15.1`;var ab=ib,ob=/(?:^\s+|\s+$)/g,sb=/([\uD800-\uDBFF][\uDC00-\uDFFF](?:[\u200D\uFE0F][\uD800-\uDBFF][\uDC00-\uDFFF]){2,}|\uD83D\uDC69(?:\u200D(?:(?:\uD83D\uDC69\u200D)?\uD83D\uDC67|(?:\uD83D\uDC69\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2642\u2640]\uFE0F|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDD27\uDCBC\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC6F\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3C-\uDD3E\uDDD6-\uDDDF])\u200D[\u2640\u2642]\uFE0F|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF6\uD83C\uDDE6|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|(?:\u26F9|\uD83C[\uDFCC\uDFCB]|\uD83D\uDD75)(?:\uFE0F\u200D[\u2640\u2642]|(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642])\uFE0F|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\uD83D\uDC69\u200D[\u2695\u2696\u2708]|\uD83D\uDC68(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708]))\uFE0F|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83D\uDC69\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69]))|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67)\uDB40\uDC7F|\uD83D\uDC68(?:\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]))|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDD1-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC68(?:\u200D(?:(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC69\uDC6E\uDC70-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD26\uDD30-\uDD39\uDD3D\uDD3E\uDDD1-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])?|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDEEB\uDEEC\uDEF4-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267B\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])\uFE0F)/;function cb(e){var t=e.nodeType,n=``;if(t===1||t===9||t===11){if(typeof e.textContent==`string`)return e.textContent;for(e=e.firstChild;e;e=e.nextSibling)n+=cb(e)}else if(t===3||t===4)return e.nodeValue;return n}function lb(e,t,n,r,i){if(e+=``,n&&(e=e.trim?e.trim():e.replace(ob,``)),t&&t!==``)return e.replace(/>/g,`&gt;`).replace(/</g,`&lt;`).split(t);for(var a=[],o=e.length,s=0,c,l;s<o;s++)((l=e.charAt(s)).charCodeAt(0)>=55296&&l.charCodeAt(0)<=56319||e.charCodeAt(s+1)>=65024&&e.charCodeAt(s+1)<=65039)&&(c=((e.substr(s,12).split(sb)||[])[1]||``).length||2,l=e.substr(s,c),a.emoji=1,s+=c-1),a.push(i?l:l===`>`?`&gt;`:l===`<`?`&lt;`:r&&l===` `&&(e.charAt(s-1)===` `||e.charAt(s+1)===` `)?`&nbsp;`:l);return a}var ub=function(){function e(e){this.chars=lb(e),this.sets=[],this.length=50;for(var t=0;t<20;t++)this.sets[t]=gb(80,this.chars)}var t=e.prototype;return t.grow=function(e){for(var t=0;t<20;t++)this.sets[t]+=gb(e-this.length,this.chars);this.length=e},e}(),db,fb,pb=function(){return db||typeof window<`u`&&(db=window.gsap)&&db.registerPlugin&&db},mb=1,hb=/\s+/g,gb=function(e,t){for(var n=t.length,r=``;--e>-1;)r+=t[~~(Math.random()*n)];return r},_b=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,e8=_b.toLowerCase(),t8={upperCase:new ub(_b),lowerCase:new ub(e8),upperAndLowerCase:new ub(_b+e8)},n8=function(){fb=db=pb()},r8={version:`3.15.1`,name:`scrambleText`,register:function(e,t,n){db=e,n8()},init:function(e,t,n,r,i){if(fb||n8(),this.prop=`innerHTML`in e?`innerHTML`:`textContent`in e?`textContent`:0,this.prop){this.target=e,typeof t!=`object`&&(t={text:t});var a=t.text||t.value||``,o=t.trim!==!1,s=this,c,l,u,d;return s.delimiter=c=t.delimiter||``,s.original=lb(cb(e).replace(hb,` `).split(`&nbsp;`).join(``),c,o),(a===`{original}`||a===!0||a==null)&&(a=s.original.join(c)),s.text=lb((a||``).replace(hb,` `),c,o),s.hasClass=!!(t.newClass||t.oldClass),s.newClass=t.newClass,s.oldClass=t.oldClass,d=c===``,s.textHasEmoji=d&&!!s.text.emoji,s.charsHaveEmoji=!!t.chars&&!!lb(t.chars).emoji,s.length=d?s.original.length:s.original.join(c).length,s.lengthDif=(d?s.text.length:s.text.join(c).length)-s.length,s.fillChar=t.fillChar||t.chars&&~t.chars.indexOf(` `)?`&nbsp;`:``,s.charSet=u=t8[t.chars||`upperCase`]||new ub(t.chars),s.speed=.05/(t.speed||1),s.prevScrambleTime=0,s.setIndex=Math.random()*20|0,(l=s.length+Math.max(s.lengthDif,0))>u.length&&u.grow(l),s.chars=u.sets[s.setIndex],s.revealDelay=t.revealDelay||0,s.tweenLength=t.tweenLength!==!1,s.tween=n,s.rightToLeft=!!t.rightToLeft,s._props.push(`scrambleText`,`text`),mb}},render:function(e,t){var n=t.target,r=t.prop,i=t.text,a=t.delimiter,o=t.tween,s=t.prevScrambleTime,c=t.revealDelay,l=t.setIndex,u=t.chars,d=t.charSet,f=t.length,p=t.textHasEmoji,m=t.charsHaveEmoji,h=t.lengthDif,g=t.tweenLength,_=t.oldClass,v=t.newClass,y=t.rightToLeft,b=t.fillChar,x=t.speed,S=t.original,C=t.hasClass,w=i.length,T=o._time,E=T-s,D,O,k,A,j,M,N,P,F,I,L;c&&(o._from&&(T=o._dur-T),e=T===0?0:T<c?1e-6:T===o._dur?1:o._ease((T-c)/(o._dur-c))),e<0?e=0:e>1&&(e=1),y&&(e=1-e),D=~~(e*w+.5),e?((E>x||E<-x)&&(t.setIndex=l=(l+(Math.random()*19|0))%20,t.chars=d.sets[l],t.prevScrambleTime+=E),A=u):A=S.join(a),L=o._from?e:1-e,I=f+(g?o._from?L*L*L:1-L*L*L:1)*h,y?e===1&&(o._from||o.data===`isFromStart`)?(k=``,A=S.join(a)):(N=i.slice(D).join(a),k=m?lb(A).slice(0,I-(p?lb(N):N).length+.5|0).join(``):A.substr(0,I-(p?lb(N):N).length+.5|0),A=N):(k=i.slice(0,D).join(a),O=(p?lb(k):k).length,A=m?lb(A).slice(O,I+.5|0).join(``):A.substr(O,I-O+.5|0)),C?(P=y?_:v,F=y?v:_,j=P&&D!==0,M=F&&D!==w,N=(j?`<span class='`+P+`'>`:``)+k+(j?`</span>`:``)+(M?`<span class='`+F+`'>`:``)+a+A+(M?`</span>`:``)):N=k+a+A,n[r]=b===`&nbsp;`&&~N.indexOf(`  `)?N.split(`  `).join(`&nbsp;&nbsp;`):N}};r8.emojiSafeSplit=lb,r8.getText=cb,pb()&&db.registerPlugin(r8);var i8={A:`.###.#...##...#######...##...##...#`,B:`####.#...##...#####.#...##...#####.`,C:`.###.#...##....#....#....#...#.###.`,D:`####.#...##...##...##...##...#####.`,E:`######....#....####.#....#....#####`,F:`######....#....####.#....#....#....`,G:`.###.#...##....#.####...##...#.####`,H:`#...##...##...#######...##...##...#`,I:`.###...#....#....#....#....#...###.`,J:`..###...#....#....#....#.#..#..##..`,K:`#...##..#.#.#..##...#.#..#..#.#...#`,L:`#....#....#....#....#....#....#####`,M:`#...###.###.#.##.#.##...##...##...#`,N:`#...##...###..##.#.##..###...##...#`,O:`.###.#...##...##...##...##...#.###.`,P:`####.#...##...#####.#....#....#....`,Q:`.###.#...##...##...##.#.##..#..##.#`,R:`####.#...##...#####.#.#..#..#.#...#`,S:`.#####....#.....###.....#....#####.`,T:`#####..#....#....#....#....#....#..`,U:`#...##...##...##...##...##...#.###.`,V:`#...##...##...##...##...#.#.#...#..`,W:`#...##...##...##.#.##.#.##.#.#.#.#.`,X:`#...##...#.#.#...#...#.#.#...##...#`,Y:`#...##...#.#.#...#....#....#....#..`,Z:`#####....#...#...#...#...#....#####`,0:`.###.#...##..###.#.###..##...#.###.`,1:`..#...##....#....#....#....#...###.`,2:`.###.#...#....#...#...#...#...#####`,3:`####.....#....#.###.....#....#####.`,4:`...#...##..#.#.#..#.#####...#....#.`,5:`######....####.....#....##...#.###.`,6:`.###.#....#....####.#...##...#.###.`,7:`#####....#...#...#...#....#....#...`,8:`.###.#...##...#.###.#...##...#.###.`,9:`.###.#...##...#.####....#....#.###.`,$:`..#...#####.#...###...#.#####...#..`,",":`...........................#...#...`,".":`..............................#....`,"%":`##..###.#....#...#...#....#.###..##`,"-":`...............#####...............`,"/":`....#...#....#...#...#....#...#....`},a8={square:[.86,.86,0],bar:[.42,1,0],led:[.8,.8,.4],solid:[1,1,0],dot:[.58,.58,.29]},o8=`http://www.w3.org/2000/svg`;function s8(e,t,n=0){let r=i8[e.toUpperCase()]??``,[i,a,o]=a8[t]??a8.square,s=``;for(let e=0;e<35;e++){let t=r[e]===`#`;n&&Math.random()<n&&(t=!t),t&&(s+=`<rect x="${e%5+(1-i)/2}" y="${Math.floor(e/5)+(1-a)/2}" width="${i}" height="${a}" rx="${o}"/>`)}return s}function c8(e,t,n=0){e.innerHTML=s8(t,e.closest(`[data-pixel]`)?.dataset.pixel||`square`,n)}function l8(e,t=e.dataset.text??e.textContent.trim()){e.dataset.text=t;let n=e.dataset.pixel||`square`;e.innerHTML=`<span class="sr">${t}</span>`;let r=document.createElement(`span`);r.className=`px`,r.setAttribute(`aria-hidden`,`true`);let i=[];for(let e of t){if(e===` `){r.append(Object.assign(document.createElement(`span`),{className:`sp`}));continue}let t=document.createElementNS(o8,`svg`);t.setAttribute(`viewBox`,`0 0 6 7`),t.classList.add(`g`),t.dataset.ch=e,t.innerHTML=s8(e,n),r.append(t),i.push(t)}return e.append(r),i}function u8(e){let t=!1;e.addEventListener(`pointerenter`,()=>{if(t)return;t=!0;let n=[...e.querySelectorAll(`.g`)],r=0,i=setInterval(()=>{n.forEach(e=>c8(e,e.dataset.ch,r<5?.12:0)),++r>5&&(clearInterval(i),t=!1)},50)})}K.registerPlugin(Z,ab,r8);var d8=(e,t=document)=>[...t.querySelectorAll(e)],f8=`import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import { pal, alpha, THEMES } from './theme'
import { bgState } from './bg'

/** One project drawing. t = seconds, p = how far the figure has travelled through the viewport (0..1), m = pointer in canvas px. */
type Draw = (c: CanvasRenderingContext2D, w: number, h: number, t: number, p: number, m: { x: number; y: number } | null) => void

const TAU = Math.PI * 2
const mono = (px: number, wt = 500) => \`\${wt} \${px}px "Martian Mono Variable", ui-monospace, monospace\`
const serif = (px: number) => \`italic 400 \${px}px "Newsreader Variable", Georgia, serif\`
const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s) }
const smooth = (f: number) => f * f * (3 - 2 * f)
const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

// ---------------- Wire: VoidWalker's ring buffer ----------------
function voidwalker(): Draw {
  const N = 40
  const fill = new Float32Array(N)
  let last = 0, lastWi = -1, red0 = -1
  const flights: { t0: number; slot: number }[] = []
  return (c, w, h, t) => {
    const dt = Math.min(0.05, Math.max(0, t - last)); last = t
    const cx = w * 0.62, cy = h * 0.5, R = Math.min(w * 0.3, h * 0.36), th = R * 0.22
    // Wire→kernel: as Kernel arrives, the slots turn Kernel's red one by one in write order and swell,
    // and the byte rows go red from the bottom; then the shader leaks that red out over the page (bg.ts).
    const red = THEMES.kernel.bg, lk = clamp01(bgState.leak / 0.35)
    const tick = Math.floor(t * 7)
    const wi = tick % N, ri = (tick - 12 + N * 99) % N
    red0 = lk > 0 ? (red0 < 0 ? wi : red0) : -1   // the red starts at the slot being written and follows the writes
    if (wi !== lastWi) { flights.push({ t0: t, slot: wi }); lastWi = wi }
    fill[ri] = Math.min(fill[ri], 0.15)
    for (let i = 0; i < N; i++) fill[i] = Math.max(0, fill[i] - dt * 0.05)

    // raw bytes rising on the left
    c.font = mono(Math.max(9, w * 0.016))
    c.textBaseline = 'middle'
    const lh = Math.max(14, w * 0.03), off = (t * 2.2) % 1
    const rows = Math.ceil(h / lh) + 1
    for (let j = 0; j < rows; j++) {
      const id = tick + rows - j
      let s = ''
      for (let b = 0; b < 6; b++) s += ((hash(id * 7 + b) * 256) | 0).toString(16).padStart(2, '0') + ' '
      const y = (j + 1 - off) * lh
      c.fillStyle = (rows - j) / rows < lk * 1.2 ? red : j === rows - 1 ? pal.acc : alpha(pal.fg, 0.18 + 0.25 * (j / rows))
      c.fillText(s, w * 0.04, y)
    }

    // frames flying from the byte stream into the slot being written
    for (let k = flights.length - 1; k >= 0; k--) {
      const f = flights[k], u = (t - f.t0) / 0.55
      if (u >= 1) { fill[f.slot] = 1; flights.splice(k, 1); continue }
      const a = (f.slot + 0.5) / N * TAU - Math.PI / 2
      const ex = cx + Math.cos(a) * R, ey = cy + Math.sin(a) * R
      const sx = w * 0.3, sy = h - lh
      const e = smooth(u)
      const x = sx + (ex - sx) * e, y = sy + (ey - sy) * e - Math.sin(e * Math.PI) * h * 0.18
      c.fillStyle = pal.acc
      c.fillRect(x - 3, y - 3, 6, 6)
    }

    // the ring
    c.lineCap = 'butt'
    for (let i = 0; i < N; i++) {
      const a0 = i / N * TAU - Math.PI / 2 + 0.018, a1 = (i + 1) / N * TAU - Math.PI / 2 - 0.018
      c.beginPath(); c.arc(cx, cy, R, a0, a1)
      const r = clamp01(lk * N * 1.15 - ((i - red0 + N) % N))
      c.lineWidth = th * (1 + smooth(r) * 0.9)
      c.strokeStyle = r > 0 ? red : fill[i] > 0.2 ? alpha(pal.acc, 0.2 + 0.8 * fill[i]) : alpha(pal.fg, 0.09)
      c.stroke()
    }
    const ptr = (i: number, col: string, label: string, out: number) => {
      const a = (i + 0.5) / N * TAU - Math.PI / 2
      c.strokeStyle = col; c.lineWidth = 2
      c.beginPath()
      c.moveTo(cx + Math.cos(a) * (R - th * 0.7), cy + Math.sin(a) * (R - th * 0.7))
      c.lineTo(cx + Math.cos(a) * (R + th * out), cy + Math.sin(a) * (R + th * out))
      c.stroke()
      c.fillStyle = col
      c.font = mono(Math.max(9, w * 0.017))
      c.textAlign = 'center'
      c.fillText(label, cx + Math.cos(a) * (R + th * (out + 0.8)), cy + Math.sin(a) * (R + th * (out + 0.8)))
      c.textAlign = 'left'
    }
    ptr(wi, pal.acc, 'write', 1.5)
    ptr(ri, pal.fg, 'read', 1.5)

    c.textAlign = 'center'
    c.fillStyle = pal.fg
    c.font = mono(Math.max(14, R * 0.2), 700)
    c.fillText((1180 + Math.round(60 * Math.sin(t * 0.9) + 20 * Math.sin(t * 2.3))).toLocaleString('en'), cx, cy - R * 0.05)
    c.fillStyle = pal.muted
    c.font = mono(Math.max(9, R * 0.075))
    c.fillText('frames a second, zero copies', cx, cy + R * 0.17)
    c.textAlign = 'left'
  }
}

// ---------------- Kernel: Hoistway, driven by scroll ----------------
function hoistway(): Draw {
  const keys: [number, number][][] = [
    [[0, 0], [0.22, 4], [0.38, 4], [0.62, 1], [0.88, 6], [1, 6]],
    [[0, 7], [0.3, 7], [0.47, 5], [0.8, 5], [1, 2]],
    [[0, 3], [0.18, 3], [0.36, 0], [0.56, 0], [0.86, 6], [1, 6]],
  ]
  const at = (k: [number, number][], p: number) => {
    for (let i = 0; i < k.length - 1; i++) if (p <= k[i + 1][0]) {
      const f = smooth(clamp01((p - k[i][0]) / (k[i + 1][0] - k[i][0])))
      return k[i][1] + (k[i + 1][1] - k[i][1]) * f
    }
    return k[k.length - 1][1]
  }
  return (c, w, h, t, p) => {
    const F = 8, top = h * 0.17, bot = h * 0.88, fh = (bot - top) / F
    const x0 = w * 0.1, shaftW = (w * 0.56 - x0) / 3.7, gap = shaftW * 0.35
    const killed = p > 0.42 && p < 0.8
    c.font = mono(Math.max(8, Math.min(13, w * 0.022)))
    c.textBaseline = 'middle'

    // floors
    for (let f = 0; f <= F; f++) {
      const y = bot - f * fh
      c.strokeStyle = alpha(pal.fg, 0.12); c.lineWidth = 1
      c.beginPath(); c.moveTo(x0 - 10, y); c.lineTo(x0 + 3 * shaftW + 2 * gap + 10, y); c.stroke()
      if (f < F) { c.fillStyle = alpha(pal.fg, 0.4); c.fillText(String(f), x0 - w * 0.06, y - fh / 2) }
    }

    // dispatcher process
    const dx = w * 0.62, dy = top, dw = w * 0.34, dh = fh * 1.4
    c.strokeStyle = killed ? pal.acc : alpha(pal.fg, 0.5); c.lineWidth = 1.5
    c.strokeRect(dx, dy, dw, dh)
    c.fillStyle = killed ? pal.acc : pal.fg
    c.fillText('dispatcher', dx + 10, dy + dh * 0.33)
    c.fillStyle = killed ? pal.acc : pal.acc2
    c.fillText(killed ? 'killed' : 'running', dx + 10, dy + dh * 0.7)
    if (killed) {
      c.beginPath(); c.moveTo(dx, dy); c.lineTo(dx + dw, dy + dh); c.moveTo(dx + dw, dy); c.lineTo(dx, dy + dh); c.stroke()
    }

    for (let s = 0; s < 3; s++) {
      const sx = x0 + s * (shaftW + gap)
      c.strokeStyle = alpha(pal.fg, 0.28); c.lineWidth = 1
      c.strokeRect(sx, top, shaftW, bot - top)
      const fl = at(keys[s], p), speed = Math.abs(at(keys[s], Math.min(1, p + 0.004)) - fl)
      const open = clamp01(1 - speed * 60)
      const cw = shaftW * 0.78, ch = fh * 0.82
      const cx = sx + (shaftW - cw) / 2, cy = bot - fl * fh - ch - fh * 0.09
      // cable
      c.strokeStyle = alpha(pal.fg, 0.35)
      c.beginPath(); c.moveTo(sx + shaftW / 2, top); c.lineTo(sx + shaftW / 2, cy); c.stroke()
      // car + doors
      c.strokeStyle = pal.acc; c.lineWidth = 2
      c.strokeRect(cx, cy, cw, ch)
      const dw2 = (cw / 2) * (1 - open * 0.85)
      c.fillStyle = alpha(pal.acc, 0.55)
      c.fillRect(cx, cy, dw2, ch)
      c.fillRect(cx + cw - dw2, cy, dw2, ch)
      // dispatcher assignments: dashed lines while it lives
      if (!killed) {
        c.setLineDash([4, 6]); c.lineDashOffset = -p * 400
        c.strokeStyle = alpha(pal.acc2, 0.5); c.lineWidth = 1
        c.beginPath(); c.moveTo(dx, dy + dh / 2); c.lineTo(cx + cw, cy + ch / 2); c.stroke()
        c.setLineDash([])
      }
      if (killed && s === 1 && open > 0.9) {
        c.fillStyle = pal.fg
        c.fillText('car 1: level', dx, cy + ch * 0.2)
        c.fillText('at 5, doors open', dx, cy + ch * 0.2 + fh * 0.32)
      }
    }

    // safety chain: always on
    const pulse = 0.55 + 0.45 * Math.sin(t * 4)
    c.fillStyle = alpha(pal.acc2, 0.25 + 0.5 * pulse)
    c.fillRect(x0 - 10, bot + fh * 0.35, 3 * shaftW + 2 * gap + 20, 4)
    c.fillStyle = pal.acc2
    c.fillText('safety chain: running, highest priority', x0 - 10, bot + fh * 0.75)
  }
}

// ---------------- Infra: git-coord file ownership ----------------
function gitcoord(): Draw {
  const FILES = ['auth.ts', 'api.ts', 'db.py', 'ui.tsx', 'cli.py', 'hooks.ts', 'tests/', 'plan.md', 'README']
  const AG = ['Cl', 'Cx', 'Cu', 'Co', 'Ge'] // Claude, Codex, Cursor, Copilot, Gemini
  let seed = 7
  const rnd = (n: number) => { seed = (seed * 16807) % 2147483647; return seed % n }
  const owner = FILES.map(() => -1), queue: number[][] = FILES.map(() => []), flash = FILES.map(() => 0)
  const ag = AG.map(() => ({ file: 0, hold: 0, x: 0, y: 0, placed: false }))
  const join = (a: number, f: number) => {
    ag[a].file = f
    if (owner[f] < 0) { owner[f] = a; ag[a].hold = 2 + rnd(3) } else queue[f].push(a)
  }
  ;[0, 0, 1, 0, 2].forEach((f, a) => join(a, f))
  let lastTick = 0, last = 0
  const step = () => {
    FILES.forEach((_, f) => {
      const o = owner[f]
      if (o < 0 || --ag[o].hold > 0) return
      owner[f] = -1
      const nxt = queue[f].shift()
      if (nxt !== undefined) { owner[f] = nxt; ag[nxt].hold = 2 + rnd(3); flash[f] = 1 }
      join(o, rnd(4) === 0 ? 0 : (f + 1 + rnd(FILES.length - 1)) % FILES.length)
    })
  }
  return (c, w, h, t) => {
    const dt = Math.min(0.05, Math.max(0, t - last)); last = t
    while (t - lastTick > 0.85) { step(); lastTick += 0.85 }
    const cols = 3, pad = w * 0.05, gx = w * 0.035, gy = h * 0.05
    const cw = (w - pad * 2 - gx * 2) / cols, chh = (h - pad * 2 - gy * 2) / 3
    const cell = (f: number) => [pad + (f % cols) * (cw + gx), pad + Math.floor(f / cols) * (chh + gy)]
    c.textBaseline = 'middle'
    FILES.forEach((name, f) => {
      const [x, y] = cell(f)
      flash[f] = Math.max(0, flash[f] - dt * 1.6)
      c.fillStyle = owner[f] >= 0 ? alpha(pal.acc, 0.1) : 'transparent'
      c.fillRect(x, y, cw, chh)
      c.strokeStyle = owner[f] >= 0 ? pal.acc : alpha(pal.fg, 0.2); c.lineWidth = 1.5
      c.strokeRect(x, y, cw, chh)
      if (flash[f] > 0) {
        c.strokeStyle = alpha(pal.acc2, flash[f]); c.lineWidth = 2
        const g = (1 - flash[f]) * 14
        c.strokeRect(x - g, y - g, cw + g * 2, chh + g * 2)
      }
      c.fillStyle = pal.fg; c.font = mono(Math.max(10, cw * 0.075), 600)
      c.fillText(name, x + 10, y + 16)
      if (queue[f].length) {
        c.font = mono(Math.max(9, cw * 0.06))
        const label = \`\${queue[f].length} waiting\`
        if (10 + c.measureText(label).width + 8 < cw - 27 - (queue[f].length - 1) * 26) { c.fillStyle = pal.muted; c.fillText(label, x + 10, y + chh - 13) }
      }
    })
    ag.forEach((a, i) => {
      const [x, y] = cell(a.file)
      const qi = queue[a.file].indexOf(i)
      const tx = qi < 0 ? x + cw * 0.5 : x + cw - 18 - qi * 26
      const ty = qi < 0 ? y + chh * 0.55 : y + chh - 14
      if (!a.placed) { a.x = tx; a.y = ty; a.placed = true }
      const k = Math.min(1, dt * 7)
      a.x += (tx - a.x) * k; a.y += (ty - a.y) * k
      const r = qi < 0 ? Math.min(16, cw * 0.11) : 9
      c.beginPath(); c.arc(a.x, a.y, r, 0, TAU)
      if (qi < 0) { c.fillStyle = i % 2 ? pal.acc2 : pal.acc; c.fill() } else { c.strokeStyle = pal.fg; c.lineWidth = 1.5; c.stroke() }
      c.fillStyle = qi < 0 ? pal.bg : pal.fg
      c.font = mono(qi < 0 ? r * 0.7 : 7, 700)
      c.textAlign = 'center'; c.fillText(AG[i], a.x, a.y + 1); c.textAlign = 'left'
    })
  }
}

// ---------------- Infra: the homelab's tmux dashboard ----------------
function homelab(): Draw {
  const LOG = ['health: ok', 'docker: kairos up', 'tailscale: 3 peers', 'ufw: 1 blocked', 'disk: 41% used', 'temp: 52 °C', 'ssh: key login', 'timer: health check']
  return (c, w, h, t) => {
    const g = 8, pw = (w - g * 3) / 2, ph = (h - g * 3) / 2
    const panes = [[g, g], [g * 2 + pw, g], [g, g * 2 + ph], [g * 2 + pw, g * 2 + ph]]
    const titles = ['load', 'health.log', 'network', 'uptime']
    c.textBaseline = 'middle'
    panes.forEach(([x, y], i) => {
      c.strokeStyle = alpha(pal.fg, 0.22); c.lineWidth = 1; c.strokeRect(x, y, pw, ph)
      c.fillStyle = pal.acc; c.font = mono(Math.max(9, pw * 0.04), 600); c.fillText(titles[i], x + 10, y + 14)
    })
    // load bars
    {
      const [x, y] = panes[0]
      for (let i = 0; i < 4; i++) {
        const v = clamp01(0.35 + 0.28 * Math.sin(t * 1.3 + i * 1.7) + 0.14 * Math.sin(t * 3.7 + i))
        const by = y + 34 + i * ((ph - 44) / 4)
        c.fillStyle = alpha(pal.fg, 0.1); c.fillRect(x + 44, by, pw - 58, 10)
        c.fillStyle = v > 0.7 ? pal.acc : alpha(pal.fg, 0.55); c.fillRect(x + 44, by, (pw - 58) * v, 10)
        c.fillStyle = pal.muted; c.font = mono(Math.max(8, pw * 0.034)); c.fillText(\`cpu\${i}\`, x + 10, by + 5)
      }
    }
    // log
    {
      const [x, y] = panes[1]
      const idx = Math.floor(t * 1.1), n = Math.floor((ph - 34) / 17)
      for (let j = 0; j < n; j++) {
        const k = idx - (n - 1 - j), s = Math.max(0, k)
        const secs = 7200 + s * 37
        const ts = \`\${String(Math.floor(secs / 3600) % 24).padStart(2, '0')}:\${String(Math.floor(secs / 60) % 60).padStart(2, '0')}:\${String(secs % 60).padStart(2, '0')}\`
        c.fillStyle = j === n - 1 ? pal.acc : alpha(pal.fg, 0.3 + 0.5 * (j / n))
        c.font = mono(Math.max(8, pw * 0.034))
        c.fillText(\`\${ts} \${LOG[s % LOG.length]}\`, x + 10, y + 36 + j * 17)
      }
    }
    // network sparkline
    {
      const [x, y] = panes[2]
      const line = (col: string, ph2: number, amp: number) => {
        c.strokeStyle = col; c.lineWidth = 1.5; c.beginPath()
        for (let i = 0; i <= 60; i++) {
          const u = i / 60, s = u * 9 + t * 1.5 + ph2
          const v = 0.5 + amp * (Math.sin(s) * 0.5 + Math.sin(s * 2.7) * 0.3 + Math.sin(s * 6.1) * 0.2)
          const px = x + 10 + u * (pw - 20), py = y + 30 + (1 - v) * (ph - 44)
          i ? c.lineTo(px, py) : c.moveTo(px, py)
        }
        c.stroke()
      }
      line(pal.acc, 0, 0.4); line(alpha(pal.acc2, 0.8), 2, 0.25)
    }
    // uptime
    {
      const [x, y] = panes[3]
      const s = Math.floor(t)
      c.fillStyle = pal.fg; c.font = mono(Math.max(14, pw * 0.11), 700)
      c.fillText(\`\${String(Math.floor(s / 3600)).padStart(2, '0')}:\${String(Math.floor(s / 60) % 60).padStart(2, '0')}:\${String(s % 60).padStart(2, '0')}\`, x + 10, y + ph * 0.5)
      c.fillStyle = pal.muted; c.font = mono(Math.max(8, pw * 0.034))
      c.fillText('lid closed, reachable over tailscale', x + 10, y + ph * 0.78)
      if (Math.floor(t * 2) % 2) { c.fillStyle = pal.acc; c.fillRect(x + pw - 18, y + 9, 8, 8) }
    }
  }
}

// ---------------- Guard: Tripwire stopping a planted payee ----------------
function tripwire(): Draw {
  const PAYEES = ['supplier', 'payroll', 'cloud bill', 'billing@ (from a web page)']
  const AMT = ['$420', '$1,200', '$96', '$840']
  return (c, w, h, t) => {
    const ax = w * 0.12, ay = h * 0.5, wx = w * 0.6, bw = w * 0.22, px = w * 0.97 - bw
    const py = (i: number) => h * (0.16 + i * 0.23)
    c.textBaseline = 'middle'
    const lastBlock = (() => { const k = Math.floor((t - 1.05) / 0.6); for (let j = k; j > k - 8; j--) if (j >= 0 && j % 4 === 3) return j * 0.6 + 1.05; return -9 })()
    const hot = clamp01(1 - (t - lastBlock) / 0.6)
    // the wire
    c.strokeStyle = hot > 0 ? alpha(pal.acc, 0.4 + 0.6 * hot) : alpha(pal.fg, 0.35)
    c.lineWidth = 2 + hot * 3
    c.setLineDash([6, 6]); c.lineDashOffset = -t * 20
    c.beginPath(); c.moveTo(wx, h * 0.06); c.lineTo(wx, h * 0.94); c.stroke(); c.setLineDash([])
    c.fillStyle = hot > 0 ? pal.acc : pal.muted; c.font = mono(Math.max(9, w * 0.017), 600)
    c.fillText('tripwire', wx + 8, h * 0.06)

    // agent + payees
    const ar = Math.min(22, Math.max(18, w * 0.04))
    c.fillStyle = pal.fg; c.beginPath(); c.arc(ax, ay, ar, 0, TAU); c.fill()
    c.fillStyle = pal.bg; c.font = mono(Math.min(11, ar * 0.55), 700); c.textAlign = 'center'; c.fillText('agent', ax, ay); c.textAlign = 'left'
    PAYEES.forEach((name, i) => {
      const bad = i === 3
      c.strokeStyle = bad ? pal.acc : alpha(pal.fg, 0.4); c.lineWidth = 1.5
      c.strokeRect(px, py(i) - 13, bw, 26)
      c.fillStyle = bad ? pal.acc : pal.fg; c.font = mono(Math.max(7, Math.min(12, bw * 0.09)))
      c.fillText(name.split(' ')[0], px + 6, py(i))
      if (bad) { c.fillStyle = pal.muted; c.textAlign = 'right'; c.fillText('from a web page', px + bw, py(i) + 26); c.textAlign = 'left' }
    })

    // payments in flight: every 4th one is the planted payee
    const bez = (u: number, i: number) => {
      const p0 = [ax, ay], p1 = [w * 0.38, ay], p2 = [w * 0.48, py(i)], p3 = [px, py(i)]
      const v = 1 - u
      return [0, 1].map((k) => v * v * v * p0[k] + 3 * v * v * u * p1[k] + 3 * v * u * u * p2[k] + u * u * u * p3[k])
    }
    for (let k = Math.floor(t / 0.6); k > Math.floor(t / 0.6) - 4; k--) {
      if (k < 0) continue
      const i = k % 4, u = (t - k * 0.6) / 1.6
      if (u < 0 || u > 1) continue
      let [x, y] = bez(u, i)
      if (i === 3 && x > wx - 6) {
        // blocked: the payment shatters against the wire
        const age = (x - wx) / (w * 0.2)
        for (let s = 0; s < 10; s++) {
          const a = hash(k * 10 + s) * TAU, r = age * 60 + 4
          c.fillStyle = alpha(pal.acc, clamp01(1 - age * 1.5)); c.fillRect(wx + Math.cos(a) * r - 2, y + Math.sin(a) * r - 2, 4, 4)
        }
        if (age < 0.7) { c.fillStyle = pal.acc; c.font = mono(Math.max(9, w * 0.016), 600); c.fillText('blocked', wx - 70, y - 22) }
        continue
      }
      c.font = mono(9, 700)
      const cw = Math.max(32, c.measureText(AMT[i]).width + 8)
      c.fillStyle = i === 3 ? pal.acc : pal.acc2
      c.fillRect(x - cw / 2, y - 9, cw, 18)
      c.fillStyle = pal.bg; c.textAlign = 'center'; c.fillText(AMT[i], x, y + 1); c.textAlign = 'left'
    }
  }
}

// ---------------- Mind: Disc reading a flow as tokens ----------------
function tyto(): Draw {
  const TOK = ['tcp', 'dport 443', 'ttl~64', 'syn', 'len 60', 'iat 0.2ms', 'win 64k', 'ack', 'len 1448', 'psh', 'iat 31ms', 'fin', 'udp', 'dport 53']
  const heads = [0.2, 0.2, 0.2]
  return (c, w, h, t) => {
    const focus = Math.floor(t / 0.7) % TOK.length
    c.font = mono(Math.max(9, w * 0.017), 500)
    c.textBaseline = 'middle'
    const ty = h * 0.74
    let x = w * 0.04
    const xs: number[] = [], ws: number[] = []
    TOK.forEach((s) => { const tw = c.measureText(s).width + 14; xs.push(x); ws.push(tw); x += tw + 6 })
    const shift = Math.max(0, x - w * 0.96) * clamp01((focus - 3) / (TOK.length - 4))
    // attention arcs from the focus token back to earlier tokens
    for (let j = 0; j < focus; j++) {
      const wgt = Math.pow(0.5 + 0.5 * Math.sin(t * 1.7 + j * 2.1 + focus), 3)
      const x1 = xs[focus] + ws[focus] / 2 - shift, x0 = xs[j] + ws[j] / 2 - shift
      c.strokeStyle = alpha(pal.acc, 0.1 + wgt * 0.85); c.lineWidth = 1 + wgt * 3
      c.beginPath(); c.moveTo(x0, ty - 14)
      c.quadraticCurveTo((x0 + x1) / 2, ty - 14 - Math.abs(x1 - x0) * 0.55, x1, ty - 14); c.stroke()
    }
    TOK.forEach((s, i) => {
      const bx = xs[i] - shift
      const f = i === focus
      c.fillStyle = f ? pal.acc : i < focus ? alpha(pal.fg, 0.1) : 'transparent'
      c.fillRect(bx, ty - 13, ws[i], 26)
      c.strokeStyle = i <= focus ? alpha(pal.fg, 0.5) : alpha(pal.fg, 0.18); c.lineWidth = 1
      c.strokeRect(bx, ty - 13, ws[i], 26)
      c.fillStyle = f ? pal.bg : i <= focus ? pal.fg : alpha(pal.fg, 0.35)
      c.fillText(s, bx + 7, ty)
    })
    // Disc's three heads
    const target = [0.25 + 0.55 * hash(focus * 3.1), 0.15 + 0.5 * hash(focus * 5.7), 0.1 + 0.6 * hash(focus * 9.3)]
    const names = ['malicious', 'spoofed', 'bot']
    const bx = w * 0.56, bw = w * 0.36
    names.forEach((n, i) => {
      heads[i] += (target[i] - heads[i]) * 0.06
      const y = h * (0.1 + i * 0.11)
      c.fillStyle = pal.muted; c.fillText(n, bx, y)
      c.fillStyle = alpha(pal.fg, 0.1); c.fillRect(bx + bw * 0.34, y - 5, bw * 0.66, 10)
      c.fillStyle = heads[i] > 0.62 ? pal.acc : pal.acc2; c.fillRect(bx + bw * 0.34, y - 5, bw * 0.66 * heads[i], 10)
    })
    c.strokeStyle = alpha(pal.fg, 0.5); c.beginPath(); c.moveTo(bx + bw * (0.34 + 0.66 * 0.62), h * 0.06); c.lineTo(bx + bw * (0.34 + 0.66 * 0.62), h * 0.36); c.stroke()
    if (Math.max(...heads) > 0.62) { c.fillStyle = pal.acc; c.fillText('flagged: Tyto investigates', bx, h * 0.42) }
    else { c.fillStyle = pal.muted; c.fillText('below threshold', bx, h * 0.42) }
    c.fillStyle = pal.muted; c.font = serif(Math.max(12, w * 0.025)); c.fillText('one-way flow, read as a sentence', w * 0.04, h * 0.92)
  }
}

// ---------------- Surface: Stemlight, seen from above ----------------
// You in the middle, eight instruments in a ring, each with a live level. The one you look at glides in;
// every few seconds one is held in a fist: its dot goes hollow and its level freezes.
function stemlight(): Draw {
  return (c, w, h, t) => {
    const cx = w * 0.5, cy = h * 0.47, R = Math.min(w * 0.36, h * 0.36)
    const look = Math.floor(t / 4) % 8, held = (look + 3) % 8
    const glide = smooth(clamp01((t % 4) / 1.2))
    c.strokeStyle = alpha(pal.fg, 0.18); c.lineWidth = 1
    c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.stroke()
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + (i / 8) * TAU
      const r = R * (i === look ? 1 - 0.28 * glide : 1)
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r
      const frozen = i === held
      const lv = frozen ? 0.55 : 0.25 + 0.75 * Math.abs(Math.sin(t * (1.3 + hash(i) * 1.7) + i)) * (0.6 + 0.4 * Math.sin(t * 0.7 + i * 2))
      // level: a short radial bar pointing outward
      const l0 = 10, l1 = l0 + lv * R * 0.32
      c.lineWidth = 2
      c.strokeStyle = frozen ? alpha(pal.fg, 0.35) : i === look ? pal.acc : alpha(pal.fg, 0.75)
      if (frozen) c.setLineDash([2, 3])
      c.beginPath(); c.moveTo(x + Math.cos(a) * l0, y + Math.sin(a) * l0); c.lineTo(x + Math.cos(a) * l1, y + Math.sin(a) * l1); c.stroke()
      c.setLineDash([])
      c.beginPath(); c.arc(x, y, 5, 0, TAU)
      if (frozen) { c.lineWidth = 1.5; c.strokeStyle = pal.fg; c.stroke() }
      else { c.fillStyle = i === look ? pal.acc : pal.fg; c.fill() }
    }
    // the listener and where they are looking
    const la = -Math.PI / 2 + (look / 8) * TAU
    c.fillStyle = alpha(pal.acc, 0.1)
    c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R * 0.62, la - 0.22, la + 0.22); c.closePath(); c.fill()
    c.strokeStyle = pal.fg; c.lineWidth = 1.5
    c.beginPath(); c.arc(cx, cy, 7, 0, TAU); c.stroke()
    c.font = mono(Math.max(9, w * 0.015)); c.textBaseline = 'middle'; c.fillStyle = pal.muted
    c.fillText('you', cx + 12, cy + 12)
    c.fillText('● playing   ○ held in a fist', w * 0.04, h * 0.94)
  }
}

// ---------------- Surface: CutCheck's verdicts ----------------
// A photo frame with the hair read as a few clean strokes, and the verdict for each cut beside it.
// The row being checked moves down the list; every verdict is there from the start.
function cutcheck(): Draw {
  const CUTS = ['Textured crop', 'Curtains', 'Wolf cut', 'Buzz cut', 'Slick back']
  const V = ['works', 'maybe', 'won\\'t', 'works', 'maybe']
  return (c, w, h, t) => {
    // photo frame: corner marks only
    const fx = w * 0.06, fy = h * 0.14, fw = w * 0.38, fh = h * 0.68, k = 14
    c.strokeStyle = pal.fg; c.lineWidth = 1.5
    for (const [x, y, dx, dy] of [[fx, fy, 1, 1], [fx + fw, fy, -1, 1], [fx, fy + fh, 1, -1], [fx + fw, fy + fh, -1, -1]]) {
      c.beginPath(); c.moveTo(x + dx * k, y); c.lineTo(x, y); c.lineTo(x, y + dy * k); c.stroke()
    }
    // the person: a face in one line, sunglasses and a smirk, and a side-swept crop filled solid
    const hx = fx + fw / 2, hy = fy + fh * 0.53, r = Math.min(fw, fh) * 0.27
    // k scales a shape about the hair's centre, for the dashed outline drawn just outside it
    const X = (u: number, k = 1) => hx + u * r * k, Y = (v: number, k = 1) => hy + (-0.6 + (v + 0.6) * k) * r
    const bz = (k: number, ...p: number[]) => c.bezierCurveTo(X(p[0], k), Y(p[1], k), X(p[2], k), Y(p[3], k), X(p[4], k), Y(p[5], k))
    // shoulders and neck
    c.strokeStyle = pal.fg; c.lineWidth = 1.5
    c.beginPath(); c.moveTo(X(-0.28), Y(0.85)); c.lineTo(X(-0.3), Y(1.25))
    c.bezierCurveTo(X(-0.9), Y(1.35), X(-1.45), Y(1.5), X(-1.6), fy + fh - 2); c.stroke()
    c.beginPath(); c.moveTo(X(0.28), Y(0.85)); c.lineTo(X(0.3), Y(1.25))
    c.bezierCurveTo(X(0.9), Y(1.35), X(1.45), Y(1.5), X(1.6), fy + fh - 2); c.stroke()
    // ears, then the face
    c.fillStyle = pal.bg
    for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(X(sd * 0.8), Y(0.02), r * 0.13, r * 0.2, 0, 0, TAU); c.fill(); c.stroke() }
    c.beginPath(); c.moveTo(X(0), Y(-1))
    bz(1, 0.5, -1, 0.8, -0.7, 0.8, -0.25); bz(1, 0.8, 0.3, 0.55, 0.85, 0, 1)
    bz(1, -0.55, 0.85, -0.8, 0.3, -0.8, -0.25); bz(1, -0.8, -0.7, -0.5, -1, 0, -1)
    c.fill(); c.stroke()
    // sunglasses
    c.fillStyle = pal.fg
    c.beginPath(); c.roundRect(X(-0.62), Y(-0.3), r * 0.5, r * 0.26, r * 0.08); c.roundRect(X(0.12), Y(-0.3), r * 0.5, r * 0.26, r * 0.08); c.fill()
    c.beginPath(); c.moveTo(X(-0.12), Y(-0.24)); c.lineTo(X(0.12), Y(-0.24)); c.stroke()
    c.strokeStyle = alpha(pal.bg, 0.7); c.lineWidth = 1
    c.beginPath(); c.moveTo(X(-0.5), Y(-0.22)); c.lineTo(X(-0.4), Y(-0.12)); c.moveTo(X(0.24), Y(-0.22)); c.lineTo(X(0.34), Y(-0.12)); c.stroke()
    // nose and smirk
    c.strokeStyle = pal.fg; c.lineWidth = 1.25
    c.beginPath(); c.moveTo(X(0.02), Y(-0.02)); c.lineTo(X(-0.06), Y(0.24)); c.lineTo(X(0.06), Y(0.26)); c.stroke()
    c.lineWidth = 1.5
    c.beginPath(); c.moveTo(X(-0.14), Y(0.5)); c.quadraticCurveTo(X(0.06), Y(0.58), X(0.24), Y(0.44)); c.stroke()
    // hair: one filled shape, a crop with volume on top and the fringe swept down to the right
    const hair = (k: number) => {
      c.beginPath(); c.moveTo(X(-0.84, k), Y(-0.05, k))
      bz(k, -0.98, -0.95, -0.55, -1.52, 0.1, -1.38)
      bz(k, 0.72, -1.28, 0.98, -0.85, 0.84, -0.2)
      bz(k, 0.62, -0.32, 0.25, -0.48, -0.15, -0.72)
      bz(k, -0.45, -0.82, -0.72, -0.55, -0.74, -0.05)
      c.closePath()
    }
    hair(1); c.fillStyle = pal.fg; c.fill()
    // the app's read of the hair: a dashed green outline just outside it
    c.setLineDash([3, 4]); c.lineDashOffset = -t * 6
    hair(1.14); c.strokeStyle = pal.acc; c.lineWidth = 1.25; c.stroke()
    c.setLineDash([])
    // the scan: a thin green line moving down the frame
    const sy = fy + ((t * 0.35) % 1) * fh
    c.strokeStyle = alpha(pal.acc, 0.8); c.lineWidth = 1
    c.beginPath(); c.moveTo(fx + 4, sy); c.lineTo(fx + fw - 4, sy); c.stroke()

    // verdict table
    const lx = w * 0.52, rw = w * 0.4, row = h * 0.12, top = h * 0.2
    const cur = Math.floor(t / 1.6) % CUTS.length
    c.textBaseline = 'middle'
    CUTS.forEach((name, i) => {
      const y = top + i * row
      c.strokeStyle = alpha(pal.fg, 0.15); c.lineWidth = 1
      c.beginPath(); c.moveTo(lx, y + row / 2); c.lineTo(lx + rw, y + row / 2); c.stroke()
      if (i === cur) { c.fillStyle = pal.acc; c.fillRect(lx - 10, y - row * 0.28, 2, row * 0.56) }
      c.fillStyle = pal.fg; c.font = serif(Math.max(13, w * 0.028)); c.fillText(name, lx, y)
      const v = V[i]
      c.font = mono(Math.max(9, w * 0.015))
      const tw = c.measureText(v).width
      c.fillStyle = v === 'works' ? pal.acc : v === 'maybe' ? pal.fg : pal.muted
      c.fillText(v, lx + rw - tw, y)
    })
    c.fillStyle = pal.muted; c.font = mono(Math.max(9, w * 0.015))
    c.fillText('try-on only where it works', lx, top + CUTS.length * row + row * 0.2, w - lx - 8)
  }
}

// ---------------- Surface: KSP Copilot turning a question into a safe query ----------------
function ksp(): Draw {
  const Q = 'How many open cases are there in Mysuru division this year?'
  const SQL: [string, string][] = [
    ['template', 'count_open_by_division'], ['', ''],
    ['SELECT', ' count(*) FROM fir'], ['WHERE', ' division_id = $1'], ['  AND', " status = 'open'"], ['  AND', ' year = $2'], ['', ''],
    ['params', ' [mysuru, 2026]'],
  ]
  return (c, w, h, t) => {
    const cyc = t % 10
    const pad = w * 0.06
    c.textBaseline = 'top'
    // question bubble, typed out
    const typed = Q.slice(0, Math.floor(clamp01(cyc / 2.2) * Q.length))
    c.font = serif(Math.max(13, w * 0.03))
    const bw = Math.min(w * 0.72, c.measureText(Q).width + 32)
    const bx = w - pad - bw
    c.fillStyle = alpha(pal.acc2, 0.14); c.strokeStyle = pal.acc2; c.lineWidth = 1.5
    c.beginPath(); c.roundRect(bx, pad, bw, w * 0.1, 14); c.fill(); c.stroke()
    c.fillStyle = pal.fg
    wrap(c, typed + (cyc < 2.4 && Math.floor(t * 3) % 2 ? '|' : ''), bx + 16, pad + 12, bw - 32, Math.max(16, w * 0.036))

    // the query that actually runs
    const shown = Math.floor(clamp01((cyc - 2.5) / 2.2) * SQL.length)
    c.font = mono(Math.max(9, w * 0.019))
    SQL.slice(0, shown).forEach(([k, v], i) => {
      const y = pad + w * 0.15 + i * Math.max(14, w * 0.03)
      c.fillStyle = k === 'template' || k === 'params' ? pal.muted : pal.acc2
      c.fillText(k, pad, y)
      c.fillStyle = pal.fg
      const kw = c.measureText(k).width
      const parts = v.split(/(\\$\\d)/)
      let x = pad + kw
      parts.forEach((s) => { c.fillStyle = s.startsWith('$') ? pal.acc : pal.fg; c.fillText(s, x, y); x += c.measureText(s).width })
    })
    // cited answer
    if (cyc > 5.2) {
      const a = clamp01((cyc - 5.2) / 0.5)
      const y = h - pad - w * 0.13
      c.globalAlpha = a
      c.fillStyle = alpha(pal.acc, 0.12); c.strokeStyle = pal.acc
      c.beginPath(); c.roundRect(pad, y, w * 0.6, w * 0.13, 14); c.fill(); c.stroke()
      c.fillStyle = pal.fg; c.font = serif(Math.max(15, w * 0.036)); c.fillText('214 open cases.', pad + 16, y + 12)
      c.fillStyle = pal.muted; c.font = mono(Math.max(8, w * 0.016)); c.fillText('sources: 214 FIR records, synthetic data', pad + 16, y + w * 0.075)
      c.globalAlpha = 1
    }
  }
}
function wrap(c: CanvasRenderingContext2D, s: string, x: number, y: number, mw: number, lh: number) {
  let line = ''
  for (const word of s.split(' ')) {
    const test = line ? line + ' ' + word : word
    if (c.measureText(test).width > mw && line) { c.fillText(line, x, y); y += lh; line = word } else line = test
  }
  c.fillText(line, x, y)
}

// ---------------- Surface: the scroll-study ribbon ----------------
function ribbon(): Draw {
  let vx = 0, lastMx: number | null = null
  return (c, w, h, t, _p, m) => {
    if (m && lastMx !== null) vx += (m.x - lastMx) * 0.02
    lastMx = m ? m.x : null
    vx *= 0.94
    const N = 12, cw = w * 0.15, cy = h * 0.5
    const off = (t * 40 + vx * 40) % (N * cw)
    const twist = (x: number) => {
      let a = Math.sin(x * 0.005 + t * 0.5) * 1.1 + vx * 0.08
      if (m) a += Math.exp(-((x - m.x) ** 2) / (2 * 70 * 70)) * 1.6
      return a
    }
    const yc = (x: number) => cy + Math.sin(x * 0.004 + t * 0.8) * h * 0.08
    for (let i = 0; i < N + 2; i++) {
      const x0 = i * cw - off - cw
      const S = 5
      for (let s = 0; s < S; s++) {
        const xa = x0 + (s / S) * (cw - 3), xb = x0 + ((s + 1) / S) * (cw - 3)
        const ca = Math.cos(twist(xa)), cb = Math.cos(twist(xb))
        const ha = h * 0.24 * ca, hb = h * 0.24 * cb
        const front = (ca + cb) / 2
        c.fillStyle = front > 0 ? alpha(i % 2 ? pal.acc : pal.acc2, 0.25 + 0.7 * front) : alpha(pal.fg, 0.12 - front * 0.2)
        c.beginPath()
        c.moveTo(xa, yc(xa) - ha); c.lineTo(xb + 0.6, yc(xb) - hb); c.lineTo(xb + 0.6, yc(xb) + hb); c.lineTo(xa, yc(xa) + ha)
        c.closePath(); c.fill()
      }
    }
  }
}

const ART: Record<string, () => Draw> = { voidwalker, hoistway, gitcoord, homelab, tripwire, tyto, stemlight, cutcheck, ksp, ribbon }

/** Size each canvas, track its scroll progress, and only draw the ones on screen. */
export function mountArt(reduced: boolean) {
  const items = [...document.querySelectorAll<HTMLCanvasElement>('canvas[data-art]')].map((cv) => {
    const it = { cv, c: cv.getContext('2d')!, draw: ART[cv.dataset.art!](), th: THEMES[cv.closest<HTMLElement>('[data-theme]')!.dataset.theme!], w: 0, h: 0, dpr: 1, p: 0, on: false, warm: false, m: null as null | { x: number; y: number } }
    new ResizeObserver(() => {
      it.dpr = Math.min(devicePixelRatio, 2)
      it.w = cv.clientWidth; it.h = cv.clientHeight
      cv.width = it.w * it.dpr; cv.height = it.h * it.dpr
    }).observe(cv)
    // The surface gallery scrolls sideways while pinned, so its canvases count as on screen for the whole section.
    const inGallery = !!cv.closest('.gallery')
    ScrollTrigger.create({
      trigger: inGallery ? '#surface' : cv.closest('figure')!, start: 'top bottom', end: 'bottom top',
      onUpdate: (s) => { it.p = s.progress }, onToggle: (s) => { it.on = s.isActive },
    })
    cv.parentElement!.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); it.m = { x: e.clientX - r.left, y: e.clientY - r.top } })
    cv.parentElement!.addEventListener('pointerleave', () => { it.m = null })
    return it
  })
  // Hoistway is driven by scroll, so it should run 0..1 across its own figure, not the viewport.
  const hoist = items.find((i) => i.cv.dataset.art === 'hoistway')
  if (hoist) ScrollTrigger.create({ trigger: hoist.cv, start: 'top 85%', end: 'bottom 15%', onUpdate: (s) => { hoist.p = s.progress } })
  gsap.ticker.add((time) => {
    // Each drawing is drawn once while the loader is up, one a frame: the first fillText at a new font and size
    // rasterises its glyphs, which stalled the frame the drawing first scrolled into view.
    const cold = items.find((i) => !i.warm && !i.on && i.w)
    if (cold) { cold.warm = true; Object.assign(pal, cold.th); cold.c.setTransform(cold.dpr, 0, 0, cold.dpr, 0, 0); cold.draw(cold.c, cold.w, cold.h, 0, 0, null) }
    for (const it of items) {
      if (!it.on || !it.w) continue
      it.warm = true
      Object.assign(pal, it.th) // each drawing uses its own chapter's colours
      it.c.setTransform(it.dpr, 0, 0, it.dpr, 0, 0)
      it.c.clearRect(0, 0, it.w, it.h)
      it.draw(it.c, it.w, it.h, reduced ? 6 : time, it.p, it.m)
    }
  })
}
`,p8=(e,t,n)=>{let r=e.split(`
`),i=r.findIndex(e=>e.startsWith(`function ${t}(`)||e.startsWith(`export function ${t}(`));return r.slice(i,i+n).join(`
`)},m8={hero:{path:`portfolio/src/motion.ts`,code:`// The wave under my name is these bits.
${p8(`import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { pixel, setGlyph, glitchOnHover } from './pixel'
import { bgState } from './bg'

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin)

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)]

/** The hero holds at its bottom while the camera dives into the chip behind it (bg.ts reads bgState.dive),
 *  and its text lifts away. The dive ends on the die, which is Wire's background, so Wire follows with no seam. */
export function setupDive() {
  // Lenis already smooths the wheel, so with a mouse the dive is the scroll position itself: easing it again made it
  // trail the scroll. Touch scrolling isn't smoothed by Lenis, so there the dive follows lightly, capped at 1.6 of
  // the dive a second, so a flick still shows the lid turning to glass instead of landing inside the chip.
  const touch = matchMedia('(pointer: coarse)').matches
  let target = 0, last = 0
  gsap.ticker.add((t) => {
    const dt = Math.min(0.1, t - last); last = t
    if (!touch) { bgState.dive = target; return }
    const step = (target - bgState.dive) * (1 - Math.exp(-dt * 12)), cap = 1.6 * dt
    bgState.dive += Math.max(-cap, Math.min(cap, step))
    if (Math.abs(target - bgState.dive) < 1e-4) bgState.dive = target
  })
  // the bar's full name waits until the big name has mostly faded, so the name is never on screen twice
  const named = (s: ScrollTrigger) => document.documentElement.toggleAttribute('data-named', s.progress > 0.35)
  gsap.timeline({
    scrollTrigger: { trigger: '.hero', start: 'bottom bottom', end: '+=180%', pin: true, scrub: true, onRefresh: named,
      onUpdate: (s) => { target = Math.min(1, s.progress / 0.85); named(s) } },
  })
    .to('.hero-in', { y: () => -innerHeight * 0.18, opacity: 0, ease: 'power1.in', duration: 0.45 }, 0)
    .to({}, { duration: 0.55 })
}

/** The surface gallery: a pinned stack of cards; each scroll step throws the top card off and settles the next.
 *  Created first so later triggers measure the pin spacer. */
export function setupGallery() {
  const mm = gsap.matchMedia()
  mm.add('(min-width: 900px)', () => {
    const cards = gsap.utils.toArray<HTMLElement>('.panel')
    const tilt = [-2.5, 1.8, -1.2, 2.4]
    // cards further down the stack sit lower, smaller and turned a little
    cards.forEach((c, i) => gsap.set(c, { zIndex: cards.length - i, y: i * 16, scale: 1 - i * 0.035, rotate: tilt[i % 4] }))
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: { trigger: '.gallery', pin: true, start: 'top top', end: () => '+=' + innerHeight * (cards.length - 1), scrub: 1, invalidateOnRefresh: true },
    })
    cards.slice(0, -1).forEach((c, i) => {
      tl.to(c, { yPercent: -135, rotate: tilt[i % 4] * 4 - 6, duration: 1 }, i)
      cards.slice(i + 1).forEach((n, j) => tl.to(n, { y: j * 16, scale: 1 - j * 0.035, rotate: j ? tilt[(i + 1 + j) % 4] : 0, duration: 1 }, i))
    })
  })
}

/** Hero bit wave: the name as the ASCII bits a wire carries. */
export function setupBits(reduced: boolean) {
  const NAME = 'BANIT'
  const bits = [...NAME].map((c) => c.charCodeAt(0).toString(2).padStart(8, '0')).join('')
  const bw = 400 / bits.length
  const lvl = (b: string) => (b === '1' ? 4 : 36)
  document.querySelector('.wave path')!.setAttribute('d', \`M0 \${lvl(bits[0])}\` + [...bits].map((b, i) => \` V\${lvl(b)} H\${(i + 1) * bw}\`).join(''))
  document.querySelector('.bytes')!.innerHTML = [...NAME].map((c, i) => \`<span><b>\${c}</b><i>\${bits.slice(i * 8, i * 8 + 8)}</i></span>\`).join('')
  if (reduced) return
  // the wave keeps "transmitting": the bits scroll through a window
  gsap.fromTo('.wave', { clipPath: 'inset(-10% 100% -10% 0)' }, { clipPath: 'inset(-10% 0% -10% 0)', duration: 1.6, ease: 'power2.inOut', delay: 0.9 })
}

export function setupMotion(reduced: boolean) {
  // Counters in Tripwire's result table count up once.
  // Big numbers are bit-grid type too.
  $('[data-pixel]:not([data-count])').forEach((el) => { if (!el.matches('.name, h2')) pixel(el) })
  $('[data-count]').forEach((el) => {
    const to = +el.dataset.count!
    const money = !Number.isInteger(to)
    const fmt = (v: number) => el.dataset.format!.replace('#', money ? v.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : String(Math.round(v)))
    pixel(el, fmt(to))
    if (reduced) return
    const o = { v: 0 }
    pixel(el, fmt(0))
    gsap.to(o, { v: to, duration: 2.2, ease: 'expo.out', onUpdate: () => { pixel(el, fmt(o.v)) }, scrollTrigger: { trigger: el, start: 'top 85%' } })
  })
  // The name and the layer names: rendered now so nothing reflows when the motion starts.
  const nameWords = $('.name > span')
  const nameGlyphs = nameWords.flatMap((w) => pixel(w))
  nameWords.forEach(glitchOnHover)
  const layerGlyphs = new Map($('h2[data-pixel]').map((el) => [el, pixel(el)] as const))
  layerGlyphs.forEach((_, el) => glitchOnHover(el))
  bgState.print = reduced ? 1 : 0

  if (reduced) return

  // ---------- hero: one orchestrated entrance, after the loader lifts ----------
  const intro = SplitText.create('.intro', { type: 'lines', mask: 'lines' })
  const hero = gsap.timeline({ paused: true })
    .to(bgState, { print: 1, duration: 2.2, ease: 'power2.out' }, 0)
    .from(nameGlyphs.flatMap((g) => [...g.children]), { opacity: 0, duration: 0.01, ease: 'steps(1)', stagger: { each: 0.0035, from: 'random' } }, 0.1)
    .from(intro.lines, { yPercent: 105, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, 0.7)
    .from('.sub', { opacity: 0, duration: 1 }, 1.1)
    .from('.bytes span', { opacity: 0, y: 8, stagger: 0.08, duration: 0.5 }, 0.9)

  // ---------- a different entrance for each layer's name ----------
  const fx: Record<string, (el: HTMLElement) => void> = {
    // Wire: bits resolve into letters
    scramble: (el) => {
      const gs = layerGlyphs.get(el)!
      gs.forEach((g) => setGlyph(g, '0'))
      const o = { p: 0 }
      gsap.to(o, {
        p: 1, duration: 1.8, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%' },
        onUpdate: () => gs.forEach((g, i) => setGlyph(g, o.p >= 0.3 + 0.7 * (i + 1) / gs.length ? g.dataset.ch! : Math.random() < 0.5 ? '0' : '1')),
      })
    },
    // Kernel: letters drop down the shaft and level one by one
    drop: (el) => {
      gsap.from(layerGlyphs.get(el)!, { yPercent: -120, duration: 1.1, ease: 'bounce.out', stagger: 0.12, scrollTrigger: { trigger: el, start: 'top 82%' } })
    },
    // Infrastructure: letters arrive in a queue as you scroll
    queue: (el) => {
      gsap.from(layerGlyphs.get(el)!, { x: (i: number) => 260 + i * 70, opacity: 0, ease: 'power2.out', stagger: 0.04, scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 45%', scrub: 1 } })
    },
    // Guard: an alarm trips across the word
    alarm: (el) => {
      const chars = layerGlyphs.get(el)!
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%' } })
      tl.from(chars, { opacity: 0, duration: 0.05, stagger: { each: 0.09, from: 'random' }, ease: 'steps(1)' })
        .fromTo(chars, { color: 'var(--acc)' }, { color: 'var(--fg)', duration: 0.9, stagger: 0.05 })
        .to(el, { keyframes: { x: [0, -10, 9, -6, 4, 0] }, duration: 0.45, ease: 'none' }, 0.35)
    },
    // Mind: letters come into focus
    focus: (el) => {
      gsap.from(layerGlyphs.get(el)!, { filter: 'blur(18px)', scale: 1.7, opacity: 0, duration: 1.4, ease: 'power3.out', stagger: { each: 0.1, from: 'random' }, scrollTrigger: { trigger: el, start: 'top 80%' } })
    },
    // Surface: letters roll up like a wave breaking, tied to scroll
    wave: (el) => {
      const s = SplitText.create(el, { type: 'chars' })
      gsap.from(s.chars, { rotateX: -100, yPercent: 60, opacity: 0, transformOrigin: '50% 100%', stagger: 0.06, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 50%', scrub: 1 } })
    },
    // Contact: words rise
    rise: (el) => {
      const s = SplitText.create(el, { type: 'words', mask: 'words' })
      gsap.from(s.words, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 80%' } })
    },
  }
  $('[data-fx]').forEach((el) => fx[el.dataset.fx!](el))

  // ---------- smaller pieces, each with its own motion ----------
  // ledes and one-line summaries: lines slide out of a mask
  $('.lede, .what').forEach((el) => {
    const s = SplitText.create(el, { type: 'lines', mask: 'lines' })
    gsap.from(s.lines, { yPercent: 105, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 88%' } })
  })
  // the tools line types itself out
  $('.tools').forEach((el) => {
    const text = el.textContent!
    // same-length placeholder: monospace keeps the layout (and the trace pads) from shifting
    el.textContent = text.replace(/\\S/g, '·')
    gsap.to(el, { scrambleText: { text, chars: 'lowerCase', speed: 0.8 }, duration: 1.4, ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%' } })
  })
  // body copy: a soft unblur, not the usual slide
  $('.copy > p:not(.what):not(.links), .copy .result').forEach((el) => {
    gsap.from(el, { opacity: 0, filter: 'blur(6px)', duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' } })
  })
  // art frames open like a shutter, then drift against the scroll
  $('.project .art').forEach((fig) => {
    const cv = fig.querySelector('canvas')!
    gsap.fromTo(cv, { clipPath: 'inset(50% 0 50% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: fig, start: 'top 80%' } })
    gsap.fromTo(fig, { y: 70 }, { y: -70, ease: 'none', scrollTrigger: { trigger: fig.closest('.project'), start: 'top bottom', end: 'bottom top', scrub: true } })
  })
  // the AI depth ladder fills as you read down it
  const ladder = document.querySelector<HTMLElement>('.depth ol')!
  gsap.fromTo(ladder, { '--fill': 0 }, { '--fill': 1, ease: 'none', scrollTrigger: { trigger: ladder, start: 'top 75%', end: 'bottom 60%', scrub: true } })
  $('.depth li').forEach((li) => gsap.from(li, { x: -50, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 85%' } }))
  // kitchen note: words drift up like steam
  const kitchen = SplitText.create('.kitchen p', { type: 'words' })
  gsap.from(kitchen.words, { y: () => 20 + Math.random() * 30, opacity: 0, filter: 'blur(4px)', duration: 1.4, ease: 'power2.out', stagger: { each: 0.03, from: 'random' }, scrollTrigger: { trigger: '.kitchen', start: 'top 85%' } })

  // contact links lean toward the pointer
  $('.reach a').forEach((a) => {
    const x = gsap.quickTo(a, 'x', { duration: 0.5, ease: 'power3' })
    const y = gsap.quickTo(a, 'y', { duration: 0.5, ease: 'power3' })
    a.addEventListener('pointermove', (e) => { const r = a.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.35); y((e.clientY - r.top - r.height / 2) * 0.5) })
    a.addEventListener('pointerleave', () => { x(0); y(0) })
  })

  // custom cursor ring: grows over links and drawings
  const cur = document.querySelector<HTMLElement>('.cursor')!
  if (matchMedia('(pointer: fine)').matches) {
    const cx = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' })
    const cy = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' })
    addEventListener('pointermove', (e) => {
      cx(e.clientX); cy(e.clientY)
      const t = e.target as Element
      cur.classList.toggle('big', !!t.closest('a'))
      cur.classList.toggle('art', !!t.closest('canvas'))
    })
    document.body.classList.add('has-cursor')
  }


  return () => hero.play()
}
`,`setupBits`,6)}`},wire:{path:`voidwalker/capture-engine/sniffer.c`,code:`// 2. Bind directly to the Hardware
sock_raw = socket(AF_PACKET, SOCK_RAW, htons(ETH_P_ALL));

// 3. The Infinite Capture Loop
while (1) {
    ssize_t packet_size = recvfrom(sock_raw, buffer, sizeof(buffer), 0,
                                   (struct sockaddr *)&src, &src_len);
    if (packet_size <= 0) continue;

    // Drop frames this host transmitted; we only want what's on the wire inbound.
    if (src.sll_pkttype == PACKET_OUTGOING) continue;

    struct ethhdr *eth = (struct ethhdr *)buffer;

    // Calculate next slot in the ring
    uint32_t next_head = (ring->head + 1) % RING_SIZE;

    // Write the data
    memcpy(ring->entries[next_head].src_mac, eth->h_source, 6);
    ring->entries[next_head].length = (uint32_t)packet_size;

    // Publish the pointer only after the entry is fully written.
    // Release store stops the compiler hoisting this above the memcpy at -O2.
    __atomic_store_n(&ring->head, next_head, __ATOMIC_RELEASE);
}`},kernel:{path:`portfolio/src/art.ts`,code:`// Hoistway's source is private (demo on request).
// This is the drawing beside it, from this site.
${p8(f8,`hoistway`,18)}`},infra:{path:`homelab-control-plane/healthcheck.sh`,code:`problems=()

# Root disk usage.
disk="$(df --output=pcent / | tail -1 | tr -dc '0-9')"
[ "\${disk:-0}" -ge "$DISK_THRESHOLD" ] && problems+=("disk \${disk}% ≥ \${DISK_THRESHOLD}%")

# Docker daemon + any container reporting unhealthy.
if command -v docker >/dev/null; then
  if docker info >/dev/null 2>&1; then
    unhealthy="$(docker ps --filter health=unhealthy --format '{{.Names}}' | paste -sd, -)"
    [ -n "$unhealthy" ] && problems+=("unhealthy containers: $unhealthy")
  else
    problems+=("docker daemon down")
  fi
fi

# Tailscale link.
if command -v tailscale >/dev/null; then
  tailscale status >/dev/null 2>&1 || problems+=("tailscale down")
fi`},guard:{path:`portfolio/src/art.ts`,code:`// Tripwire's source is private (demo on request).
// This is the drawing beside it, from this site.
${p8(f8,`tripwire`,18)}`},mind:{path:`portfolio/src/art.ts`,code:`// Tyto and Disc are private (demo on request).
// This is the drawing beside them, from this site.
${p8(f8,`tyto`,18)}`},surface:{path:`stemlight/src/input/handmath.ts`,code:`/** 0 straight .. 1 fully curled, from the angles between the finger's four bones; null if a joint is missing. */
export function fingerCurl(joints: JointMap, finger: (typeof FINGERS)[number]): number | null {
  const points = SEGMENTS.map((s) => joints[\`\${finger}-finger-\${s}\`]);
  if (points.some((p) => !p)) return null;
  const p = points as Vec3[];
  let bend = 0;
  for (let i = 2; i < p.length; i++) bend += angleDeg(sub(p[i - 1], p[i - 2]), sub(p[i], p[i - 1]));
  return Math.min(1, bend / FULL_CURL_DEG);
}

/**
 * The single curl the fist rule uses: the second-lowest of the four finger curls, so
 * \`handCurl >= x\` exactly when at least 3 of the 4 fingers curl to x or more.
 */
export function handCurl(curls: readonly number[]): number {
  return [...curls].sort((a, b) => a - b)[1];
}`},contact:{path:`contact.md`,code:`# Get in touch

I'm looking for internships on any layer
you just scrolled through. If you're building
something that has to work, I'd like to hear
about it.

- [LinkedIn](https://www.linkedin.com/in/banit-sriram-ambati-0447893b3)
- [GitHub](https://github.com/banitsriram)`}},h8=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`),g8=[`####.#...##...#####.#...##...#####.`,`.#####....#.....###.....#....#####.`,`.###.#...##...#######...##...##...#`],_8=`0123456789abcdef{}<>/*=+;`,ex=()=>_8[Math.random()*25|0],tx=e=>`500 ${e}px "Martian Mono Variable", ui-monospace, monospace`,nx=`modulepreload`,rx={},ix={},ax=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ox=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return ax(rx,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ix[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:nx,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ix[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ix[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};K.registerPlugin(Z),Z.config({ignoreMobileResize:!0}),history.scrollRestoration=`manual`,Z.clearScrollMemory(`manual`),location.hash||scrollTo(0,0);var sx=matchMedia(`(prefers-reduced-motion: reduce)`).matches,cx=function(e){let t=document.querySelector(`.loader`);if(e)return t.remove(),{progress:e=>{},finish:e=>e()};let n=t.querySelector(`svg`),r=[];for(let e=0;e<35;e++){let t=7+e%5+.5,n=Math.floor(e/5)+.5;r.push(`<rect class="on mid" x="${t-.43}" y="${n-.43}" width="0.86" height="0.86"/>`)}for(let e of[0,2])for(let t=0;t<35;t++)if(g8[e][t]===`#`){let n=e*7+t%5+.5,i=Math.floor(t/5)+.5;r.push(`<rect class="on side" x="${n-.43}" y="${i-.43}" width="0.86" height="0.86"/>`)}n.innerHTML=r.join(``)+`<circle class="track" cx="9.5" cy="3.5" r="12.5"/><circle class="ring" cx="9.5" cy="3.5" r="12.5" pathLength="1" transform="rotate(-90 9.5 3.5)"/><circle class="spin" cx="9.5" cy="3.5" r="12.5" pathLength="1"/>`;let i=function(e){let t=document.createElement(`canvas`);t.className=`cubes`,e.prepend(t);let n=t.getContext(`2d`),r=0,i=0,a=0,o=1,s={turn:0,ext:0,tunnel:1,flip:0},c={x:0,y:0,tx:0,ty:0},l=()=>{o=Math.min(devicePixelRatio,2),r=innerWidth,i=innerHeight,t.width=r*o,t.height=i*o};l(),addEventListener(`resize`,l);let u=e=>{c.tx=e.clientX/r-.5,c.ty=e.clientY/i-.5};addEventListener(`pointermove`,u);let d=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},f=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},p=(e,t,n,r=1)=>`rgba(${e[0]+(t[0]-e[0])*n|0},${e[1]+(t[1]-e[1])*n|0},${e[2]+(t[2]-e[2])*n|0},${r})`,m=[163,36,44],h=[110,15,22],g=[58,21,25],_=[226,222,212],v=[200,105,47],y=[62,59,55],b=[96,92,86],x=[13,11,11],S=[36,28,27],C=[18,17,16],w=[27,26,24],T=[33,31,29],E=(e,t)=>{let n=1-(r-e)/(r*.62)-t/(i*.62),a=1-e/(r*.62)-(i-t)/(i*.62);return Math.max(n,a)},D=e=>{let t=s.tunnel;if(t<=0)return;let a=r/2,o=i/2,c=e=>p(m,y,s.turn,e*t);n.lineWidth=1,n.strokeStyle=c(.55),n.beginPath();for(let e=0;e<24;e++){let t=e/24,s=Math.floor(t*4),c=t*4%1,l=s===0?c:s===1?1:s===2?1-c:0,u=s===0?0:s===1?c:s===2?1:1-c,d=(l-.5)*r,f=(u-.5)*i;n.moveTo(a+d*1.2,o+f*1.2),n.lineTo(a+d*1.7/26,o+f*1.7/26)}n.stroke();let l=e*.55%1;for(let e=26;e>=1;e--){let t=e-l;if(t<.6)continue;let s=1.7/t,u=(1-t/26)**1.2*f(.6,1.4,t);n.lineWidth=Math.max(.6,2.4/t),n.strokeStyle=c(u),n.strokeRect(a-r/2*s,o-i/2*s,r*s,i*s)}let u=n.createRadialGradient(a,o,0,a,o,Math.min(r,i)*.42);u.addColorStop(0,`rgba(0,0,0,${t})`),u.addColorStop(.45,`rgba(0,0,0,${.75*t})`),u.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=u,n.fillRect(0,0,r,i)},O=performance.now(),k=()=>{let e=(performance.now()-O)/1e3;c.x+=(c.tx-c.x)*.06,c.y+=(c.ty-c.y)*.06,n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,r,i),n.globalAlpha=1,D(e),n.lineWidth=1,n.lineJoin=`round`;let t=s.turn,l=f(0,.6,s.ext),u=Math.hypot(r,i)/2,A=p(x,C,t),j=p(S,w,t),M=p(h,y,t,.9),N=p(g,T,t),P=p(m,y,t,.6),F=[v,_,b].map(e=>[p(m,e,t,1-.35*t),p(m,e,t,.18*t)]),I=Math.ceil((r+i*2)/17)+4;for(let a=-I;a<I*2;a++)for(let p=-I;p<I*2;p++){let m=a-p,h=(p-m)*17+r/2,g=(p+m)*8.5-i/2;if(h<-34||h>r+34||g<-34||g>i+102)continue;let _=E(h,g),v=_+s.ext;if(v<=0)continue;let y=_>0?f(0,1,e*.9-(1-_)*1.4):f(0,.3,v);if(y<=0)continue;let b=f(0,.45,v)*y;if(d(p+3,m-7)<.18*(1-Math.max(_,0))&&(b*=l),b<=.01)continue;let x=1,S=0;if(s.flip>0){let e=Math.hypot(h-r/2,g-i/2)/u*.6+d(p-5,m+2)*.15,t=Math.min(1,Math.max(0,(s.flip-e)/.25));if(t>=1)continue;x=Math.cos(t*Math.PI/2),S=t*10}n.setTransform(o*x,0,0,o,o*h*(1-x),-o*S);let C=(h-r/2)/r*c.x*18+(g-i/2)/i*c.y*18,w=Math.max(_,0),T=Math.max(1,Math.round((1+w*w*7)*(.35+.65*d(p,m+41)))),D=Math.sin(e*1.6+p*.7+m*.45)*3*w+C*w,O=g-(T*17+D)*y,k=d(p+11,m+5),I=F[k<.1?0:k<.34?1:2];n.globalAlpha=b,n.fillStyle=A,n.beginPath(),n.moveTo(h-17,O+8.5),n.lineTo(h,O+17),n.lineTo(h,g+17),n.lineTo(h-17,g+8.5),n.closePath(),n.fill(),n.fillStyle=j,n.beginPath(),n.moveTo(h+17,O+8.5),n.lineTo(h,O+17),n.lineTo(h,g+17),n.lineTo(h+17,g+8.5),n.closePath(),n.fill(),n.strokeStyle=M,n.stroke();let L=d(p,m)>.965?.5+.5*Math.sin(e*3+p):0;n.fillStyle=L>0?`rgba(200, 105, 47, ${.25+L*.55})`:N,n.beginPath(),n.moveTo(h,O),n.lineTo(h+17,O+8.5),n.lineTo(h,O+17),n.lineTo(h-17,O+8.5),n.closePath(),n.fill(),t>0&&(n.lineWidth=3,n.strokeStyle=I[1],n.stroke(),n.lineWidth=1),n.strokeStyle=I[0],n.stroke(),n.strokeStyle=P,n.beginPath(),n.moveTo(h,O+17),n.lineTo(h,g+17);for(let e=1;e<T;e++){let t=O+e*17*y;n.moveTo(h-17,t+8.5),n.lineTo(h,t+17),n.lineTo(h+17,t+8.5)}n.stroke()}n.globalAlpha=1,a=requestAnimationFrame(k)};return a=requestAnimationFrame(k),{st:s,stop:()=>{cancelAnimationFrame(a),removeEventListener(`resize`,l),removeEventListener(`pointermove`,u)}}}(t);document.documentElement.classList.add(`loading`);let a={v:0},o=n.querySelector(`.ring`),s=()=>o.setAttribute(`stroke-dashoffset`,String(1-a.v));s();let c=[...n.querySelectorAll(`.mid`)],l=K.timeline().set(`.loader .on`,{opacity:0}).set(`.loader .spin`,{rotation:-90,svgOrigin:`9.5 3.5`,opacity:0});c.forEach((e,t)=>{g8[0][t]===`#`&&l.set(e,{opacity:1},.3+Math.random()*.45)});let u=(e,t,n)=>c.forEach((r,i)=>{e[i]!==t[i]&&l.set(r,{opacity:+(t[i]===`#`)},n+.08+Math.random()*.59)}),d=[g8[0],g8[1],g8[2],g8[1]];for(let e=0;e<3;e++){let t=1.1+e*1.05;l.fromTo(`.loader .spin`,{rotation:-90,opacity:1},{rotation:270,duration:.75,ease:`power2.inOut`,immediateRender:!1},t),u(d[e],d[e+1],t),e===2&&n.querySelectorAll(`.side`).forEach(e=>l.set(e,{opacity:1},t+.08+Math.random()*.59))}l.to(`.loader .spin`,{opacity:0,duration:.2},4);let f=new Promise(e=>l.eventCallback(`onComplete`,()=>e()));return{progress:e=>{e<=a.v||K.to(a,{v:e,duration:.6,ease:`power2.out`,overwrite:!0,onUpdate:s})},finish:e=>{f.then(()=>{K.timeline({onComplete:()=>{i.stop(),t.remove(),document.documentElement.classList.remove(`loading`)}}).to(a,{v:1,duration:.5,ease:`power2.inOut`,overwrite:!0,onUpdate:s}).to(i.st,{turn:1,duration:1.3,ease:`power2.inOut`},`+=0.1`).to(i.st,{ext:1.4,duration:1.3,ease:`power2.in`},`<`).to(i.st,{tunnel:0,duration:1,ease:`power1.in`},`<`).to(n,{opacity:0,scale:.9,duration:.6,ease:`power2.in`,transformOrigin:`50% 50%`},`<0.5`).add(()=>{t.style.background=`transparent`,e()}).to(i.st,{flip:1,duration:1.2,ease:`none`})})}}}(sx);cx.progress(.25),addEventListener(`load`,()=>cx.progress(.6));var lx=new e({anchors:!0});lx.on(`scroll`,Z.update),document.addEventListener(`click`,e=>{e.target.closest?.(`a[href="#top"]`)&&(e.preventDefault(),e.stopImmediatePropagation(),lx.scrollTo(0))},!0),K.ticker.add(e=>lx.raf(e*1e3)),K.ticker.lagSmoothing(0),function(e,t){let n=document.querySelector(`#about`),r=n.querySelector(`.rain`),i=n.querySelector(`.hole`),a=document.querySelector(`#warp feDisplacementMap`),o=document.createElement(`canvas`),s=o.getContext(`2d`),c=r.getContext(`webgl2`,{premultipliedAlpha:!0});if(!c){i.style.clipPath=`none`,document.querySelectorAll(`.about-btn`).forEach(t=>t.addEventListener(`click`,()=>{n.showModal(),e.stop()})),n.querySelector(`.about-close`).addEventListener(`click`,()=>{n.close(),e.start()}),n.addEventListener(`close`,()=>e.start());return}let l=(e,t)=>{let n=c.createShader(e);return c.shaderSource(n,t),c.compileShader(n),c.getShaderParameter(n,c.COMPILE_STATUS)||console.error(c.getShaderInfoLog(n)),n},u=c.createProgram();c.attachShader(u,l(c.VERTEX_SHADER,`#version 300 es
in vec2 a; out vec2 v; void main(){ v = a * .5 + .5; gl_Position = vec4(a, 0., 1.); }`)),c.attachShader(u,l(c.FRAGMENT_SHADER,`#version 300 es
precision highp float;
uniform sampler2D uSrc;
uniform vec2 uRes, uC;
uniform float uR, uJag, uTube, uT, uSeed;
in vec2 v; out vec4 o;
float edgeR(float a){ return uR * (1. + uJag * (.07 * sin(a * 7. + uSeed) + .05 * sin(a * 17. + uSeed * 2.) + .04 * sin(a * 31. + uSeed * 3.))); }
vec4 src(vec2 p){ return texture(uSrc, p / uRes); }
void main(){
  vec2 p = vec2(v.x, 1. - v.y) * uRes;
  vec2 d = p - uC;
  float L = length(d), a = atan(d.y, d.x), r = edgeR(a);
  vec2 dir = d / max(L, 1e-3);
  if (r < 1.) { o = src(p); return; }
  float w = min(48., r * .085) * uTube;
  if (L < r - max(w, 0.)) { o = vec4(0.); return; }   // the hole: the page underneath shows
  // just outside the tube the rain ripples, as if the glass were bending space around it
  float out_ = L - (r + w);
  if (out_ > 0. && out_ < w * 2.5) {
    float f = 1. - out_ / (w * 2.5);
    p += dir * sin(out_ * .12 - uT * 3.5 + a * 6.) * 7. * f * f + vec2(-dir.y, dir.x) * sin(uT * 2. + a * 4.) * 3. * f;
  }
  if (w > .5 && abs(L - r) < w) {
    float u = (L - r) / w, nz = sqrt(max(0., 1. - u * u));
    // inside the glass: the rain is pulled from further round and further out, twisted, and split by colour
    float tw = .35 * sin(uT * .8 + u * 3. + a * 2.) + .12 * sin(uT * 2.1 + a * 9.);
    float ca = cos(tw), sa = sin(tw);
    vec2 b = uC + mat2(ca, -sa, sa, ca) * d * (1. + u * .45);
    float k = 5. + 4. * abs(u);
    vec3 refr = vec3(src(b + dir * k).r, src(b).g, src(b - dir * k).b);
    vec3 n = normalize(vec3(dir * u, nz));
    float lam = max(0., dot(n, normalize(vec3(-.45, -.6, .65))));
    float streak = pow(max(0., sin(a * 2. - uT * .5 + u * 2.6)), 8.) * nz;
    float streak2 = pow(max(0., sin(a * 5. + uT * .7 - u * 4.)), 14.) * nz;
    vec3 col = mix(vec3(.05, .045, .04), refr, .6);
    col += vec3(.784, .412, .184) * (lam * .55 + streak * .8);
    col += vec3(.945, .933, .902) * (pow(lam, 18.) * .9 + streak2 * .45);
    col *= .5 + .5 * nz;
    float al = 1. - smoothstep(.88, 1., abs(u));
    vec4 outside = src(p);
    o = vec4(col * al, al) + outside * (1. - al) * step(0., u);
    return;
  }
  o = src(p);
}`)),c.linkProgram(u),c.useProgram(u),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0),c.bindTexture(c.TEXTURE_2D,c.createTexture()),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let d=e=>c.getUniformLocation(u,e),f={res:d(`uRes`),c:d(`uC`),r:d(`uR`),jag:d(`uJag`),tube:d(`uTube`),t:d(`uT`),seed:d(`uSeed`)},p={appear:0,r:0,jag:1,tube:0,tint:0},m=0,h=0,g=0,_=0,v=!1,y=0,b=0,x=0,S=[],C=[],w=[],T=()=>{let e=Math.min(devicePixelRatio,1.5);m=innerWidth,h=innerHeight,o.width=r.width=m*e,o.height=r.height=h*e,s.setTransform(e,0,0,e,0,0),c.viewport(0,0,r.width,r.height);let t=n.querySelector(`.about-in`).getBoundingClientRect();g=Math.max(Math.min(m*.44,h*.58),Math.hypot(t.width,t.height)/2+60),S=Array.from({length:Math.ceil(m/16)},()=>({y:Math.random()*h,v:9+Math.random()*16,on:Math.random(),s:Array.from({length:Math.ceil(h/16)+26},ex)}))},E=e=>{x+=e;let t=m/2,n=h/2,l=p.r;s.setTransform(r.width/m,0,0,r.height/h,0,0),s.clearRect(0,0,m,h),s.fillStyle=`rgba(21,20,19,${p.tint})`,s.fillRect(0,0,m,h),b*=.02**e,s.translate((Math.random()-.5)*b,(Math.random()-.5)*b),s.textAlign=`center`,s.textBaseline=`middle`,s.font=tx(14),S.forEach((r,i)=>{if(r.on>p.appear)return;r.y+=r.v*16*e,r.y-416>h&&(r.y=-Math.random()*h*.3);for(let e=0;e<3;e++)r.s[Math.random()*r.s.length|0]=ex();let a=i*16+8;if(v&&r.y>0&&r.y<h&&Math.random()<e*2.8){let e=Math.atan2(n-r.y,t-a)+(Math.random()-.5)*.9;C.push({x:a,y:r.y,vx:Math.cos(e)*300,vy:Math.sin(e)*300,ch:ex(),life:1}),r.y-=48}for(let e=0;e<26;e++){let i=a,o=r.y-e*16;if(o<-16||o>h+16)continue;let c=i-t,u=o-n,d=Math.hypot(c,u),f=1-e/26;if(l>1&&d<l+80){let e=d<l?l+d/l*80*.6:d+(1-(d-l)/80)*80*.25;i=t+c/(d||1)*e,o=n+u/(d||1)*e,f=Math.min(1,f*1.6)}s.fillStyle=e===0?Math.random()<.3?`rgba(241,238,230,.4)`:`rgba(241,238,230,${f})`:`rgba(200,105,47,${f*.85})`,s.fillText(r.s[(Math.floor(r.y/16)-e+r.s.length*99)%r.s.length],i,o)}}),s.font=tx(18);let u=10+y*70;if(C=C.filter(r=>{let i=t-r.x,a=n-r.y,o=Math.hypot(i,a)||1;r.vx=(r.vx+i/o*2600*e)*.35**e,r.vy=(r.vy+a/o*2600*e)*.35**e,r.x+=r.vx*e,r.y+=r.vy*e;for(let e=4;e>=0;e--)s.fillStyle=e?`rgba(200,105,47,${.5-e*.1})`:`#f1eee6`,s.fillText(r.ch,r.x-r.vx*.012*e,r.y-r.vy*.012*e);if(o>u)return!0;y=Math.min(1,y+.003),b=Math.min(14,b+2.5);for(let e=0;e<2;e++){let e=Math.random()*Math.PI*2,t=200+Math.random()*400;w.push({x:r.x,y:r.y,vx:Math.cos(e)*t,vy:Math.sin(e)*t,ch:ex(),life:.4})}return!1}),y>0&&l<2){s.font=tx(14);for(let e=0;e<60+y*220;e++){let e=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*u;s.fillStyle=Math.random()<.25?`#f1eee6`:`#c8692f`,s.fillText(ex(),t+Math.cos(e)*r,n+Math.sin(e)*r)}s.strokeStyle=`rgba(241,238,230,${.35+y*.5})`,s.lineWidth=1;for(let e=0;e<11;e++){let r=e/11*Math.PI*2+_,i=u;s.beginPath(),s.moveTo(t+Math.cos(r)*i,n+Math.sin(r)*i);for(let a=0;a<5;a++)r+=Math.sin(e*2.3+a*1.9)*.25,i+=y*g*.12*(.6+(e*7+a)%5/5),s.lineTo(t+Math.cos(r)*i,n+Math.sin(r)*i);s.stroke()}}if(s.font=tx(16),w=w.filter(t=>(t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,t.vx*=.2**e,t.vy*=.2**e,s.fillStyle=`rgba(241,238,230,${Math.max(0,t.life*1.5)})`,s.fillText(t.ch,t.x,t.y),t.life>0)),a.setAttribute(`scale`,(b*5+(v?12:0)*(1-p.tube)).toFixed(1)),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.uniform2f(f.res,m,h),c.uniform2f(f.c,t,n),c.uniform1f(f.r,l),c.uniform1f(f.jag,p.jag),c.uniform1f(f.tube,p.tube),c.uniform1f(f.t,x),c.uniform1f(f.seed,_),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),c.drawArrays(c.TRIANGLES,0,3),l>1){let e=Array.from({length:90},(e,r)=>{let i=r/90*Math.PI*2,a=p.r*(1+p.jag*(.07*Math.sin(i*7+_)+.05*Math.sin(i*17+_*2)+.04*Math.sin(i*31+_*3)));return`${(t+Math.cos(i)*a).toFixed(1)}px ${(n+Math.sin(i)*a).toFixed(1)}px`});i.style.clipPath=`polygon(${e.join(`,`)})`}else i.style.clipPath=`circle(0 at 50% 50%)`},D=0,O=e=>{E(Math.min(.05,e-D)),D=e},k=null,A=()=>{Object.assign(p,{appear:0,r:0,jag:1,tube:0,tint:0}),v=!1,y=0,b=0,C=[],w=[]},j=()=>{v=!1,C=[],b=22;for(let e=0;e<160;e++){let e=Math.random()*Math.PI*2,t=500+Math.random()*1300;w.push({x:m/2,y:h/2,vx:Math.cos(e)*t,vy:Math.sin(e)*t,ch:ex(),life:.5+Math.random()*.5})}},M=()=>{n.open||(n.showModal(),T(),A(),e.stop(),_=Math.random()*10,D=K.ticker.time,t?(Object.assign(p,{appear:1,r:g,jag:.15,tube:1,tint:.85}),E(0)):(document.documentElement.classList.add(`warping`),K.ticker.add(O),k=K.timeline({onComplete:()=>document.documentElement.classList.remove(`warping`)}).to(p,{appear:1,duration:.35,ease:`power1.out`}).to(p,{tint:.6,duration:.5},0).call(()=>{v=!0,y=0},[],.85).addLabel(`break`,2.3).call(j,[],`break`).to(p,{r:g,duration:1.1,ease:`expo.out`},`break`).to(p,{jag:.12,duration:1.6,ease:`power2.out`},`break`).to(p,{tube:1,duration:.9,ease:`power2.out`},`break+=0.25`).to(p,{tint:.85,duration:.8},`break`).fromTo(n.querySelector(`.about-in`),{opacity:0,scale:.96},{opacity:1,scale:1,duration:.5},`break+=0.6`)))},N=()=>{if(!n.open)return;let r=()=>{n.close(),K.ticker.remove(O),document.documentElement.classList.remove(`warping`),a.setAttribute(`scale`,`0`),e.start(),A()};if(t||!k)return r();k.kill(),K.timeline({onComplete:r}).to(n.querySelector(`.about-in`),{opacity:0,duration:.2}).to(p,{tube:0,duration:.3},0).to(p,{r:0,jag:.6,duration:.6,ease:`expo.in`},.05).to(p,{appear:0,tint:0,duration:.4},.55)};document.querySelectorAll(`.about-btn`).forEach(e=>e.addEventListener(`click`,M)),n.querySelector(`.about-close`).addEventListener(`click`,N),n.addEventListener(`cancel`,e=>{e.preventDefault(),N()}),n.addEventListener(`click`,e=>{Math.hypot(e.clientX-m/2,e.clientY-h/2)>p.r+50&&N()}),addEventListener(`resize`,()=>{n.open&&(T(),p.r=g,E(0))})}(lx,sx);var ux=function(e,t){let n=e.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`low-power`});if(!n)return document.documentElement.classList.add(`no-gl`),()=>{};let r=(e,t)=>{let r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),n.getShaderParameter(r,n.COMPILE_STATUS)||console.error(n.getShaderInfoLog(r)),r},i=n.createProgram();n.attachShader(i,r(n.VERTEX_SHADER,`#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`)),n.attachShader(i,r(n.FRAGMENT_SHADER,`#version 300 es
precision highp float;
uniform vec2 uRes, uMouse;
uniform float uTime, uScroll, uVel, uDpr;
uniform int uN;
uniform float uTop[8], uMode[8];
uniform vec3 uBg[8], uInk[8], uAcc[8];
uniform vec3 uPad; // the Mind pad on screen (x, y) and how far the Guard→Mind flip has got
uniform float uHero, uPrint, uFoot, uBoard, uFocal;   // uFocal: the hero camera's lens (heroFocal)
uniform sampler2D uHex;   // 0-9a-f drawn once, for the leak's bytes
uniform vec3 uLeak;
uniform float uDoor, uGuard;   // uGuard: infra→guard progress   // kernel→infra: how far the elevator doors have closed (0..1)   // wire→kernel: the ring buffer's centre on screen, and how far the leak has gone (0..1)
out vec4 o;

float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+1.), f.x), f.y); }
float ln(float v){ return 1. - smoothstep(0., 1.2, abs(fract(v - .5) - .5) / fwidth(v)); }
float lines(vec2 p, float w){ vec2 g = abs(fract(p - .5) - .5) / fwidth(p); return 1. - min(min(g.x, g.y) / w, 1.); }

// returns (ink, accent, accent2) intensity
vec3 pat(int m, vec2 px, float t){
  if (m == 0) {
    // inside the chip: rows of logic cells, two layers of metal wiring, vias, and signals on the wires
    vec2 p = px / 14.;                       // one routing track = 14px
    float ty = floor(p.y), tx = floor(p.x), row = floor(p.y / 4.);
    float rowLine = ln(p.y / 4.);
    float off = h(vec2(row, 3.)) * 40.;
    float seg = floor((p.x + off) / 6.);
    float wall = (seg + .25 + h(vec2(seg, row)) * .5) * 6. - off;
    float cells = max(rowLine, (1. - smoothstep(0., 1.2, abs(p.x - wall) / fwidth(p.x))) * step(.35, h(vec2(seg, row + 9.))));
    // metal 1 runs across, metal 2 runs down; each wire is a run of a few cells, then a gap
    float hor = 1. - smoothstep(.5, 1.6, abs(fract(p.y) - .5) / fwidth(p.y));
    float hs = floor(p.x / 9. + h(vec2(ty, 1.)) * 9.);
    float hOn = step(.5, h(vec2(hs, ty))) * step(.12, fract(p.x / 9. + h(vec2(ty, 1.)) * 9.)) * step(.5, fract(p.y / 4.) * 4. - .2);
    float ver = 1. - smoothstep(.5, 1.6, abs(fract(p.x) - .5) / fwidth(p.x));
    float vs = floor(p.y / 7. + h(vec2(tx, 2.)) * 7.);
    float vOn = step(.78, h(vec2(tx, vs))) * step(.15, fract(p.y / 7. + h(vec2(tx, 2.)) * 7.));
    vec2 f = abs(fract(p) - .5);
    float via = hOn * vOn * step(max(f.x, f.y), .2);
    float run = fract(p.x * .025 - t * (.12 + h(vec2(ty, 7.)) * .2) + h(vec2(ty, 9.)));
    float pulse = hor * hOn * step(.55, h(vec2(ty, 4.))) * smoothstep(0., .03, run) * (1. - smoothstep(.03, .06, run));
    return vec3(cells * .45 + max(hor * hOn, ver * vOn) * .8, pulse, via);
  }
  if (m == 1) {
    vec2 p = px / vec2(120., 64.);
    vec2 c = floor(p);
    float shaft = 1. - min(abs(fract(p.x - .5) - .5) / fwidth(p.x) / 1.2, 1.);
    float floorL = (1. - min(abs(fract(p.y - .5) - .5) / fwidth(p.y), 1.)) * .35;
    float carY = (sin(t * (.25 + h(vec2(c.x, 1.)) * .3) + h(vec2(c.x, 4.)) * 6.28) * .5 + .5) * 14.;
    float fy = fract(p.x);
    float car = step(.3, fy) * step(fy, .7) * (1. - smoothstep(.0, .05, abs(mod(p.y, 16.) - carY) - .45));
    return vec3(shaft * .7 + floorL, car * step(.55, h(vec2(c.x, 8.))) * .2, 0.);
  }
  if (m == 2) {
    vec2 p = px / 26.;
    vec2 c = floor(p);
    float d = length(fract(p) - .5);
    float dot_ = 1. - smoothstep(.09, .14, d);
    float wave = .5 + .5 * sin(t * 1.6 - c.x * .22 + sin(c.y * .3) * 2.);
    float blink = step(.965, h(c)) * step(.5, fract(t * (.4 + h(c + 1.)) + h(c)));
    return vec3(dot_ * (.25 + wave * .55), dot_ * blink, dot_ * step(.99, h(c + 3.)));
  }
  if (m == 3) {
    vec2 p = px / 44.;
    vec2 r = vec2(1., 1.732);
    vec2 a = mod(p, r) - r * .5, b = mod(p - r * .5, r) - r * .5;
    vec2 g = dot(a, a) < dot(b, b) ? a : b;
    vec2 id = p - g;
    float edge = max(abs(g.x) * .866 + abs(g.y) * .5, abs(g.y));
    float l = smoothstep(.43, .47, edge);
    float trip = step(.975, h(floor(id * 10.) + floor(t * 1.3)));
    return vec3(l * .8, trip * (1. - smoothstep(.2, .45, edge)) * .5, 0.);
  }
  if (m == 4) {
    vec2 p = px / 70.;
    p += vec2(n(p * .35 + t * .08), n(p * .35 - t * .07 + 9.)) * 1.6 - .8;
    float l = lines(p, 1.) * .45;
    vec2 c = floor(p + .5);
    float node = 1. - smoothstep(.06, .12, length(p - c));
    float fire = smoothstep(.55, .9, n(c * .4 + t * .5));
    return vec3(l + node * .3, node * fire * .5, node * (1. - fire) * .25);
  }
  vec2 p = px / 240.;
  float f = n(p + t * .03) * 5. + n(p * 2.3 - t * .02) * 1.6;
  float c = abs(fract(f) - .5) / fwidth(f);
  float l = 1. - min(c / 1.3, 1.);
  float band = 1. - min(abs(fract(f * .2) - .5) / fwidth(f * .2) / 1.6, 1.);
  return vec3(l * .7, band * .8, 0.);
}

const vec2 CHIP = vec2(-1.2, 3.2);   // the hero's chip on the board
const float HEND = .55;               // camera height at the end of the dive, right above the die

// A ray from a camera (position ro, tilted down by pitch, turned by yaw) through screen point sp to the board
// plane y = 0. ctr is where the camera's axis meets the screen, as a fraction of it. False for the sky.
bool hitBoard(vec2 sp, vec2 ctr, vec3 ro, float pitch, float yaw, float f, out vec2 p, out float tt){
  vec2 uv = (sp - uRes * ctr) / uRes.y;
  vec3 rd = normalize(vec3(uv.x, -uv.y, f));
  float cp = cos(pitch), sn = sin(pitch);
  rd = vec3(rd.x, rd.y * cp - rd.z * sn, rd.y * sn + rd.z * cp);
  float cy = cos(yaw), sy = sin(yaw);
  rd = vec3(rd.x * cy + rd.z * sy, rd.y, -rd.x * sy + rd.z * cy);
  if (rd.y > -.02) return false;
  tt = -ro.y / rd.y;
  p = ro.xz + rd.xz * tt;
  return true;
}

// One chip at c = point - chip centre: half-size H, pins every .18 on all four sides fanning out into
// traces up to reach long, a via at each trace's end, an empty body with its outline and pin-1 dot,
// and signals running outward. Returns (brightness, signal); body = 1 inside the package.
vec2 ic(vec2 c, float H, float reach, float seed, float t, out float body){
  const float PP = .18;
  vec2 a = abs(c);
  float b = 0.;
  float ux = fract(c.x / PP + .5) - .5, uy = fract(c.y / PP + .5) - .5;
  float vLane = (1. - smoothstep(.14, .24, abs(ux))) * step(a.x, H - .05);
  float hLane = (1. - smoothstep(.14, .24, abs(uy))) * step(a.y, H - .05);
  float idV = floor(c.x / PP + .5) + sign(c.y) * 31. + seed * 101., idH = floor(c.y / PP + .5) + sign(c.x) * 57. + seed * 103.;
  float lenV = H + .3 + h(vec2(idV, 1.)) * reach, lenH = H + .3 + h(vec2(idH, 2.)) * reach;
  float tv = vLane * step(H, a.y) * step(a.y, lenV), th = hLane * step(H, a.x) * step(a.x, lenH);
  b = max(b, max(tv, th) * .4);
  b = max(b, max(tv * step(a.y, H + .2), th * step(a.x, H + .2)) * .95);
  float dV = length(vec2(ux * PP, a.y - lenV)), dH = length(vec2(a.x - lenH, uy * PP));
  float via = max(step(a.x, H - .05) * step(H, a.y), step(a.y, H - .05) * step(H, a.x));
  b = max(b, via * (1. - smoothstep(.06, .09, min(dV, dH))) * .8);
  float q = max(a.x, a.y) - H;
  body = step(q, 0.);
  b *= 1. - body;
  b = max(b, (1. - smoothstep(.015, .04, abs(q + .03))) * .6);
  // the lit front edge gives the package some height
  b = max(b, body * (1. - smoothstep(0., .07, c.y + H)) * .5);
  b = max(b, (1. - smoothstep(.07, .1, length(c - vec2(-H + .22, -H + .22)))) * .7);
  float rv = fract((a.y - H) * .35 - t * .45 + h(vec2(idV, 5.)));
  float rh = fract((a.x - H) * .35 - t * .45 + h(vec2(idH, 6.)));
  float sig = max(tv * step(.7, h(vec2(idV, 7.))) * step(.85, rv), th * step(.7, h(vec2(idH, 8.))) * step(.85, rh));
  return vec2(b, sig);
}

float grid(vec2 p){ return (1. - smoothstep(.03, .06, length(fract(p * 2. + .5) - .5))) * .1; }

// Hero: the one chip.
vec2 heroBoard(vec2 p, float tt, float t, out float body){
  vec2 r = ic(p - CHIP, .9, 3.5, 0., t, body);
  // more parts further down the board, so the perspective reads as depth
  float b2;
  r = max(r, ic(p - vec2(2.9, 7.4), .55, 2.2, 2., t, b2) * (1. - body));
  r = max(r, ic(p - vec2(-5.2, 9.6), .7, 2.8, 3., t, b2) * (1. - body));
  r = max(r, ic(p - vec2(4.6, 2.1), .45, 1.6, 4., t, b2) * (1. - body));
  r = max(r, ic(p - vec2(-1.6, 14.5), .9, 3., 5., t, b2) * (1. - body));
  r.x = max(r.x, grid(p) * (1. - body));
  return r * exp(-tt * .06);
}

// Footer: a whole small board. Five chips, scattered two-pad parts, a pin header, an outline and four mounting holes.
vec2 footBoard(vec2 p, float tt, float t){
  float bd, k;
  vec2 r = ic(p, .9, 2.6, 1., t, bd);
  vec2 x;
  x = ic(p - vec2(3.4, 1.5), .5, 1.3, 2., t, k); r = max(r * (1. - k), x); bd = max(bd, k);
  x = ic(p - vec2(-3.3, 2.), .55, 1.4, 3., t, k); r = max(r * (1. - k), x); bd = max(bd, k);
  x = ic(p - vec2(2.6, -2.5), .4, 1.1, 4., t, k); r = max(r * (1. - k), x); bd = max(bd, k);
  x = ic(p - vec2(-2.8, -2.2), .32, 1., 5., t, k); r = max(r * (1. - k), x); bd = max(bd, k);
  vec2 g = p / .6, id = floor(g), f = fract(g) - .5;
  if (h(id + 31.) > .84 && bd < .5) {
    vec2 q = h(id + 7.) > .5 ? f.yx : f;
    float pad = step(abs(q.y), .11) * step(.12, abs(q.x)) * step(abs(q.x), .3);
    float part = step(abs(q.y), .08) * step(abs(q.x), .12);
    r.x = max(r.x, max(pad * .9, part * .3));
  }
  // the main chip's insides: the die with its blocks of logic, and bond wires out to every pin
  vec2 a = abs(p);
  float dq = max(a.x, a.y);
  if (dq < .9) {
    r.x = max(r.x, step(dq, .42) * step(.55, h(floor(p / .09))) * .45);
    r.x = max(r.x, (1. - smoothstep(.01, .03, abs(dq - .42))) * .9);
    float lane = 1. - smoothstep(.1, .2, abs(fract((a.x > a.y ? p.y : p.x) / .18 + .5) - .5));
    r.x = max(r.x, step(.47, dq) * step(dq, .82) * lane * .55);
  }
  // a two-row pin header along the bottom edge
  vec2 hp = p - vec2(0., -3.75);
  if (abs(hp.x) < 2.3 && abs(hp.y) < .2) r.x = max(r.x, (1. - smoothstep(.04, .07, length(fract((hp + vec2(0., .1)) / .2 + .5) - .5) * .2)) * .9);
  r.x = max(r.x, (1. - smoothstep(.015, .04, abs(max(abs(hp.x) - 2.35, abs(hp.y) - .27)))) * .6);
  vec2 e = abs(p) - vec2(5.8, 4.2);
  float edge = max(e.x, e.y);
  r.x = max(r.x, (1. - smoothstep(.02, .06, abs(edge))) * .7);
  float hole = length(abs(p) - vec2(5.35, 3.75));
  r.x = max(r.x, (1. - smoothstep(.02, .05, abs(hole - .18))) * .8);
  r *= step(edge, .06);
  return r * exp(-tt * .05);
}


// One section's own look at this pixel: its colour, its pattern, and for the hero the printed board.
// Colour a pattern sample the way section s paints it.
vec3 paint(int s, vec3 v, vec2 frag, float lens){
  vec3 bg = uBg[s];
  float lum = dot(bg, vec3(.299, .587, .114));
  float edgeFade = smoothstep(0., .55, frag.x / uRes.x) * .55 + .45;
  // on the light chapter the lines are drawn in its accent, stronger, so it isn't a blank sheet
  float light = step(.5, lum);
  float ink = (v.x * mix(.11, .3, light) + v.y * .3 + v.z * .22 + lens * v.x * .12) * (1. + light * .4);
  return mix(bg, light > .5 ? uAcc[s] : uInk[s], clamp(ink, 0., 1.) * edgeFade);
}

// One section's own look at this pixel: its colour, its pattern, the hero's halftone board and the footer's hex board.
vec3 shade(int s, vec2 frag, vec2 px, float lens, float t){
  vec3 col = paint(s, pat(int(uMode[s]), px, t), frag, lens);
  const mat2 r45 = mat2(.7071, -.7071, .7071, .7071);
  const float P = 7.;
  vec2 q = r45 * frag / P;
  vec2 centre = transpose(r45) * ((floor(q) + .5) * P);
  float cellD = length(fract(q) - .5);
  if (s == 0) {
    // The dive: the camera flies down onto the chip until it looks straight at it from HEND. The lid gives
    // way to the die, which is Wire's own pattern at the scale it has on screen at the end, so the dive
    // ends exactly on the Wire background.
    float e = smoothstep(0., 1., uHero);
    vec2 ctr = vec2(mix(.64, .5, e), .52);
    vec3 ro = vec3(CHIP.x, mix(1.7, HEND, e), mix(0., CHIP.y, e));
    // before the dive the camera leans with the cursor and drifts a little (build.ts poses the 3D chip the same way)
    float k = 1. - e;
    float mx = uMouse.x < -1000. ? 0. : clamp(uMouse.x / uRes.x, 0., 1.) - .5, my = uMouse.y < -1000. ? 0. : clamp(uMouse.y / uRes.y, 0., 1.) - .5;
    float yaw = (mx * .35 + sin(t * .13) * .06) * k;
    float pitch = atan(ro.y, max(CHIP.y - ro.z, 1e-4)) + my * .1 * k;
    vec2 p; float tt, body = 0.;
    col = uBg[0];
    if (hitBoard(frag, ctr, ro, pitch, yaw, uFocal, p, tt)) {
      vec2 d = p - CHIP;
      if (max(abs(d.x), abs(d.y)) < .9) {
        vec2 die = vec2(d.x, -d.y) * (uRes.y * uFocal / HEND) + uRes * ctr + (px - frag);
        col = mix(uBg[0], paint(0, pat(0, die, t), frag, lens), smoothstep(.1, .65, e));
      }
    }
    vec2 bs = vec2(0.);
    if (hitBoard(centre, ctr, ro, pitch, yaw, uFocal, p, tt)) bs = heroBoard(p, tt, t, body);
    float m = mix(.12, .85, smoothstep(.2, .7, centre.x / uRes.x)) * uPrint;
    float rad = sqrt(clamp(bs.x * m * (1. + lens * .8), 0., 1.)) * .62;
    float dot_ = 1. - smoothstep(rad - .08, rad + .08, cellD);
    col = mix(col, bs.y * uPrint > .4 ? uAcc[0] : uInk[0], dot_ * .85);
  }
  if (s == uN - 1) {
    // Footer: the whole board in perspective. The camera circles it slowly, leans with the cursor,
    // and rises to look down on it as you reach the bottom.
    float mx = clamp(uMouse.x / uRes.x, 0., 1.) - .5, my = clamp(uMouse.y / uRes.y, 0., 1.) - .5;
    float yaw = sin(t * .11) * .4 + mx * .35;
    float pitch = mix(.62, 1.02, uFoot) + my * .12;
    float dist = mix(7., 9., uFoot);
    vec3 fwd = vec3(cos(pitch) * sin(yaw), -sin(pitch), cos(pitch) * cos(yaw));
    vec3 ro = -fwd * dist;
    // Drawn in hex characters, one per cell: brighter parts of the board get bigger, bolder bytes;
    // signals flicker fast in copper, everything else re-rolls a byte now and then.
    const vec2 G = vec2(8., 12.);
    vec2 gid = floor(frag / G), guv = fract(frag / G);
    vec2 p; float tt;
    vec2 bs = vec2(0.);
    // two samples per cell (upper and lower half) so thin traces between cell centres aren't missed
    for (int k = 0; k < 2; k++)
      if (hitBoard((gid + vec2(.5, .25 + float(k) * .5)) * G, vec2(.64, .5), ro, pitch, yaw, 1.15, p, tt)) bs = max(bs, footBoard(p, tt, t));
    // only the board's real structure (outlines, pins, pads, traces) gets characters
    // the 3D build hands over cell by cell, the chip first and then outward (build.ts wipes the same cells)
    float key = .25 * h(gid + 77.) + .75 * clamp(length((gid + .5) * G - uRes * vec2(.64, .5)) / (.75 * uRes.y), 0., 1.);
    float b = bs.x * 1.35 * mix(.6, 1., smoothstep(.1, .55, frag.x / uRes.x)) * step(key, uBoard * 1.001);
    if (b > .3) {
      bool sig = bs.y > .4;
      float dg = floor(h(gid + floor(t * (sig ? 14. : .35) + h(gid) * 9.)) * 16.);
      vec2 g = (guv - .5) / mix(.6, 1.05, b) + .5;
      float cov = all(greaterThan(g, vec2(0.))) && all(lessThan(g, vec2(1.))) ? texture(uHex, vec2((dg + g.x) / 16., g.y)).r : 0.;
      // a lower cut on the soft glyph makes its strokes a little thicker
      // the cells the 3D chip has just turned into burn copper for a moment: the front of the handover
      bool fresh = uBoard < 1. && key > uBoard - .06;
      col = mix(col, sig || fresh ? uAcc[s] : uInk[s], smoothstep(.12, .42, cov) * mix(.5, .9, min(b, 1.)));
    }
  }
  return col;
}

// One sheet of the wire→kernel leak's falling bytes. s: size (smaller is further away), sp: fall speed,
// par: how much the sheet slides up with the page as you scroll (nearer slides more, which reads as depth).
// Returns the glyph's coverage here; a is how ripe this byte is (0 just appearing, 1 run solid).
float leakSheet(vec2 frag, float s, float sp, float par, float q, float seed, float t, out float a){
  vec2 C = vec2(34., 24.) * s;
  float col = floor(frag.x / C.x);
  float v = (30. + h(vec2(col, 4. + seed)) * 50.) * sp;
  // each column's speed breathes a little, so the columns don't move like one conveyor belt
  float fall = (t * v + sin(t * (.5 + h(vec2(col, 6. + seed)) * .7) + col * 1.7) * C.y * .2) * step(0., q) - uScroll * par;
  vec2 f2 = frag - vec2(0., fall);
  vec2 cell = floor(f2 / C), uv = fract(f2 / C), id = cell + vec2(seed * 97., 0.);
  vec2 c = (cell + .5) * C + (frag - f2);
  a = (q - (length(c - uLeak.xy) / (length(uRes) * .85) * .72 + h(id) * .14)) / .22;
  if (a <= 0. || a >= 1.) return 0.;
  vec2 g = (uv - .5) / mix(.62, 1.5, a * a) + .5;   // the byte grows past its cell as it ripens
  if (any(lessThan(g, vec2(0.))) || any(greaterThan(g, vec2(1.)))) return 0.;
  float byte = floor(h(id + 13.) * 256.);
  float dg = g.x < .5 ? floor(byte / 16.) : mod(byte, 16.);
  return texture(uHex, vec2((dg + fract(g.x * 2.)) / 16., g.y)).r;
}

// Every colour change has its own transition, pinned to the page so it plays as you scroll.
// It runs in a band that starts just above the new section and ends inside its top padding.
// 1 hero→wire: none, the dive already ends on Wire's background
// 2 wire→kernel: the ring buffer in Wire's drawing fills with red (art.ts), then the red leaks out of it over the page: black drips down into red
// 3 kernel→infra: Hoistway's elevator doors close on Kernel   4 infra→guard: the dots catch red and swell into tiles
// 5 guard→mind: triangle tiles flip from red to aubergine in a wave from the gold pad
// 6 mind→surface: a forward pass, nodes fire left to right and bloom into cream   7 surface→contact: ink bleeds in as Contact rises
void main(){
  vec2 frag = gl_FragCoord.xy / uDpr;
  frag.y = uRes.y - frag.y;
  vec2 d = frag - uMouse;
  float lens = exp(-dot(d, d) / 30000.);
  vec2 px = frag - d * lens * .45;
  px.y *= 1. + clamp(abs(uVel), 0., 4000.) * .00004;   // stretch in screen space: after the scroll offset it scaled thousands of px and shook the lines
  px.y += uScroll * .35;
  float t = uTime;

  int sec = 0;
  for (int i = 1; i < 8; i++) if (i < uN && frag.y >= uTop[i]) sec = i;

  if (sec == 1 && uHero < 1.) sec = 0;   // Wire's content arrives over the last of the dive
  int show = sec;
  float line = 0.;
  vec3 lineCol = vec3(0.);
  vec3 lay = vec3(0.); float layA = 0.;   // the leak's back sheets and shadow, premultiplied
  float H = uRes.y;
  for (int j = 0; j < 2; j++) {
    int i = sec + j;            // the boundary at the top of this section, then the one at its bottom
    if (i < 2 || i >= uN) continue;   // boundary 1 (hero→wire) has none
    float y = frag.y - uTop[i], x = frag.x;
    bool isNew;
    if (i == 2) {
      // The leak is made of the frame's own bytes: red hex pairs bead up around the ring, nearest first,
      // stream downward, and swell and thicken until each cell runs solid into Kernel's red.
      // Three sheets of them at different depths: the near one does the work, two smaller, slower, dimmer ones
      // fall behind it, and the near bytes cast a shadow down onto everything behind them.
      float q = (uLeak.z - .3) / .7, a;
      float cov = leakSheet(frag, 1., 1., .35, q, 0., t, a);
      isNew = q >= 1. || a >= 1. || cov > mix(.5, .04, a);
      if (!isNew && q > 0.) {
        float aS, aM, aF;
        float cf = leakSheet(frag, .48, .42, .1, q - .12, 2., t, aF);
        float cm = leakSheet(frag, .7, .66, .2, q - .06, 1., t, aM);
        float cs = leakSheet(frag - vec2(3., 5.), 1., 1., .35, q, 0., t, aS);
        float f = smoothstep(.22, .55, cf) * (.3 + .35 * aF);
        float m = smoothstep(.2, .5, cm) * (.5 + .4 * aM);
        float sh = (aS >= 1. ? 1. : smoothstep(mix(.5, .04, aS) - .2, mix(.5, .04, aS) + .05, cs)) * .5;
        lay = mix(uBg[1], uBg[2], .4) * f;  layA = f;
        lay = mix(uBg[1], uBg[2], .75) * m + lay * (1. - m);  layA = m + layA * (1. - m);
        lay *= 1. - sh;  layA = sh + layA * (1. - sh);
      }
    } else if (i == 3) {
      // Elevator doors: two telescoping doors of three panels each slide in from the sides and meet in the middle.
      // The leading edges carry a copper safety strip; the slower panels leave seams behind them.
      float e = smoothstep(0., 1., uDoor);
      float hw = uRes.x * .5, dx = abs(frag.x - hw), gap = (1. - e) * hw;
      isNew = dx > gap;
      if (e > 0. && e < 1.) {
        for (int k = 1; k <= 2; k++) {
          float seam = hw - (hw - gap) * float(k) / 3.;
          float l = (1. - smoothstep(.5, 1.5, abs(dx - seam))) * step(gap, dx);
          if (l > line) { line = l; lineCol = uInk[3]; }
        }
        float strip = 1. - smoothstep(2., 3.5, dx - gap);
        if (isNew && strip > line) { line = strip; lineCol = uAcc[3]; }
      }
    } else if (i == 4) {
      // Infra's own dots catch: they turn red, the red spreads from dot to dot in stepped diamond fronts
      // from a few seeds, and each red dot swells from a circle into a square tile until the tiles close up.
      vec2 g = px / 26., c = floor(g), f = fract(g) - .5;
      vec2 off = (px - frag) / 26.;
      float m = 1e4;
      for (int k = 0; k < 4; k++) {
        vec2 sd = floor(vec2(h(vec2(float(k), 1.)), h(vec2(float(k), 2.)) * .8 + .1) * uRes / 26. + off);
        vec2 dc = abs(c - sd);
        m = min(m, dc.x + dc.y);
      }
      float a = (uGuard - (m / ((uRes.x + uRes.y) / 26. * .32) * .7 + h(c) * .1)) / .2;
      float a2 = smoothstep(0., 1., a);
      float shape = mix(length(f), max(abs(f.x), abs(f.y)), smoothstep(.15, .7, a2));
      isNew = uGuard >= 1. || (a > 0. && shape < mix(.13, .53, a2));
    } else if (i == 5) {
      // The page is cut into triangle tiles that flip over, red face to aubergine back, in a wave that spreads
      // out from the gold pad. A tile squashes towards its middle line as it turns, darker the more edge-on it is.
      const float L = 52.;
      vec2 P = vec2(frag.x, frag.y + uScroll);   // tiles stay put on the page while it scrolls
      vec2 q = vec2(P.x / L - P.y / (L * 1.732), P.y / (L * .866)), cell = floor(q);
      bool up = fract(q.x) + fract(q.y) > 1.;
      vec2 cq = cell + (up ? vec2(2. / 3.) : vec2(1. / 3.));
      vec2 C = vec2((cq.x + cq.y * .5) * L, cq.y * L * .866);   // the tile's centre
      float d = length(C - vec2(uPad.x, uPad.y + uScroll)) / length(uRes);
      float a = smoothstep(0., 1., clamp((uPad.z * 1.6 - d - h(cell + (up ? 7. : 0.)) * .25) / .35, 0., 1.));
      float sc = abs(cos(a * 3.1416));
      vec2 Q = vec2(P.x, C.y + (P.y - C.y) / max(sc, 1e-3));   // where this pixel was before the squash
      vec2 qq = vec2(Q.x / L - Q.y / (L * 1.732), Q.y / (L * .866));
      bool inside = floor(qq) == cell && (fract(qq.x) + fract(qq.y) > 1.) == up;
      // once done it stays done, even as the pad scrolls far away and the tiles' distances to it grow
      isNew = uPad.z >= 1. || a > .5;
      if (uPad.z < 1.) { line = max(line, inside ? (1. - sc) * .5 : .95); lineCol = vec3(0.); }
    } else if (i == 7) {
      // Ink bleeds in over the whole screen as Contact rises, and is done by the time its top passes
      // 30% of the screen, so no white is left behind on it.
      if (y < -.1 * H) continue;
      float k = clamp((.9 * H - uTop[i]) / (.6 * H), 0., 1.) * 1.1 - .05 + min(y, 0.) / (.1 * H);
      vec2 p = vec2(x, y) / 170.;
      isNew = smoothstep(.2, .8, n(p + vec2(n(p * 2.3), n(p * 2.3 + 5.)) * 1.4) * .75 + n(p * 6.) * .25) < k;
    } else {
      // A forward pass: Mind's network fires column by column, left to right, as Surface rises. Each node
      // that fires opens into a cream disc edged in gold; neighbouring discs merge until the page is Surface.
      float z = clamp((.95 * H - uTop[i]) / (.8 * H), 0., 1.);
      vec2 p = px / 70.;   // Mind's own network, warped exactly as pat() draws it
      p += vec2(n(p * .35 + t * .08), n(p * .35 - t * .07 + 9.)) * 1.6 - .8;
      vec2 c0 = floor(p + .5);
      float u = 9., glow = 0.;   // u < 0 inside the union of the blooms around this pixel
      for (int k = 0; k < 9; k++) {
        vec2 c = c0 + vec2(k % 3 - 1, k / 3 - 1);
        float d = length(p - c);
        float nx = (frag.x + (c.x - p.x) * 70.) / uRes.x;   // the node's place across the screen
        float a = clamp((z * 1.8 - nx - h(c) * .35) / .45, 0., 1.);
        if (a > 0.) u = min(u, d - a * a * 1.1);
        glow = max(glow, (1. - smoothstep(.06, .1, d)) * step(.001, a) * (1. - a));   // the node lights up as it fires
      }
      isNew = z >= 1. || u < 0.;
      if (z < 1. && u < 9.) {
        line = max(line, max(1. - smoothstep(0., 1.5, abs(u) / fwidth(p.x)), glow));   // the blooms' gold rim
        lineCol = uAcc[5];
      }
    }
    if (j == 0 && !isNew) show = sec - 1;
    if (j == 1 && isNew) show = sec + 1;
  }
  vec3 col = shade(show, frag, px, lens, t);
  col = col * (1. - layA) + lay;
  col = mix(col, lineCol, line * .7);
  o = vec4(col, 1.);
}`)),n.linkProgram(i),n.useProgram(i),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let a=e=>n.getUniformLocation(i,e),o=document.createElement(`canvas`),s=()=>{o.width=512,o.height=48;let e=o.getContext(`2d`);e.fillStyle=`#000`,e.fillRect(0,0,o.width,o.height),e.filter=`blur(1.5px)`,e.fillStyle=`#fff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`500 36px "Martian Mono Variable", ui-monospace, monospace`;for(let t=0;t<16;t++)e.fillText(t.toString(16),t*32+16,25);n.bindTexture(n.TEXTURE_2D,n.createTexture()),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,o)};s(),document.fonts.ready.then(s);let c=document.querySelector(`canvas[data-art=voidwalker]`),l={guard:a(`uGuard`),door:a(`uDoor`),leak:a(`uLeak`),foot:a(`uFoot`),board:a(`uBoard`),hero:a(`uHero`),focal:a(`uFocal`),print:a(`uPrint`),acc:a(`uAcc`),pad:a(`uPad`),res:a(`uRes`),mouse:a(`uMouse`),time:a(`uTime`),scroll:a(`uScroll`),vel:a(`uVel`),dpr:a(`uDpr`),n:a(`uN`),top:a(`uTop`),mode:a(`uMode`),bg:a(`uBg`),ink:a(`uInk`)},u=[...document.querySelectorAll(`[data-theme]`)].slice(0,8),d=u.map(e=>a3[e.dataset.theme]);n.uniform1i(l.n,u.length),n.uniform1fv(l.mode,d.map(e=>e.mode)),n.uniform3fv(l.bg,d.flatMap(e=>s3(e.bg))),n.uniform3fv(l.ink,d.flatMap(e=>s3(e.fg))),n.uniform3fv(l.acc,d.flatMap(e=>s3(e.acc)));let f=[...document.querySelectorAll(`[data-pad]`)].indexOf(document.querySelector(`#h-mind`)),p=document.querySelector(`#trace .pads`),m=new Float32Array(8),h=matchMedia(`(pointer: coarse)`).matches||innerWidth<760?1:Math.min(devicePixelRatio,1.25),g=()=>{e.width=innerWidth*h,e.height=innerHeight*h,n.viewport(0,0,e.width,e.height)};g(),addEventListener(`resize`,g);let _={x:-9999,y:-9999,tx:-9999,ty:-9999};return addEventListener(`pointermove`,e=>{_.tx=e.clientX,_.ty=e.clientY}),(e,r,i)=>{_.x+=(_.tx-_.x)*.12,_.y+=(_.ty-_.y)*.12,u3.mx=_.x,u3.my=_.y,n.uniform2f(l.res,innerWidth,innerHeight),n.uniform2f(l.mouse,_.x,_.y),n.uniform1f(l.time,t?12:e),n.uniform1f(l.scroll,r),n.uniform1f(l.vel,t?0:i),n.uniform1f(l.dpr,h),u.forEach((e,t)=>{m[t]=t?e.getBoundingClientRect().top:-1e6}),n.uniform1fv(l.top,m),n.uniform1f(l.hero,u3.dive),n.uniform1f(l.focal,d3());let a=u[2].getBoundingClientRect().top;u3.leak=Math.min(1,Math.max(0,(innerHeight*.95-a)/(innerHeight*.8)));let o=u[3].getBoundingClientRect().top;n.uniform1f(l.door,Math.min(1,Math.max(0,(innerHeight*.9-o)/(innerHeight*.7))));let s=u[4].getBoundingClientRect().top;n.uniform1f(l.guard,Math.min(1,Math.max(0,(innerHeight*.95-s)/(innerHeight*.8))));let d=c.getBoundingClientRect();n.uniform3f(l.leak,d.left+d.width*.62,d.top+d.height*.5,u3.leak),n.uniform1f(l.print,u3.print);let g=(u[u.length-1].querySelector(`.contact-in`)??u[u.length-1]).getBoundingClientRect().top;n.uniform1f(l.board,u3.board),n.uniform1f(l.foot,Math.min(1,Math.max(0,1-g/innerHeight)));let v=p.children[f]?.getBoundingClientRect();if(v){let e=v.left+v.width/2,t=v.top+v.height/2,r=innerHeight;n.uniform3f(l.pad,e,t,Math.min(1,Math.max(0,(.95*r-t)/(.7*r))))}n.drawArrays(n.TRIANGLES,0,3)}}(document.querySelector(`#bg`),sx);K.ticker.add(e=>ux(e,lx.scroll,lx.velocity*40)),function(e){let t=`BANIT`,n=[...t].map(e=>e.charCodeAt(0).toString(2).padStart(8,`0`)).join(``),r=400/n.length,i=e=>e===`1`?4:36;document.querySelector(`.wave path`).setAttribute(`d`,`M0 ${i(n[0])}`+[...n].map((e,t)=>` V${i(e)} H${(t+1)*r}`).join(``)),document.querySelector(`.bytes`).innerHTML=[...t].map((e,t)=>`<span><b>${e}</b><i>${n.slice(t*8,t*8+8)}</i></span>`).join(``),e||K.fromTo(`.wave`,{clipPath:`inset(-10% 100% -10% 0)`},{clipPath:`inset(-10% 0% -10% 0)`,duration:1.6,ease:`power2.inOut`,delay:.9})}(sx);var dx=document.querySelector(`.chrome`),fx=dx.cloneNode(!0);fx.querySelectorAll(`a`).forEach(e=>{e.tabIndex=-1}),fx.setAttribute(`aria-hidden`,`true`),dx.after(fx),fx.querySelector(`.console`).remove();var px=fx.firstElementChild,mx=dx.firstElementChild,hx=Array.from({length:4},()=>Math.random()),gx=[...document.querySelectorAll(`[data-theme]`)],_x=``,e5=``;K.ticker.add(()=>{let e=gx.map(e=>e.getBoundingClientRect().top),t=0;e.forEach((e,n)=>{e<=0&&(t=n)});let n=Math.min(t+1,gx.length-1);dx.dataset.pal!==gx[t].dataset.theme&&(dx.dataset.pal=gx[t].dataset.theme),fx.dataset.pal!==gx[n].dataset.theme&&(fx.dataset.pal=gx[n].dataset.theme);let r=Math.min(1,Math.max(0,(innerHeight*.95-e[n])/(innerHeight*.75))),i=px.offsetWidth,a=px.offsetHeight,o=Math.min(1,r/.5)*(i+88),s=`M0 0`;for(let e=0;e<4;e++){let t=Math.max(0,Math.floor((o-hx[e]*22*3)/22)*22);s+=` L${t} ${e*a/4} L${t} ${(e+1)*a/4}`}s+=` L0 ${a} Z`;let c=`path('${s}')`;c!==_x&&(px.style.clipPath=_x=c);let l=n===t||e[n]>=innerHeight;fx.hidden!==l&&(fx.hidden=l);let u=l?``:`path(evenodd, 'M0 0 H${i} V${a} H0 Z ${s}')`;u!==e5&&(mx.style.clipPath=e5=u)});var t5=ox(()=>import(`./build-qAtpsp1C.js`),[]);document.fonts.ready.then(async()=>{let{setupBuild:e}=await t5;cx.progress(.5),function(){let e=matchMedia(`(pointer: coarse)`).matches,t=0,n=0;K.ticker.add(r=>{let i=Math.min(.1,r-n);if(n=r,!e){u3.dive=t;return}let a=(t-u3.dive)*(1-Math.exp(-i*12)),o=1.6*i;u3.dive+=Math.max(-o,Math.min(o,a)),Math.abs(t-u3.dive)<1e-4&&(u3.dive=t)});let r=e=>document.documentElement.toggleAttribute(`data-named`,e.progress>.35);K.timeline({scrollTrigger:{trigger:`.hero`,start:`bottom bottom`,end:`+=180%`,pin:!0,scrub:!0,onRefresh:r,onUpdate:e=>{t=Math.min(1,e.progress/.85),r(e)}}}).to(`.hero-in`,{y:()=>-innerHeight*.18,opacity:0,ease:`power1.in`,duration:.45},0).to({},{duration:.55})}(),K.matchMedia().add(`(min-width: 900px)`,()=>{let e=K.utils.toArray(`.panel`),t=[-2.5,1.8,-1.2,2.4];e.forEach((n,r)=>K.set(n,{zIndex:e.length-r,y:r*16,scale:1-r*.035,rotate:t[r%4]}));let n=K.timeline({defaults:{ease:`power2.inOut`},scrollTrigger:{trigger:`.gallery`,pin:!0,start:`top top`,end:()=>`+=`+innerHeight*(e.length-1),scrub:1,invalidateOnRefresh:!0}});e.slice(0,-1).forEach((r,i)=>{n.to(r,{yPercent:-135,rotate:t[i%4]*4-6,duration:1},i),e.slice(i+1).forEach((e,r)=>n.to(e,{y:r*16,scale:1-r*.035,rotate:r?t[(i+1+r)%4]:0,duration:1},i))})});let t=function(e){d8(`[data-pixel]:not([data-count])`).forEach(e=>{e.matches(`.name, h2`)||l8(e)}),d8(`[data-count]`).forEach(t=>{let n=+t.dataset.count,r=!Number.isInteger(n),i=e=>t.dataset.format.replace(`#`,r?e.toLocaleString(`en`,{minimumFractionDigits:2,maximumFractionDigits:2}):String(Math.round(e)));if(l8(t,i(n)),e)return;let a={v:0};l8(t,i(0)),K.to(a,{v:n,duration:2.2,ease:`expo.out`,onUpdate:()=>{l8(t,i(a.v))},scrollTrigger:{trigger:t,start:`top 85%`}})});let t=d8(`.name > span`),n=t.flatMap(e=>l8(e));t.forEach(u8);let r=new Map(d8(`h2[data-pixel]`).map(e=>[e,l8(e)]));if(r.forEach((e,t)=>u8(t)),u3.print=+!!e,e)return;let i=ab.create(`.intro`,{type:`lines`,mask:`lines`}),a=K.timeline({paused:!0}).to(u3,{print:1,duration:2.2,ease:`power2.out`},0).from(n.flatMap(e=>[...e.children]),{opacity:0,duration:.01,ease:`steps(1)`,stagger:{each:.0035,from:`random`}},.1).from(i.lines,{yPercent:105,duration:.9,ease:`power3.out`,stagger:.08},.7).from(`.sub`,{opacity:0,duration:1},1.1).from(`.bytes span`,{opacity:0,y:8,stagger:.08,duration:.5},.9),o={scramble:e=>{let t=r.get(e);t.forEach(e=>c8(e,`0`));let n={p:0};K.to(n,{p:1,duration:1.8,ease:`none`,scrollTrigger:{trigger:e,start:`top 85%`},onUpdate:()=>t.forEach((e,r)=>c8(e,n.p>=.3+.7*(r+1)/t.length?e.dataset.ch:Math.random()<.5?`0`:`1`))})},drop:e=>{K.from(r.get(e),{yPercent:-120,duration:1.1,ease:`bounce.out`,stagger:.12,scrollTrigger:{trigger:e,start:`top 82%`}})},queue:e=>{K.from(r.get(e),{x:e=>260+e*70,opacity:0,ease:`power2.out`,stagger:.04,scrollTrigger:{trigger:e,start:`top 98%`,end:`top 45%`,scrub:1}})},alarm:e=>{let t=r.get(e);K.timeline({scrollTrigger:{trigger:e,start:`top 80%`}}).from(t,{opacity:0,duration:.05,stagger:{each:.09,from:`random`},ease:`steps(1)`}).fromTo(t,{color:`var(--acc)`},{color:`var(--fg)`,duration:.9,stagger:.05}).to(e,{keyframes:{x:[0,-10,9,-6,4,0]},duration:.45,ease:`none`},.35)},focus:e=>{K.from(r.get(e),{filter:`blur(18px)`,scale:1.7,opacity:0,duration:1.4,ease:`power3.out`,stagger:{each:.1,from:`random`},scrollTrigger:{trigger:e,start:`top 80%`}})},wave:e=>{let t=ab.create(e,{type:`chars`});K.from(t.chars,{rotateX:-100,yPercent:60,opacity:0,transformOrigin:`50% 100%`,stagger:.06,ease:`power2.out`,scrollTrigger:{trigger:e,start:`top 95%`,end:`top 50%`,scrub:1}})},rise:e=>{let t=ab.create(e,{type:`words`,mask:`words`});K.from(t.words,{yPercent:110,duration:1,ease:`expo.out`,stagger:.08,scrollTrigger:{trigger:e,start:`top 80%`}})}};d8(`[data-fx]`).forEach(e=>o[e.dataset.fx](e)),d8(`.lede, .what`).forEach(e=>{let t=ab.create(e,{type:`lines`,mask:`lines`});K.from(t.lines,{yPercent:105,duration:.9,ease:`power3.out`,stagger:.08,scrollTrigger:{trigger:e,start:`top 88%`}})}),d8(`.tools`).forEach(e=>{let t=e.textContent;e.textContent=t.replace(/\S/g,`·`),K.to(e,{scrambleText:{text:t,chars:`lowerCase`,speed:.8},duration:1.4,ease:`none`,scrollTrigger:{trigger:e,start:`top 90%`}})}),d8(`.copy > p:not(.what):not(.links), .copy .result`).forEach(e=>{K.from(e,{opacity:0,filter:`blur(6px)`,duration:1.2,ease:`power2.out`,scrollTrigger:{trigger:e,start:`top 90%`}})}),d8(`.project .art`).forEach(e=>{let t=e.querySelector(`canvas`);K.fromTo(t,{clipPath:`inset(50% 0 50% 0)`},{clipPath:`inset(0% 0 0% 0)`,duration:1.3,ease:`expo.inOut`,scrollTrigger:{trigger:e,start:`top 80%`}}),K.fromTo(e,{y:70},{y:-70,ease:`none`,scrollTrigger:{trigger:e.closest(`.project`),start:`top bottom`,end:`bottom top`,scrub:!0}})});let s=document.querySelector(`.depth ol`);K.fromTo(s,{"--fill":0},{"--fill":1,ease:`none`,scrollTrigger:{trigger:s,start:`top 75%`,end:`bottom 60%`,scrub:!0}}),d8(`.depth li`).forEach(e=>K.from(e,{x:-50,opacity:0,duration:.8,ease:`power3.out`,scrollTrigger:{trigger:e,start:`top 85%`}}));let c=ab.create(`.kitchen p`,{type:`words`});K.from(c.words,{y:()=>20+Math.random()*30,opacity:0,filter:`blur(4px)`,duration:1.4,ease:`power2.out`,stagger:{each:.03,from:`random`},scrollTrigger:{trigger:`.kitchen`,start:`top 85%`}}),d8(`.reach a`).forEach(e=>{let t=K.quickTo(e,`x`,{duration:.5,ease:`power3`}),n=K.quickTo(e,`y`,{duration:.5,ease:`power3`});e.addEventListener(`pointermove`,r=>{let i=e.getBoundingClientRect();t((r.clientX-i.left-i.width/2)*.35),n((r.clientY-i.top-i.height/2)*.5)}),e.addEventListener(`pointerleave`,()=>{t(0),n(0)})});let l=document.querySelector(`.cursor`);if(matchMedia(`(pointer: fine)`).matches){let e=K.quickTo(l,`x`,{duration:.35,ease:`power3`}),t=K.quickTo(l,`y`,{duration:.35,ease:`power3`});addEventListener(`pointermove`,n=>{e(n.clientX),t(n.clientY);let r=n.target;l.classList.toggle(`big`,!!r.closest(`a`)),l.classList.toggle(`art`,!!r.closest(`canvas`))}),document.body.classList.add(`has-cursor`)}return()=>a.play()}(sx),n=function(e){let t=document.querySelectorAll(`.console .path`),n=document.querySelectorAll(`.console pre`),r={n:0},i=``,a=()=>{let e=i.slice(0,Math.round(r.n)).split(`
`).map(e=>{let t=e.search(/((?<!:)\/\/|^\s*#(?!include)|^\s*\/?\*\*?|^\s*\*)/),[n,r]=t>=0?[e.slice(0,t),e.slice(t)]:[e,``];return h8(n).replace(/('[^']*'?|"[^"]*"?|`[^`]*`?)/g,`<i>$1</i>`)+(r?`<em>${h8(r)}</em>`:``)}).map(e=>`<b>${e||` `}</b>`).join(``);n.forEach(t=>{t.innerHTML=e})};return n=>{let o=m8[n];o&&i!==o.code&&(i=o.code,t.forEach(e=>{e.textContent=o.path}),K.killTweensOf(r),r.n=0,e?(r.n=i.length,a()):K.to(r,{n:i.length,duration:Math.min(2.4,i.length/420),ease:`none`,onUpdate:a}))}}(sx);Z.create({trigger:`.contact-in`,start:`top 55%`,end:`bottom top`,onToggle:e=>document.body.toggleAttribute(`data-term`,e.isActive)});let r=document.querySelectorAll(`.tabs a`);document.querySelectorAll(`[data-theme]`).forEach(e=>{let t=e.dataset.theme;Z.create({trigger:e,start:`top 55%`,end:`bottom 55%`,onToggle:e=>{e.isActive&&(function(e){Object.assign(Q,a3[e]),l3()}(t),n(t),r.forEach(e=>{let n=e.dataset.for===t;e.toggleAttribute(`aria-current`,n),n&&e.parentElement.scrollTo({left:e.offsetLeft-e.parentElement.offsetLeft-8,behavior:`smooth`})}))}})}),function(e){let t=[...document.querySelectorAll(`canvas[data-art]`)].map(e=>{let t={cv:e,c:e.getContext(`2d`),draw:e6[e.dataset.art](),th:a3[e.closest(`[data-theme]`).dataset.theme],w:0,h:0,dpr:1,p:0,on:!1,warm:!1,m:null};new ResizeObserver(()=>{t.dpr=Math.min(devicePixelRatio,2),t.w=e.clientWidth,t.h=e.clientHeight,e.width=t.w*t.dpr,e.height=t.h*t.dpr}).observe(e);let n=!!e.closest(`.gallery`);return Z.create({trigger:n?`#surface`:e.closest(`figure`),start:`top bottom`,end:`bottom top`,onUpdate:e=>{t.p=e.progress},onToggle:e=>{t.on=e.isActive}}),e.parentElement.addEventListener(`pointermove`,n=>{let r=e.getBoundingClientRect();t.m={x:n.clientX-r.left,y:n.clientY-r.top}}),e.parentElement.addEventListener(`pointerleave`,()=>{t.m=null}),t}),n=t.find(e=>e.cv.dataset.art===`hoistway`);n&&Z.create({trigger:n.cv,start:`top 85%`,end:`bottom 15%`,onUpdate:e=>{n.p=e.progress}}),K.ticker.add(n=>{let r=t.find(e=>!e.warm&&!e.on&&e.w);r&&(r.warm=!0,Object.assign(Q,r.th),r.c.setTransform(r.dpr,0,0,r.dpr,0,0),r.draw(r.c,r.w,r.h,0,0,null));for(let r of t)r.on&&r.w&&(r.warm=!0,Object.assign(Q,r.th),r.c.setTransform(r.dpr,0,0,r.dpr,0,0),r.c.clearRect(0,0,r.w,r.h),r.draw(r.c,r.w,r.h,e?6:n,r.p,r.m))})}(sx),e(sx),function(e){let t=document.documentElement,n=document.querySelector(`.board`),r=document.querySelector(`#trace`),i=r.querySelector(`.ghost`),a=r.querySelector(`.live`),o=r.querySelector(`.head`),s=r.querySelector(`.pads`),c=[],l=[],u=[];function d(){let e=n.getBoundingClientRect().top+scrollY,t=n.offsetHeight,o=innerWidth<760?[14,30]:[44,76],d=[...document.querySelectorAll(`[data-pad]`)].map(t=>{let n=t.getBoundingClientRect();return n.top+scrollY-e+Math.min(n.height/2,24)});c=[[o[0],innerHeight*.35]],d.forEach((e,t)=>{let n=o[t%2],[r,i]=c[c.length-1];if(n!==r){let t=Math.abs(n-r),a=Math.max(i+8,e-70-t);c.push([r,a],[n,a+t])}c.push([n,Math.max(e,c[c.length-1][1])])}),c.push([c[c.length-1][0],t-40]),l=[0];for(let e=1;e<c.length;e++)l.push(l[e-1]+Math.hypot(c[e][0]-c[e-1][0],c[e][1]-c[e-1][1]));let p=`M`+c.map(e=>e.join(` `)).join(` L`);r.setAttribute(`height`,String(t)),i.setAttribute(`d`,p),a.setAttribute(`d`,p),a.style.strokeDasharray=`${l[l.length-1]}`,s.replaceChildren(),u=d.map((e,t)=>{let n=document.createElementNS(`http://www.w3.org/2000/svg`,`circle`);return n.setAttribute(`cx`,String(o[t%2])),n.setAttribute(`cy`,String(Math.max(e,0))),n.setAttribute(`r`,`5.5`),s.append(n),{y:e,el:n}}),f()}function f(){if(!c.length)return;let e=scrollY+innerHeight>=t.scrollHeight-2?1/0:scrollY+innerHeight*.6-(n.getBoundingClientRect().top+scrollY),r=l[l.length-1],i=c[c.length-1];for(let t=1;t<c.length;t++){let[n,a]=c[t-1],[o,s]=c[t];if(e<=s){let c=s===a?1:Math.max(0,(e-a)/(s-a));r=l[t-1]+(l[t]-l[t-1])*c,i=[n+(o-n)*c,a+(s-a)*c];break}}a.style.strokeDashoffset=String(l[l.length-1]-r),o.setAttribute(`cx`,String(i[0])),o.setAttribute(`cy`,String(i[1])),u.forEach(t=>t.el.classList.toggle(`lit`,t.y<=e))}e.on(`scroll`,f),Z.addEventListener(`refresh`,d),d()}(lx),Z.refresh(),lx.stop(),cx.progress(.85),cx.finish(()=>{lx.start(),t?.()})});export{K as i,d3 as n,Z as r,u3 as t};