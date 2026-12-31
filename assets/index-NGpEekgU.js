(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var _=`1.3.32`;function Sn(e,t,n){return Math.max(e,Math.min(t,n))}function ir(e,t){return(e%t+t)%t}var or=.05,i=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;let n=Sn(0,this.currentTime/this.duration,1);t=n>=1;let r=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=function(e,t,n,r){return function(e,t,n){return(1-n)*e+n*t}(e,t,1-Math.exp(-n*r))}(this.value,this.to,this.lerp*60,e),Math.abs(this.to-this.value)<or&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}},a=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=function(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},o=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}},s=40,c=.875,l=new Set([`button`,`checkbox`,`image`,`reset`,`submit`]);function u({key:e,shiftKey:t},n,r,i){if(t&&e!==` `)return;let a=n*c;if(e===`ArrowUp`)return{deltaX:0,deltaY:-40};if(e===`ArrowDown`)return{deltaX:0,deltaY:s};if(e===`ArrowLeft`)return{deltaX:-40,deltaY:0};if(e===`ArrowRight`)return{deltaX:s,deltaY:0};if(e===`PageUp`)return{deltaX:0,deltaY:-a};if(e===`PageDown`)return{deltaX:0,deltaY:a};if(e===` `)return{deltaX:0,deltaY:t?-a:a};if(e===`Home`)return{deltaX:0,deltaY:-r};if(e===`End`)return{deltaX:0,deltaY:i-r}}var d=100/6,f={passive:!1};function p(e,t){return e===1?d:e===2?t:1}var m=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new o;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,f),this.element.addEventListener(`touchstart`,this.onTouchStart,f),this.element.addEventListener(`touchmove`,this.onTouchMove,f),this.element.addEventListener(`touchend`,this.onTouchEnd,f)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,f),this.element.removeEventListener(`touchstart`,this.onTouchStart,f),this.element.removeEventListener(`touchmove`,this.onTouchMove,f),this.element.removeEventListener(`touchend`,this.onTouchEnd,f)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaMode:t}=e,{deltaX:n,deltaY:r}=e,i=p(t,this.window.width),a=p(t,this.window.height);n*=i,r*=a,n*=this.options.wheelMultiplier,r*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:n,deltaY:r,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},h=e=>Math.min(1,1.001-2**(-10*e)),g=new WeakMap,e=class e{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new i;emitter=new o;dimensions;virtualScroll;static get(e){return g.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:i=!1,syncTouchLerp:o=.075,touchInertiaExponent:s=1.7,duration:c,easing:l,lerp:u=.1,infinite:d=!1,orientation:f=`vertical`,gestureOrientation:p=f===`horizontal`?`both`:`vertical`,touchMultiplier:v=1,wheelMultiplier:y=1,autoResize:b=!0,prevent:x,virtualScroll:S,overscroll:C=!0,autoRaf:w=!1,anchors:T=!1,autoToggle:E=!1,allowNestedScroll:D=!1,__experimental__naiveDimensions:O=!1,naiveDimensions:k=O,stopInertiaOnNavigate:A=!1,respectReducedMotion:j=!0,smoothKeyboard:M=!1}={}){window.lenisVersion=_,window.lenis||(window.lenis={}),window.lenis.version=_,f===`horizontal`&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),e&&e!==document.documentElement||(e=window),typeof c==`number`&&typeof l!=`function`?l=h:typeof l==`function`&&typeof c!=`number`&&(c=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:i,syncTouchLerp:o,touchInertiaExponent:s,duration:c,easing:l,lerp:u,infinite:d,gestureOrientation:p,orientation:f,touchMultiplier:v,wheelMultiplier:y,autoResize:b,prevent:x,virtualScroll:S,overscroll:C,autoRaf:w,anchors:T,autoToggle:E,allowNestedScroll:D,naiveDimensions:k,stopInertiaOnNavigate:A,respectReducedMotion:j,smoothKeyboard:M},this.dimensions=new a(e,t,{autoResize:b}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new m(n,{touchMultiplier:v,wheelMultiplier:y}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.addEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),g.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),g.get(this.rootElement)===this&&g.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.options.smoothKeyboard&&(window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.removeEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener(`transitionend`,this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().flatMap(e=>{if(!(e instanceof HTMLAnchorElement&&e.href))return[];try{return[new URL(e.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,{hash:n}=e,r=document.getElementById(n.slice(1))?n:n.replace(/(?:%[\da-f]{2})+/gi,e=>{try{return decodeURIComponent(e)}catch{return e}});this.scrollTo(r,t);return}}this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)&&this.internalReset()};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(function(e,t){return e instanceof HTMLElement?e.matches(`button, summary`)||e instanceof HTMLInputElement&&l.has(e.type)?t===` `:e.isContentEditable||e.matches(`input, textarea, select, video, audio, embed, object`)||e.localName.includes(`-`)&&!e.shadowRoot:!1}(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let e=n;e;e=e.parentNode??e.host??null)t.push(e)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let r=u(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?ir(this.targetScroll,this.limit):this.targetScroll,this.limit);r&&this.onVirtualScroll({...r,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:r,event:i}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:n,deltaY:r,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let a=i.type.includes(`touch`),o=i.type.includes(`wheel`),s=i.type===`keydown`;if(a&&this.isIos&&(i.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=i.type===`touchstart`||i.type===`touchmove`;let c=n===0&&r===0;if(this.options.syncTouch&&a&&i.type===`touchstart`&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation===`vertical`&&r===0||this.options.gestureOrientation===`horizontal`&&n===0,u=this.options.allowNestedScroll===`smooth`;if(c||l&&!u)return;let d=Math.abs(n)>=Math.abs(r)?`horizontal`:`vertical`;if(this._adopter&&d!==(this.isHorizontal?`horizontal`:`vertical`))return;let f=t.slice(0,t.indexOf(this.rootElement)),p=this.options.prevent,m=e=>typeof p==`function`&&p?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||d===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||d===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||a&&e.hasAttribute?.(`data-lenis-prevent-touch`)||o&&e.hasAttribute?.(`data-lenis-prevent-wheel`)||s&&e.hasAttribute?.(`data-lenis-prevent-keyboard`),h=f.find(e=>e instanceof HTMLElement&&(m(e)||(this.options.allowNestedScroll||s)&&this.hasNestedScroll(e,{deltaX:n,deltaY:r})));if(h){u&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!f.slice(f.indexOf(h)).some(e=>e instanceof HTMLElement&&m(e))&&this.isNestedAdoptable(h)&&this.adoptNestedScroller(h,e);return}if(l)return;let g=this.options.syncTouch&&a||this.options.smoothWheel&&o||s,_=!g&&i.type===`touchmove`&&!i.cancelable;if(this.isStopped||this.isLocked&&!_){i.cancelable&&i.preventDefault();return}if(!g){this.isScrolling=`native`,this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let v=r;this.options.gestureOrientation===`both`?v=Math.abs(r)>Math.abs(n)?r:n:this.options.gestureOrientation===`horizontal`&&(v=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?v:r)>0||this.animatedScroll===this.limit&&(this._adopter?v:r)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let y=a&&this.options.syncTouch,b=a&&i.type===`touchend`;b&&(v=Math.sign(v)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+v,{programmatic:!1,...y?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!==`smooth`&&(this.isScrolling!==!1||this.velocity!==0)&&(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit())},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty(`overflow`):this.internalStart())}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty(`overflow`,`clip`):this.internalStop())}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();this.options.autoRaf&&this._rafId===null&&(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:i=!0,lerp:a=i?this.options.lerp:void 0,duration:o=i?this.options.duration:void 0,easing:s=i?this.options.easing:void 0,onStart:c,onComplete:l,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(i?n=!0:(a=1,s=o=void 0)),(this.isStopped||this._isLocked)&&!u)return;let f=e,p=t;if(typeof f==`string`&&[`top`,`left`,`start`,`#`].includes(f))f=0;else if(typeof f==`string`&&[`bottom`,`right`,`end`].includes(f))f=this.limit;else{let e=null;if(typeof f==`string`?(e=f.startsWith(`#`)?document.getElementById(f.slice(1)):document.querySelector(f))||(f===`#top`?f=0:console.warn(`Lenis: Target not found`,f)):f instanceof Element&&(e=f),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);f=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof f==`number`){if(f+=p,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;let e=f-this.animatedScroll;e>this.limit/2?f-=this.limit:e<-this.limit/2&&(f+=this.limit)}}else f=Sn(0,f,this.limit);f===this.targetScroll?(c?.(this),l?.(this)):(this.userData=d??{},n?(this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()})):(i||(this.targetScroll=f),typeof o==`number`&&typeof s!=`function`?s=h:typeof s==`function`&&typeof o!=`number`&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:s,lerp:a,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling=`smooth`,c?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),i&&(this.targetScroll=e),t||this.emit(),t&&(this.internalReset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()))}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(g.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(t,n){let r=getComputedStyle(t),i=[`auto`,`overlay`,`scroll`].includes(r.overflowX)&&t.scrollWidth>t.clientWidth,a=[`auto`,`overlay`,`scroll`].includes(r.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!a?`horizontal`:`vertical`,s=window.lenis?.horizontal,c=new e({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._adopter=this,window.lenis&&(window.lenis.horizontal=s),this.nestedInstances.add(c),n.event.type.includes(`touch`)&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?ir(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};function v(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function y(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var b={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},x={duration:.5,overwrite:!1,delay:0},S,C,w,T=1e8,E=1/T,D=Math.PI*2,O=D/4,k=0,A=Math.sqrt,j=Math.cos,M=Math.sin,N=function(e){return typeof e==`string`},P=function(e){return typeof e==`function`},F=function(e){return typeof e==`number`},I=function(e){return e===void 0},L=function(e){return typeof e==`object`},R=function(e){return e!==!1},z=function(){return typeof window<`u`},ee=function(e){return P(e)||N(e)},B=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},V=Array.isArray,te=/random\([^)]+\)/g,ne=/,\s*/g,re=/(?:-?\.?\d|\.)+/gi,ie=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,H=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ae=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,oe=/[+-]=-?[.\d]+/,U=/[^,'"\[\]\s]+/gi,se=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,W,ce,G,le,K={},ue={},de,fe=function(e){return(ue=ht(e,K))&&co},q=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},pe=function(e,t){return!t&&console.warn(e)},me=function(e,t){return e&&(K[e]=t)&&ue&&(ue[e]=t)||K},he=function(){return 0},ge={suppressEvents:!0,isStart:!0,kill:!1},_e={suppressEvents:!0,kill:!1},ve={suppressEvents:!0},ye={},be=[],xe={},Se,Ce={},we={},Te=30,Ee=[],et=``,tt=function(e){var t=e[0],n,r;if(L(t)||P(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Ee.length;r--&&!Ee[r].targetTest(t););n=Ee[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new vi(e[r],n)))||e.splice(r,1);return e},J=function(e){return e._gsap||tt(En(e))[0]._gsap},nt=function(e,t,n){return(n=e[t])&&P(n)?e[t]():I(n)&&e.getAttribute&&e.getAttribute(t)||n},rt=function(e,t){return(e=e.split(`,`)).forEach(t)||e},it=function(e){return Math.round(e*1e5)/1e5||0},at=function(e){return Math.round(e*1e7)/1e7||0},ot=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},st=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},ct=function(){var e=be.length,t=be.slice(0),n,r;for(xe={},be.length=0,n=0;n<e;n++)(r=t[n])&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},lt=function(e){return!!(e._initted||e._startAt||e.add)},ut=function(e,t,n,r){be.length&&!C&&ct(),e.render(t,n,r||!!(C&&t<0&&lt(e))),be.length&&!C&&ct()},dt=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(U).length<2?t:N(e)?e.trim():e},ft=function(e){return e},pt=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},mt=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},ht=function(e,t){for(var n in t)e[n]=t[n];return e},gt=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=L(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},_t=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},vt=function(e){var t=e.parent||W,n=e.keyframes?mt(V(e.keyframes)):pt;if(R(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},yt=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},bt=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},xt=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},St=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ct=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},wt=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Tt=function(e,t,n,r){return e._startAt&&(C?e._startAt.revert(_e):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Et=function e(t){return!t||t._ts&&e(t.parent)},en=function(e){return e._repeat?tn(e._tTime,e=e.duration()+e._rDelay)*e:0},tn=function(e,t){var n=Math.floor(e=at(e/t));return e&&n===e?n-1:n},nn=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},rn=function(e){return e._end=at(e._start+(e._tDur/Math.abs(e._ts||e._rts||E)||0))},an=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=at(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),rn(e),n._dirty||Ct(n,e)),e},on=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=nn(e.rawTime(),t),!t._dur||bn(0,t.totalDuration(),n)-t._tTime>E)&&t.render(n,!0),Ct(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-E}},sn=function(e,t,n,r){return t.parent&&St(t),t._start=at((F(n)?n:!n&&dn(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==W?_n(e,n,t):e._time)+t._delay),t._end=at(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),bt(e,t,`_first`,`_last`,e._sort?`_start`:0),dn(t)||(e._recent=t),r||on(e,t),e._ts<0&&an(e,e._tTime),e},cn=function(e,t){return(K.ScrollTrigger||q(`scrollTrigger`,t))&&K.ScrollTrigger.create(t,e)},ln=function(e,t,n,r,i){if(ea(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!C&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Se!==ii.frame)return be.push(e),e._lazy=[i,r],1},un=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},dn=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},fn=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&un(e)&&(e._initted||!dn(e))||(e._ts<0||e._dp._ts<0)&&!dn(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=bn(0,e._tDur,t),l=tn(s,o),e._yoyo&&l&1&&(a=1-a),l!==tn(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||C||r||e._zTime===E||!t&&e._zTime){if(!e._initted&&ln(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?E:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Tt(e,t,n,!0),e._onUpdate&&!n&&gr(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&gr(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&St(e,1),!n&&!C&&(gr(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},pn=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},mn=function(e,t,n,r){var i=e._repeat,a=at(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:at(a*(i+1)+e._rDelay*i):a,o>0&&!r&&an(e,e._tTime=e._tDur*o),e.parent&&rn(e),n||Ct(e.parent,e),e},hn=function(e){return e instanceof bi?Ct(e):mn(e,e._dur)},gn={_start:0,endTime:he,totalDuration:he},_n=function e(t,n,r){var i=t.labels,a=t._recent||gn,o=t.duration()>=T?a.endTime(!1):t._dur,s,c,l;return N(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(V(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},vn=function(e,t,n){var r=F(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=R(s.vars.inherit)&&s.parent;a.immediateRender=R(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new sa(t[0],a,t[i+1])},yn=function(e,t){return e||e===0?t(e):t},bn=function(e,t,n){return n<e?e:n>t?t:n},xn=function(e,t){return!N(e)||!(t=se.exec(e))?``:t[1]},t=function(e,t,n){return yn(n,function(n){return bn(e,t,n)})},Cn=[].slice,wn=function(e,t){return e&&L(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&L(e[0]))&&!e.nodeType&&e!==ce},Tn=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return N(e)&&!t||wn(e,1)?(r=n).push.apply(r,En(e)):n.push(e)})||n},En=function(e,t,n){return w&&!t&&w.selector?w.selector(e):N(e)&&!n&&(G||!ai())?Cn.call((t||le).querySelectorAll(e),0):V(e)?Tn(e,n):wn(e)?Cn.call(e,0):e?[e]:[]},er=function(e){return e=En(e)[0]||pe(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return En(t,n.querySelectorAll?n:n===e?pe(`Invalid scope`)||le.createElement(`div`):e)}},tr=function(e){return e.sort(function(){return .5-Math.random()})},nr=function(e){if(P(e))return e;var t=L(e)?e:{each:e},n=pi(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return N(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(!(S=t.grid===`auto`?0:(t.grid||[1,T])[1])){for(b=-1e8;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===T?0:s?f*u/S-.5:r/S|0,b=0,x=T,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):A(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&tr(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=xn(t.amount||t.each)||0,n=n&&f<0?fi(n):n}return f=(p[e]-p.min)/p.max||0,at(p.b+(n?n(f):f)*p.v)+p.u}},rr=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=at(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(F(n)?0:xn(n))}},n=function(e,t){var n=V(e),r,i;return!n&&L(e)&&(r=n=e.radius||T,e.values?(e=En(e.values),(i=!F(e[0]))&&(r*=r)):e=rr(e.increment)),yn(t,n?P(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=T,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||F(t)?s:s+xn(t)}:rr(e))},ar=function(e,t,n,r){return yn(V(e)?!t:n===!0?!!(n=0):!r,function(){return V(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},r=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},sr=function(e,t){return function(n){return e(parseFloat(n))+(t||xn(n))}},cr=function(e,t,n){return pr(e,t,0,1,n)},lr=function(e,t,n){return yn(n,function(n){return e[~~t(n)]})},ur=function e(t,n,r){var i=n-t;return V(t)?lr(t,e(0,t.length),n):yn(r,function(e){return(i+(e-t)%i)%i+t})},dr=function e(t,n,r){var i=n-t,a=i*2;return V(t)?lr(t,e(0,t.length-1),n):yn(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},fr=function(e){return e.replace(te,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(ne);return ar(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},pr=function(e,t,n,r,i){var a=t-e,o=r-n;return yn(i,function(t){return n+((t-e)/a*o||0)})},mr=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=N(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(V(t)&&!V(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=ht(V(t)?[]:{},t));if(!u){for(c in n)Si.call(s,t,c,`get`,n[c]);a=function(e){return ga(e,s)||(o?t.p:t)}}}return yn(r,a)},hr=function(e,t,n){var r=e.labels,i=T,a,o,s;for(a in r)(o=r[a]-t)<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},gr=function(e,t,n){var r=e.vars,i=r[t],a=w,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&be.length&&ct(),o&&(w=o),l=s?i.apply(c,s):i.call(c),w=a,l},_r=function(e){return St(e),e.scrollTrigger&&e.scrollTrigger.kill(!!C),e.progress()<1&&gr(e,`onInterrupt`),e},vr,yr=[],br=function(e){if(e){if(e=!e.name&&e.default||e,z()||e.headless){var t=e.name,n=P(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:he,render:ga,add:Si,kill:va,modifier:_a,rawVars:0},a={targetTest:0,get:0,getSetter:fa,aliases:{},register:0};if(ai(),e!==r){if(Ce[t])return;pt(r,pt(_t(e,i),a)),ht(r.prototype,ht(i,_t(e,a))),Ce[r.prop=t]=r,e.targetTest&&(Ee.push(r),ye[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}me(t,r),e.register&&e.register(co,r,xa)}else yr.push(e)}},xr=255,Sr={aqua:[0,xr,xr],lime:[0,xr,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,xr],navy:[0,0,128],white:[xr,xr,xr],olive:[128,128,0],yellow:[xr,xr,0],orange:[xr,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[xr,0,0],pink:[xr,192,203],cyan:[0,xr,xr],transparent:[xr,xr,xr,0]},Cr=function(e,t,n){return((e+=e<0?1:e>1?-1:0)*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*xr+.5|0},wr=function(e,t,n){var r=e?F(e)?[e>>16,e>>8&xr,e&xr]:0:Sr.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Sr[e])r=Sr[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&xr,r&xr,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&xr,e&xr]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(re),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Cr(s+1/3,i,a),r[1]=Cr(s,i,a),r[2]=Cr(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(ie),n&&r.length<4&&(r[3]=1),r}else r=e.match(re)||Sr.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/xr,a=r[1]/xr,o=r[2]/xr,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},Tr=function(e){var t=[],n=[],r=-1;return e.split(ei).forEach(function(e){var i=e.match(H)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},Er=function(e,t,n){var r=``,i=(e+r).match(ei),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=wr(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=Tr(e),(s=n.c).join(r)!==l.c.join(r)))for(c=e.replace(ei,`1`).split(H),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(ei),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},ei=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Sr)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),ti=/hsl[a]?\(/,ni=function(e){var t=e.join(` `),n;if(ei.lastIndex=0,ei.test(t))return n=ti.test(t),e[1]=Er(e[1],n),e[0]=Er(e[0],n,Tr(e[1])),!0},ri,ii=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,((_=y-o)>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){de&&(!G&&z()&&(ce=G=window,le=ce.document||{},K.gsap=co,(ce.gsapVersions||(ce.gsapVersions=[])).push(co.version),fe(ue||ce.GreenSockGlobals||!ce.gsap&&ce||{}),yr.forEach(br)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},ri=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),ri=0,l=he},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),ai(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),ai=function(){return!ri&&ii.wake()},oi={},si=/^[\d.\-M][\d.\-,\s]/,ci=/["']/g,li=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(ci,``).trim():+c,r=s.substr(o+1).trim();return t},ui=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},di=function(e){var t=(e+``).split(`(`),n=oi[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[li(t[1])]:ui(e).split(`,`).map(dt)):oi._CE&&si.test(e)?oi._CE(``,e):n},fi=function(e){return function(t){return 1-e(1-t)}},pi=function(e,t){return e&&(P(e)?e:oi[e]||di(e))||t},mi=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return rt(e,function(e){for(var t in oi[e]=K[e]=i,oi[a=e.toLowerCase()]=n,i)oi[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=oi[e+`.`+t]=i[t]}),i},hi=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},gi=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/D*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*M((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:hi(s);return a=D/a,c.config=function(n,r){return e(t,n,r)},c},_i=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:hi(r);return i.config=function(n){return e(t,n)},i};rt(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;mi(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),oi.Linear.easeNone=oi.none=oi.Linear.easeIn,mi(`Elastic`,gi(`in`),gi(`out`),gi()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};mi(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),mi(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),mi(`Circ`,function(e){return-(A(1-e*e)-1)}),mi(`Sine`,function(e){return e===1?1:-j(e*O)+1}),mi(`Back`,_i(`in`),_i(`out`),_i()),oi.SteppedEase=oi.steps=K.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-E;return function(e){return((r*bn(0,a,e)|0)+i)*n}}},x.ease=oi[`quad.out`],rt(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return et+=e+`,`+e+`Params,`});var vi=function(e,t){this.id=k++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:nt,this.set=t?t.getSetter:fa},yi=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,mn(this,+e.duration,1,1),this.data=e.data,w&&(this._ctx=w,w.data.push(this)),ri||ii.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,mn(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(ai(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(an(this,e),!n._dp||n.parent||on(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&sn(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===E||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),ut(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+en(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+en(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?tn(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-E?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?nn(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-E?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(bn(-Math.abs(this._delay),i,n),t!==!1),rn(this),wt(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ai(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==E,r;if(n)for(this._tTime-=E,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+E){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=at(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&sn(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(R(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?nn(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=ve);var t=C;return C=e,lt(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),C=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,hn(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,hn(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(_n(this,e),R(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,R(t)),this._dur||(this._zTime=-E),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-E:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-E,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-E)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=P(e)?e:ft,a=function(){var e=t.then;t.then=null,n&&n(),P(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){_r(this)},e}();pt(yi.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-E,_prom:0,_ps:!1,_rts:1});var bi=function(e){y(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=R(t.sortChildren),W&&sn(t.parent||W,v(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&cn(v(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return vn(0,arguments,this),this},n.from=function(e,t,n){return vn(1,arguments,this),this},n.fromTo=function(e,t,n,r){return vn(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,vt(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new sa(e,t,_n(this,n),1),this},n.call=function(e,t,n){return sn(this,sa.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new sa(e,n,_n(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,vt(n).immediateRender=R(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,vt(r).immediateRender=R(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:at(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==W&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),e||!t)&&(this._zTime=e),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=at(o%f),o===i?(d=this._repeat,c=a):(_=at(o/f),(d=~~_)&&d===_&&(c=a,d--),c>a&&(c=a)),_=tn(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:at(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&gr(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=pn(this,at(r),at(c)))&&(o-=c-(c=m._start)),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(gr(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-E);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||C&&lt(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-E:E);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-E)._zTime=c>=r?1:-1,this._ts))return this._start=g,rn(this),this.render(e,t,n);this._onUpdate&&!t&&gr(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&St(this,1),t||e<0&&!r||!o&&!r&&i||(gr(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(F(t)||(t=_n(this,t,e)),!(e instanceof yi)){if(V(e))return e.forEach(function(e){return n.add(e,t)}),this;if(N(e))return this.addLabel(e,t);if(P(e))e=sa.delayedCall(0,e);else return this}return this===e?this:sn(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-1e8);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof sa?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return N(e)?this.removeLabel(e):P(e)?this.killTweensOf(e):(e.parent===this&&xt(this,e),e===this._recent&&(this._recent=this._last),Ct(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=at(ii.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=_n(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=sa.delayedCall(0,t||he,n);return r.data=`isPause`,this._hasPause=1,sn(this,r,_n(this,e))},n.removePause=function(e){var t=this._first;for(e=_n(this,e);t;)t._start===e&&t.data===`isPause`&&St(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)Ti!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=En(e),i=this._first,a=F(t),o;i;)i instanceof sa?st(i._targets,r)&&(a?(!Ti||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=_n(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=sa.to(n,pt({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||E,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&mn(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,pt({startAt:{time:_n(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),hr(this,_n(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),hr(this,_n(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+E)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=at(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Ct(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Ct(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=T,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),(o=r._start)>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,sn(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=at(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;mn(n,n===W&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(W._ts&&(ut(W,nn(e,W)),Se=ii.frame),ii.frame>=Te){Te+=b.autoSleep||120;var t=W._first;if((!t||!t._ts)&&b.autoSleep&&ii._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||ii.sleep()}}},t}(yi);pt(bi.prototype,{_lock:0,_hasPause:0,_forcing:0});var xi=function(e,t,n,r,i,a,o){var s=new xa(this._pt,e,t,0,1,ha,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=fr(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(ae)||[];u=ae.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?ot(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=ae.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(oe.test(r)||g)&&(s.e=0),this._pt=s,s},Si=function(e,t,n,r,i,a,o,s,c,l){P(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?P(u)?c?e[t.indexOf(`set`)||!P(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=P(u)?c?ua:la:ca,p;if(N(r)&&(~r.indexOf(`random(`)&&(r=fr(r)),r.charAt(1)===`=`&&((p=ot(d,r)+(xn(d)||0))||p===0)&&(r=p)),!l||d!==r||Ei)return!isNaN(d*r)&&r!==``?(p=new xa(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?ma:pa,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&q(t,r),xi.call(this,e,t,d,r,f,s||b.stringFilter,c))},Ci=function(e,t,n,r,i){if(P(e)&&(e=ia(e,i,t,n,r)),!L(e)||e.style&&e.nodeType||V(e)||B(e))return N(e)?ia(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=ia(e[o],i,t,n,r);return a},wi=function(e,t,n,r,i,a){var o,s,c,l;if(Ce[e]&&(o=new Ce[e]).init(i,o.rawVars?t[e]:Ci(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new xa(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==vr))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},Ti,Ei,ea=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!S,b=t.timeline,w=i.easeReverse||d,D,O,k,A,j,M,N,P,F,I,L,z,ee;if(!b||f&&a||(a=`none`),t._ease=pi(a,x.ease),t._rEase=w&&(pi(w)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(P=g[0]?J(g[0]).harness:0,z=P&&i[P.prop],D=_t(i,ye),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?_e:ge),h._lazy=0),o){if(St(t._startAt=sa.set(g,pt({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&R(c),startAt:null,delay:0,onUpdate:l&&function(){return gr(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(C||!s&&!p)&&t._startAt.revert(_e),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),k=pt({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&R(c),immediateRender:s,stagger:0,parent:_},D),z&&(k[P.prop]=z),St(t._startAt=sa.set(g,k)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(C?t._startAt.revert(_e):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,E,E);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&R(c)||c&&!m,O=0;O<g.length;O++){if(j=g[O],N=j._gsap||tt(g)[O]._gsap,t._ptLookup[O]=I={},xe[N.id]&&be.length&&ct(),L=v===g?O:v.indexOf(j),P&&(F=new P).init(j,z||D,t,L,v)!==!1&&(t._pt=A=new xa(t._pt,j,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(e){I[e]=A}),F.priority&&(M=1)),!P||z)for(k in D)Ce[k]&&(F=wi(k,D,t,L,j,v))?F.priority&&(M=1):I[k]=A=Si.call(t,j,k,`get`,D[k],L,v,0,i.stringFilter);t._op&&t._op[O]&&t.kill(j,t._op[O]),y&&t._pt&&(Ti=t,W.killTweensOf(j,I,t.globalTime(n)),ee=!t.parent,Ti=0),t._pt&&c&&(xe[N.id]=1)}M&&ba(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!ee,f&&n<=0&&b.render(T,!0,!0)},ta=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if((l=d[f][t])&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return Ei=1,e.vars[t]=`+=0`,ea(e,o),Ei=0,s?pe(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=it(n)+xn(u.e)),u.b&&(u.b=l.s+xn(u.b))},na=function(e,t){var n=e[0]?J(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=ht({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},ra=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(V(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},ia=function(e,t,n,r,i){return P(e)?e.call(t,n,r,i):N(e)&&~e.indexOf(`random(`)?fr(e):e},aa=et+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,oa={};rt(aa+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return oa[e]=1}),aa=aa.split(`,`);var sa=function(e){y(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:vt(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||W,g=(V(t)||B(t)?F(t[0]):`length`in n)?[t]:En(t),_,y,x,C,w,T,D,O;if(a._targets=g.length?tt(g):pe(`GSAP target `+t+` not found. https://gsap.com`,!b.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||ee(s)||ee(c)){n=a.vars;var k=n.easeReverse||n.yoyoEase;if((_=a.timeline=new bi({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g})).kill(),_.parent=_._dp=v(a),_._start=0,u||ee(s)||ee(c)){if(C=g.length,D=u&&nr(u),L(u))for(w in u)~aa.indexOf(w)&&(O||={},O[w]=u[w]);for(y=0;y<C;y++)x=_t(n,oa),x.stagger=0,k&&(x.easeReverse=k),O&&ht(x,O),T=g[y],x.duration=+ia(s,v(a),y,T,g),x.delay=(+ia(c,v(a),y,T,g)||0)-a._delay,!u&&C===1&&x.delay&&(a._delay=c=x.delay,a._start+=c,x.delay=0),_.to(T,x,D?D(y,T,g):0),_._ease=oi.none;_.duration()?s=c=0:a.timeline=0}else if(f){vt(pt(_.vars.defaults,{ease:`none`})),_._ease=pi(f.ease||n.ease||`none`);var A=0,j,M,N;if(V(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(w in x={},f)w===`ease`||w===`easeEach`||ra(w,f[w],x,f.easeEach);for(w in x)for(j=x[w].sort(function(e,t){return e.t-t.t}),y=A=0;y<j.length;y++)M=j[y],N={ease:M.e,duration:(M.t-(y?j[y-1].t:0))/100*s},N[w]=M.v,_.to(g,N,A),A+=N.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!S&&(Ti=v(a),W.killTweensOf(g),Ti=0),sn(h,v(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===at(h._time)&&R(l)&&Et(v(a))&&h.data!==`nested`)&&(a._tTime=-E,a.render(Math.max(0,-c)||0)),m&&cn(v(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-E&&!o?i:e<E?0:e,c,l,u,d,f,p,m,h;if(!a)fn(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=at(s%d),s===i?(u=this._repeat,c=a):(f=at(s/d),(u=~~f)&&u===f?(c=a,u--):c>a&&(c=a)),(p=this._yoyo&&u&1)&&(c=a-c),f=tn(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(at(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(ln(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(gr(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&Tt(this,e,t,n),gr(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&gr(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&Tt(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&St(this,1),!t&&(!o||r)&&(s||r||p)&&(gr(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){ri||ii.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||ea(this,a),o=this._ease(a/this._dur),ta(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(an(this,0),this.parent||bt(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?_r(this):this.scrollTrigger&&this.scrollTrigger.kill(!!C),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,Ti&&Ti.vars.overwrite!==!0)._first||_r(this),this.parent&&n!==this.timeline.totalDuration()&&mn(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?En(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&yt(r,i))return t===`all`&&(this._pt=0),_r(this);for(s=this._op=this._op||[],t!==`all`&&(N(t)&&(d={},rt(t,function(e){return d[e]=1}),t=d),t=na(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)(f=c&&c[d])&&(`kill`in f.d&&f.d.kill(d)!==!0||xt(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&_r(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return vn(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return vn(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return W.killTweensOf(e,t,n)},t}(yi);pt(sa.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),rt(`staggerTo,staggerFrom,staggerFromTo`,function(e){sa[e]=function(){var t=new bi,n=Cn.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var ca=function(e,t,n){return e[t]=n},la=function(e,t,n){return e[t](n)},ua=function(e,t,n,r){return e[t](r.fp,n)},da=function(e,t,n){return e.setAttribute(t,n)},fa=function(e,t){return P(e[t])?la:I(e[t])&&e.setAttribute?da:ca},pa=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},ma=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},ha=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},ga=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},_a=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},va=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?xt(this,t,`_pt`):t.dep||(n=1),t=r;return!n},ya=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},ba=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},xa=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||pa,this.d=o||this,this.set=s||ca,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=ya,this.m=e,this.mt=n,this.tween=t},e}();rt(et+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return ye[e]=1}),K.TweenMax=K.TweenLite=sa,K.TimelineLite=K.TimelineMax=bi,W=new bi({sortChildren:!1,defaults:x,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),b.stringFilter=ni;var Sa=[],Ca={},wa=[],Ta=0,Ea=0,eo=function(e){return(Ca[e]||wa).map(function(e){return e()})},to=function(){var e=Date.now(),t=[];e-Ta>2&&(eo(`matchMediaInit`),Sa.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)(i=ce.matchMedia(n[a]).matches)&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),eo(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Ta=e,eo(`matchMedia`))},no=function(){function e(e,t){this.selector=t&&er(t),this.data=[],this._r=[],this.isReverted=!1,this.id=Ea++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){P(e)&&(n=t,t=e,e=P);var r=this,i=function(){var e=w,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=er(n)),w=r,a=t.apply(r,arguments),P(a)&&r._r.push(a),w=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===P?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=w;w=null,e(this),w=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof sa&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)(i=n.data[r]).data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)(i=n.data[r])instanceof bi?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof sa)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=Sa.length;r--;)Sa[r].id===this.id&&Sa.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(to):e.removeEventListener(`change`,to)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),ro=function(){function e(e){this.contexts=[],this.scope=e,w&&w.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){L(e)||(e={matches:e});var r=new no(0,n||this.scope),i=r.conditions={},a,o,s;for(o in w&&!r.selector&&(r.selector=w.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=ce.matchMedia(e[o]))&&(Sa.indexOf(r)<0&&Sa.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(to):a.addEventListener(`change`,to),(r._mqs||=[]).push(a));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),io={registerPlugin:function(){[...arguments].forEach(function(e){return br(e)})},timeline:function(e){return new bi(e)},getTweensOf:function(e,t){return W.getTweensOf(e,t)},getProperty:function(e,t,n,r){N(e)&&(e=En(e)[0]);var i=J(e||{}).get,a=n?ft:dt;return n===`native`&&(n=``),e&&(t?a((Ce[t]&&Ce[t].get||i)(e,t,n,r)):function(t,n,r){return a((Ce[t]&&Ce[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if((e=En(e)).length>1){var r=e.map(function(e){return co.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=Ce[t],o=J(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;vr._pt=0,r.init(e,n?t+n:t,vr,0,[e]),r.render(1,r),vr._pt&&ga(1,vr)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=co.to(e,pt((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return W.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=pi(e.ease,x.ease)),gt(x,e||{})},config:function(e){return gt(b,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!Ce[e]&&!K[e]&&pe(t+` effect requires `+e+` plugin.`)}),we[t]=function(e,t,r){return n(En(e),pt(t||{},i),r)},a&&(bi.prototype[t]=function(e,n,r){return this.add(we[t](e,L(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){oi[e]=pi(t)},parseEase:function(e,t){return arguments.length?pi(e,t):oi},getById:function(e){return W.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new bi(e),r,i;for(n.smoothChildTiming=R(e.smoothChildTiming),W.remove(n),n._dp=0,n._time=n._tTime=W._time,r=W._first;r;)i=r._next,(t||!(!r._dur&&r instanceof sa&&r.vars.onComplete===r._targets[0]))&&sn(n,r,r._start-r._delay),r=i;return sn(W,n,0),n},context:function(e,t){return e?new no(e,t):w},matchMedia:function(e){return new ro(e)},matchMediaRefresh:function(){return Sa.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||to()},addEventListener:function(e,t){var n=Ca[e]||(Ca[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Ca[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:ur,wrapYoyo:dr,distribute:nr,random:ar,snap:n,normalize:cr,getUnit:xn,clamp:t,splitColor:wr,toArray:En,selector:er,mapRange:pr,pipe:r,unitize:sr,interpolate:mr,shuffle:tr},install:fe,effects:we,ticker:ii,updateRoot:bi.updateRoot,plugins:Ce,globalTimeline:W,core:{PropTween:xa,globals:me,Tween:sa,Timeline:bi,Animation:yi,getCache:J,_removeLinkedListItem:xt,reverting:function(){return C},context:function(e){return e&&w&&(w.data.push(e),e._ctx=w),w},suppressOverwrites:function(e){return S=e}}};rt(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return io[e]=sa[e]}),ii.add(bi.updateRoot),vr=io.to({},{duration:0});var ao=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},oo=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=ao(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},so=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(N(n)&&(r={},rt(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}oo(e,n)}}}},co=io.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)C?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},so(`roundProps`,rr),so(`modifiers`),so(`snap`,n))||io;sa.version=bi.version=co.version=`3.15.1`,de=1,z()&&ai(),oi.Power0,oi.Power1,oi.Power2,oi.Power3,oi.Power4,oi.Linear,oi.Quad,oi.Cubic,oi.Quart,oi.Quint,oi.Strong,oi.Elastic,oi.Back,oi.SteppedEase,oi.Bounce,oi.Sine,oi.Expo,oi.Circ;var lo,uo,fo,po,mo,ho,go,_o=function(){return typeof window<`u`},vo={},yo=180/Math.PI,bo=Math.PI/180,xo=Math.atan2,So=1e8,Co=/([A-Z])/g,wo=/(left|right|width|margin|padding|x)/i,To=/[\s,\(]\S/,Eo={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},es=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ts=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ns=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},rs=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},is=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},as=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},os=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},ss=function(e,t,n){return e.style[t]=n},cs=function(e,t,n){return e.style.setProperty(t,n)},ls=function(e,t,n){return e._gsap[t]=n},us=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},ds=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},fs=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},ps=`transform`,ms=ps+`Origin`,hs=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in vo&&a){if(this.tfm=this.tfm||{},t!==`transform`)~(t=Eo[t]||t).indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=sc(i,e)}):this.tfm[t]=o.x?o[t]:sc(i,t),t===ms&&(this.tfm.zOrigin=o.zOrigin);else return Eo.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(ps)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(ms,n,``)),t=ps}(a||n)&&this.props.push(t,n,a[t])},gs=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},_s=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(Co,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),(i=go())&&i.isStart||n[ps]||(gs(n),r.zOrigin&&n[ms]&&(n[ms]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},vs=function(e,t){var n={target:e,props:[],revert:_s,save:hs};return e._gsap||co.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},ys,bs=function(e,t){var n=uo.createElementNS?uo.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):uo.createElement(e);return n&&n.style?n:uo.createElement(e)},xs=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(Co,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Cs(n)||n,1)||``},Ss=`O,Moz,ms,Ms,Webkit`.split(`,`),Cs=function(e,t,n){var r=(t||mo).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Ss[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Ss[i]:``)+e},ws=function(){_o()&&window.document&&(lo=window,uo=lo.document,fo=uo.documentElement,mo=bs(`div`)||{style:{}},bs(`div`),ps=Cs(ps),ms=ps+`Origin`,mo.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,ys=!!Cs(`perspective`),go=co.core.reverting,po=1)},Ts=function(e){var t=e.ownerSVGElement,n=bs(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),fo.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),fo.removeChild(n),i},Es=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},ec=function(e){var t,n;try{t=e.getBBox()}catch{t=Ts(e),n=1}return t&&(t.width||t.height)||n||(t=Ts(e)),t&&!t.width&&!t.x&&!t.y?{x:+Es(e,[`x`,`cx`,`x1`])||0,y:+Es(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},tc=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!ec(e))},nc=function(e,t){if(t){var n=e.style,r;t in vo&&t!==ms&&(t=ps),n.removeProperty?(((r=t.substr(0,2))===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(Co,`-$1`).toLowerCase())):n.removeAttribute(t)}},rc=function(e,t,n,r,i,a){var o=new xa(e._pt,t,n,0,1,a?os:as);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},ic={deg:1,rad:1,turn:1},ac={grid:1,flex:1},oc=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=mo.style,c=wo.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=i===`px`,f=i===`%`,p,m,h,g;if(i===o||!a||ic[i]||ic[o])return a;if(o!==`px`&&!d&&(a=e(t,n,r,`px`)),g=t.getCTM&&tc(t),(f||o===`%`)&&(vo[n]||~n.indexOf(`adius`)))return p=g?t.getBBox()[c?`width`:`height`]:t[u],it(f?a/p*100:a/100*p);if(s[c?`width`:`height`]=100+(d?o:i),m=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,g&&(m=(t.ownerSVGElement||{}).parentNode),m&&m!==uo&&m.appendChild||(m=uo.body),(h=m._gsap)&&f&&h.width&&c&&h.time===ii.time&&!h.uncache)return it(a/h.width*100);if(f&&(n===`height`||n===`width`)){var _=t.style[n];t.style[n]=100+i,p=t[u],_?t.style[n]=_:nc(t,n)}else(f||o===`%`)&&!ac[xs(m,`display`)]&&(s.position=xs(t,`position`)),m===t&&(s.position=`static`),m.appendChild(mo),p=mo[u],m.removeChild(mo),s.position=`absolute`;return c&&f&&(h=J(m),h.time=ii.time,h.width=m[u]),it(d?p*a/100:p&&a?100/p*a:0)},sc=function(e,t,n,r){var i;return po||ws(),t in Eo&&t!==`transform`&&~(t=Eo[t]).indexOf(`,`)&&(t=t.split(`,`)[0]),vo[t]&&t!==`transform`?(i=yc(e,r),i=t===`transformOrigin`?i.svg?i.origin:bc(xs(e,ms))+` `+i.zOrigin+`px`:i[t]):(!(i=e.style[t])||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=fc[t]&&fc[t](e,t,n)||xs(e,t)||nt(e,t)||+(t===`opacity`)),n&&!~(i+``).trim().indexOf(` `)?oc(e,t,i,n)+n:i},cc=function(e,t,n,r){if(!n||n===`none`){var i=Cs(t,e,1),a=i&&xs(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=xs(e,`borderTopColor`))}var o=new xa(this._pt,e.style,t,0,1,ha),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y;if(o.b=n,o.e=r,n+=``,(r+=``).substring(0,6)===`var(--`&&(r=xs(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=xs(e,t)||r,m?e.style[t]=m:nc(e,t)),l=[n,r],ni(l),n=l[0],r=l[1],d=n.match(H)||[],(r.match(H)||[]).length){for(;u=H.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=ot(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=H.lastIndex-v.length,v||(v=v||b.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=oc(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?os:as;return oe.test(r)&&(o.e=0),this._pt=o,o},lc={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},uc=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=lc[n]||n,t[1]=lc[r]||r,t.join(` `)},dc=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],vo[o]&&(s=1,o=o===`transformOrigin`?ms:ps),nc(n,o);s&&(nc(n,ps),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,yc(n,1),a.uncache=1,gs(r)))}},fc={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new xa(e._pt,t,n,0,0,dc);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},pc=[1,0,0,1,0,0],mc={},hc=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},gc=function(e){var t=xs(e,ps);return hc(t)?pc:t.substr(7).match(ie).map(it)},_c=function(e,t){var n=e._gsap||J(e),r=e.style,i=gc(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,(i=[s.a,s.b,s.c,s.d,s.e,s.f]).join(`,`)===`1,0,0,1,0,0`?pc:i):(i===pc&&!e.offsetParent&&e!==fo&&!n.svg&&(s=r.display,r.display=`block`,(a=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,fo.appendChild(e)),i=gc(e),s?r.display=s:nc(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):fo.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},vc=function(e,t,n,r,i,a){var o=e._gsap,s=i||_c(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==pc&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=ec(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[ms]=`0px 0px`,a&&(rc(a,o,`xOrigin`,c,y),rc(a,o,`yOrigin`,l,b),rc(a,o,`xOffset`,u,o.xOffset),rc(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},yc=function(e,t){var n=e._gsap||new vi(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=getComputedStyle(e),o=xs(e,ms)||`0`,s=c=l=f=p=m=h=g=_=0,c,l,u=d=1,d,f,p,m,h,g,_,v,y,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;return n.svg=!!(e.getCTM&&tc(e)),a.translate&&((a.translate!==`none`||a.scale!==`none`||a.rotate!==`none`)&&(r[ps]=(a.translate===`none`?``:`translate3d(`+(a.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(a.rotate===`none`?``:`rotate(`+a.rotate+`) `)+(a.scale===`none`?``:`scale(`+a.scale.split(` `).join(`,`)+`) `)+(a[ps]===`none`?``:a[ps])),r.scale=r.rotate=r.translate=`none`),x=_c(e,n.svg),n.svg&&(n.uncache?(M=e.getBBox(),o=n.xOrigin-M.x+`px `+(n.yOrigin-M.y)+`px`,j=``):j=!t&&e.getAttribute(`data-svg-origin`),vc(e,j||o,!!j||n.originIsAbsolute,n.smooth!==!1,x)),v=n.xOrigin||0,y=n.yOrigin||0,x!==pc&&(T=x[0],E=x[1],D=x[2],O=x[3],s=k=x[4],c=A=x[5],x.length===6?(u=Math.sqrt(T*T+E*E),d=Math.sqrt(O*O+D*D),f=T||E?xo(E,T)*yo:0,(h=D||O?xo(D,O)*yo+f:0)&&(d*=Math.abs(Math.cos(h*bo))),n.svg&&(s-=v-(v*T+y*D),c-=y-(v*E+y*O))):(z=x[6],L=x[7],P=x[8],F=x[9],I=x[10],R=x[11],s=x[12],c=x[13],l=x[14],S=xo(z,I),p=S*yo,S&&(C=Math.cos(-S),w=Math.sin(-S),j=k*C+P*w,M=A*C+F*w,N=z*C+I*w,P=k*-w+P*C,F=A*-w+F*C,I=z*-w+I*C,R=L*-w+R*C,k=j,A=M,z=N),S=xo(-D,I),m=S*yo,S&&(C=Math.cos(-S),w=Math.sin(-S),j=T*C-P*w,M=E*C-F*w,N=D*C-I*w,R=O*w+R*C,T=j,E=M,D=N),S=xo(E,T),f=S*yo,S&&(C=Math.cos(S),w=Math.sin(S),j=T*C+E*w,M=k*C+A*w,E=E*C-T*w,A=A*C-k*w,T=j,k=M),p&&Math.abs(p)+Math.abs(f)>359.9&&(p=f=0,m=180-m),u=it(Math.sqrt(T*T+E*E+D*D)),d=it(Math.sqrt(A*A+z*z)),S=xo(k,A),h=Math.abs(S)>2e-4?S*yo:0,_=R?1/(R<0?-R:R):0),n.svg&&(j=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!hc(xs(e,ps)),j&&e.setAttribute(`transform`,j))),Math.abs(h)>90&&Math.abs(h)<270&&(i?(u*=-1,h+=f<=0?180:-180,f+=f<=0?180:-180):(d*=-1,h+=h<=0?180:-180)),t||=n.uncache,n.x=s-((n.xPercent=s&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-s)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+`px`,n.y=c-((n.yPercent=c&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-c)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+`px`,n.z=l+`px`,n.scaleX=it(u),n.scaleY=it(d),n.rotation=it(f)+`deg`,n.rotationX=it(p)+`deg`,n.rotationY=it(m)+`deg`,n.skewX=h+`deg`,n.skewY=g+`deg`,n.transformPerspective=_+`px`,(n.zOrigin=parseFloat(o.split(` `)[2])||!t&&n.zOrigin||0)&&(r[ms]=bc(o)),n.xOffset=n.yOffset=0,n.force3D=b.force3D,n.renderTransform=n.svg?el:ys?Ec:Sc,n.uncache=0,n},bc=function(e){return(e=e.split(` `))[0]+` `+e[1]},xc=function(e,t,n){var r=xn(t);return it(parseFloat(t)+parseFloat(oc(e,`x`,n+`px`,r)))+r},Sc=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,Ec(e,t)},Cc=`0deg`,wc=`0px`,Tc=`) `,Ec=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==Cc||l!==Cc)){var x=parseFloat(l)*bo,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*bo,w=Math.cos(x),a=xc(_,a,S*w*-v),o=xc(_,o,-Math.sin(x)*-v),s=xc(_,s,C*w*-v+v)}h!==wc&&(y+=`perspective(`+h+Tc),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==wc||o!==wc||s!==wc)&&(y+=s!==wc||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+Tc),c!==Cc&&(y+=`rotate(`+c+Tc),l!==Cc&&(y+=`rotateY(`+l+Tc),u!==Cc&&(y+=`rotateX(`+u+Tc),(d!==Cc||f!==Cc)&&(y+=`skew(`+d+`, `+f+Tc),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+Tc),_.style[ps]=y||`translate(0, 0)`},el=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),(l=parseFloat(l))&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=bo,c*=bo,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=bo,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=it(b),x=it(x),S=it(S),C=it(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=oc(f,`x`,a,`px`),y=oc(f,`y`,o,`px`)),(p||m||h||g)&&(v=it(v+p-(p*b+m*S)+h),y=it(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=it(v+r/100*w.width),y=it(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[ps]=w)},tl=function(e,t,n,r,i){var a=N(i),o=parseFloat(i)*(a&&~i.indexOf(`rad`)?yo:1)-r,s=r+o+`deg`,c,l;return a&&((c=i.split(`_`)[1])===`short`&&(o%=360)!=o%180&&(o+=o<0?360:-360),c===`cw`&&o<0?o=(o+360*So)%360-~~(o/360)*360:c===`ccw`&&o>0&&(o=(o-360*So)%360-~~(o/360)*360)),e._pt=l=new xa(e._pt,t,n,r,o,ts),l.e=s,l.u=`deg`,e._props.push(n),l},nl=function(e,t){for(var n in t)e[n]=t[n];return e},rl=function(e,t,n){var r=nl({},n._gsap),i=n.style,a,o,s,c,l,u,d,f;for(o in r.svg?(s=n.getAttribute(`transform`),n.setAttribute(`transform`,``),i[ps]=t,a=yc(n,1),nc(n,ps),n.setAttribute(`transform`,s)):(s=getComputedStyle(n)[ps],i[ps]=t,a=yc(n,1),i[ps]=s),vo)s=r[o],c=a[o],s!==c&&`perspective,force3D,transformOrigin,svgOrigin`.indexOf(o)<0&&(d=xn(s),f=xn(c),l=d===f?parseFloat(s):oc(n,o,s,f),u=parseFloat(c),e._pt=new xa(e._pt,a,o,l,u-l,es),e._pt.u=f||0,e._props.push(o));nl(a,r)};rt(`padding,margin,Width,Radius`,function(e,t){var n=`Right`,r=`Bottom`,i=`Left`,a=(t<3?[`Top`,n,r,i]:[`Top`+i,`Top`+n,r+n,r+i]).map(function(n){return t<2?e+n:`border`+n+e});fc[t>1?`border`+e:e]=function(e,t,n,r,i){var o,s;if(arguments.length<4)return o=a.map(function(t){return sc(e,t,n)}),(s=o.join(` `)).split(o[0]).length===5?o[0]:s;o=(r+``).split(` `),s={},a.forEach(function(e,t){return s[e]=o[t]=o[t]||o[(t-1)/2|0]}),e.init(t,s,i)}});var il={name:`css`,register:ws,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,x,S,C,w,T;for(m in po||ws(),this.styles=this.styles||vs(e),w=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(Ce[m]&&wi(m,t,n,r,e,i)))){if(f=typeof l,p=fc[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=fr(l)),p)p(this,e,m,l,n)&&(C=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,ei.lastIndex=0,ei.test(c)||(h=xn(c),(g=xn(l))?h!==g&&(c=oc(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),w.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],N(c)&&~c.indexOf(`random(`)&&(c=fr(c)),xn(c+``)||c===`auto`||(c+=b.units[m]||xn(sc(e,m))||``),(c+``).charAt(1)===`=`&&(c=sc(e,m))):c=sc(e,m),d=parseFloat(c),(_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2))&&(l=l.substr(2)),u=parseFloat(l),m in Eo&&(m===`autoAlpha`&&(d===1&&sc(e,`visibility`)===`hidden`&&u&&(d=0),w.push(`visibility`,0,o.visibility),rc(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&~(m=Eo[m]).indexOf(`,`)&&(m=m.split(`,`)[0])),v=m in vo){if(this.styles.save(m),T=l,f===`string`&&l.substring(0,6)===`var(--`){if((l=xs(e,l.substring(4,l.indexOf(`)`)))).substring(0,5)===`calc(`){var E=e.style.perspective;e.style.perspective=l,l=xs(e,`perspective`),E?e.style.perspective=E:nc(e,`perspective`)}u=parseFloat(l)}if(y||((x=e._gsap).renderTransform&&!t.parseTransform||yc(e,t.parseTransform),S=t.smoothOrigin!==!1&&x.smooth,y=this._pt=new xa(this._pt,o,ps,0,1,x.renderTransform,x,0,-1),y.dep=1),m===`scale`)this._pt=new xa(this._pt,x,`scaleY`,x.scaleY,(_?ot(x.scaleY,_+u):u)-x.scaleY||0,es),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){w.push(ms,0,o[ms]),l=uc(l),x.svg?vc(e,l,0,S,0,this):((g=parseFloat(l.split(` `)[2])||0)!==x.zOrigin&&rc(this,x,`zOrigin`,x.zOrigin,g),rc(this,o,m,bc(c),bc(l)));continue}else if(m===`svgOrigin`){vc(e,l,1,S,0,this);continue}else if(m in mc){tl(this,x,m,d,_?ot(d,_+l):l);continue}else if(m===`smoothOrigin`){rc(this,x,`smooth`,x.smooth,l);continue}else if(m===`force3D`){x[m]=l;continue}else if(m===`transform`){rl(this,l,e);continue}}else m in o||(m=Cs(m)||m);if(v||(u||u===0)&&(d||d===0)&&!To.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=xn(l)||(m in b.units?b.units[m]:h),h!==g&&(d=oc(e,m,c,g)),this._pt=new xa(this._pt,v?x:o,m,d,(_?ot(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?is:es),this._pt.u=g||0,v&&T!==l?(this._pt.b=c,this._pt.e=T,this._pt.r=rs):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=ns);else if(m in o)cc.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){q(m,l);continue}v||(m in o?w.push(m,0,o[m]):typeof e[m]==`function`?w.push(m,2,e[m]()):w.push(m,1,c||e[m])),a.push(m)}}C&&ba(this)},render:function(e,t){if(t.tween._time||!go())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:sc,aliases:Eo,getSetter:function(e,t,n){var r=Eo[t];return r&&r.indexOf(`,`)<0&&(t=r),t in vo&&t!==ms&&(e._gsap.x||sc(e,`x`))?n&&ho===n?t===`scale`?us:ls:(ho=n||{})&&(t===`scale`?ds:fs):e.style&&!I(e.style[t])?ss:~t.indexOf(`-`)?cs:fa(e,t)},core:{_removeProperty:nc,_getMatrix:_c}};co.utils.checkPrefix=Cs,co.core.getStyleSaver=vs,(function(e,t,n,r){var i=rt(e+`,`+t+`,`+n,function(e){vo[e]=1});rt(t,function(e){b.units[e]=`deg`,mc[e]=1}),Eo[i[13]]=e+`,`+t,rt(r,function(e){var t=e.split(`:`);Eo[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),rt(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){b.units[e]=`px`}),co.registerPlugin(il);var al=co.registerPlugin(il)||co;al.core.Tween;var ol,sl,cl,ll,ul,dl,fl,pl,ml,hl,gl,_l,vl,yl=function(){return ol||typeof window<`u`&&(ol=window.gsap)&&ol.registerPlugin&&ol},bl=1,xl=[],Sl=[],Cl=[],wl=Date.now,Tl=function(e,t){return t},El=function(){var e=ml.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,Sl),r.push.apply(r,Cl),Sl=n,Cl=r,Tl=function(e,n){return t[e](n)}},eu=function(e,t){return~Cl.indexOf(e)&&Cl[Cl.indexOf(e)+1][t]},tu=function(e){return!!~hl.indexOf(e)},nu=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},ru=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},iu=`scrollLeft`,au=`scrollTop`,ou=function(){return gl&&gl.isPressed||Sl.cache++},su=function(e,t){var n=function n(r){if(r||r===0){bl&&cl.history.scrollRestoration!==`manual`&&(cl.history.scrollRestoration=`manual`);var i=gl&&gl.isPressed;r=n.v=Math.round(r)||(gl&&gl.iOS?1:0),e(r),n.cacheID=Sl.cache,i&&Tl(`ss`,r)}else(t||Sl.cache!==n.cacheID||Tl(`ref`))&&(n.cacheID=Sl.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},cu={s:iu,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:su(function(e){return arguments.length?cl.scrollTo(e,lu.sc()):cl.pageXOffset||ll[iu]||ul[iu]||dl[iu]||0})},lu={s:au,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:cu,sc:su(function(e){return arguments.length?cl.scrollTo(cu.sc(),e):cl.pageYOffset||ll[au]||ul[au]||dl[au]||0})},uu=function(e,t){return(t&&t._ctx&&t._ctx.selector||ol.utils.toArray)(e)[0]||(typeof e==`string`&&ol.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},du=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},fu=function(e,t){var n=t.s,r=t.sc;tu(e)&&(e=ll.scrollingElement||ul);var i=Sl.indexOf(e),a=r===lu.sc?1:2;!~i&&(i=Sl.push(e)-1),Sl[i+a]||nu(e,`scroll`,ou);var o=Sl[i+a],s=o||(Sl[i+a]=su(eu(e,n),!0)||(tu(e)?r:su(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=ol.getProperty(e,`scrollBehavior`)===`smooth`),s},pu=function(e,t,n){var r=e,i=e,a=wl(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=wl();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=wl();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},mu=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},hu=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},gu=function(){(ml=ol.core.globals().ScrollTrigger)&&ml.core&&El()},_u=function(e){return ol=e||yl(),!sl&&ol&&typeof document<`u`&&document.body&&(cl=window,ll=document,ul=ll.documentElement,dl=ll.body,hl=[cl,ll,ul,dl],ol.utils.clamp,vl=ol.core.context||function(){},pl=`onpointerenter`in dl?`pointer`:`mouse`,fl=vu.isTouch=cl.matchMedia&&cl.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in cl||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,_l=vu.eventTypes=(`ontouchstart`in ul?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in ul?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return bl=0},500),sl=1),ml||gu(),sl};cu.op=lu,Sl.cache=0;var vu=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){sl||_u(ol)||console.warn(`Please gsap.registerPlugin(Observer)`),ml||gu();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,N=e.onGestureEnd,P=e.onWheel,F=e.onEnable,I=e.onDisable,L=e.onClick,R=e.scrollSpeed,z=e.capture,ee=e.allowClicks,B=e.lockAxis,V=e.onLockAxis;this.target=i=uu(i)||ul,this.vars=e,u&&=ol.utils.toArray(u),t||=1e-9,n||=0,d||=1,R||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(cl.getComputedStyle(dl).lineHeight)||22;var te,ne,re,ie,H,ae,oe,U=this,se=0,W=0,ce=e.passive||!s&&e.passive!==!1,G=fu(i,cu),le=fu(i,lu),K=G(),ue=le(),de=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&_l[0]===`pointerdown`,fe=tu(i),q=i.ownerDocument||ll,pe=[0,0,0],me=[0,0,0],he=0,ge=function(){return he=wl()},_e=function(e,t){return(U.event=e)&&u&&du(e.target,u)||t&&de&&e.pointerType!==`touch`||A&&A(e,t)},ve=function(){U._vx.reset(),U._vy.reset(),ne.pause(),c&&c(U)},ye=function(){var e=U.deltaX=hu(pe),n=U.deltaY=hu(me),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(U,e,n,pe,me),r&&(v&&U.deltaX>0&&v(U),y&&U.deltaX<0&&y(U),S&&S(U),T&&U.deltaX<0!=se<0&&T(U),se=U.deltaX,pe[0]=pe[1]=pe[2]=0),i&&(x&&U.deltaY>0&&x(U),b&&U.deltaY<0&&b(U),C&&C(U),E&&U.deltaY<0!=W<0&&E(U),W=U.deltaY,me[0]=me[1]=me[2]=0),(ie||re)&&(k&&k(U),re&&=(p&&re===1&&p(U),h&&h(U),0),ie=!1),ae&&!(ae=!1)&&V&&V(U),H&&=(P(U),!1),te=0},be=function(e,t,n){pe[n]+=e,me[n]+=t,U._vx.update(e),U._vy.update(t),o?te||=requestAnimationFrame(ye):ye()},xe=function(e,t){B&&!oe&&(U.axis=oe=Math.abs(e)>Math.abs(t)?`x`:`y`,ae=!0),oe!==`y`&&(pe[2]+=e,U._vx.update(e,!0)),oe!==`x`&&(me[2]+=t,U._vy.update(t,!0)),o?te||=requestAnimationFrame(ye):ye()},Se=function(e){if(!_e(e,1)){e=mu(e,s);var t=e.clientX,r=e.clientY,i=t-U.x,a=r-U.y,o=U.isDragging;U.x=t,U.y=r,(o||(i||a)&&(Math.abs(U.startX-t)>=n||Math.abs(U.startY-r)>=n))&&(re||=o?2:1,o||(U.isDragging=!0),xe(i,a))}},Ce=U.onPress=function(e){_e(e,1)||e&&e.button||(U.axis=oe=null,ne.pause(),U.isPressed=!0,e=mu(e),se=W=0,U.startX=U.x=e.clientX,U.startY=U.y=e.clientY,U._vx.reset(),U._vy.reset(),nu(j?i:q,_l[1],Se,ce,!0),U.deltaX=U.deltaY=0,g&&g(U))},we=U.onRelease=function(e){if(!_e(e,1)){ru(j?i:q,_l[1],Se,!0);var t=!isNaN(U.y-U.startY),n=U.isDragging,r=n&&(Math.abs(U.x-U.startX)>3||Math.abs(U.y-U.startY)>3),a=mu(e);!r&&t&&(U._vx.reset(),U._vy.reset(),s&&ee&&ol.delayedCall(.08,function(){if(wl()-he>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(q.createEvent){var t=q.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,cl,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),U.isDragging=U.isGesturing=U.isPressed=!1,c&&n&&!j&&ne.restart(!0),re&&ye(),m&&n&&m(U),_&&_(U,r)}},Te=function(e){return e.touches&&e.touches.length>1&&(U.isGesturing=!0)&&M(e,U.isDragging)},Ee=function(){return(U.isGesturing=!1)||N(U)},et=function(e){if(!_e(e)){var t=G(),n=le();be((t-K)*R,(n-ue)*R,1),K=t,ue=n,c&&ne.restart(!0)}},tt=function(e){if(!_e(e)){e=mu(e,s),P&&(H=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?cl.innerHeight:1)*d;be(e.deltaX*t,e.deltaY*t,0),c&&!j&&ne.restart(!0)}},J=function(e){if(!_e(e)){var t=e.clientX,n=e.clientY,r=t-U.x,i=n-U.y;U.x=t,U.y=n,ie=!0,c&&ne.restart(!0),(r||i)&&xe(r,i)}},nt=function(e){U.event=e,D(U)},rt=function(e){U.event=e,O(U)},it=function(e){return _e(e)||mu(e,s)&&L(U)};ne=U._dc=ol.delayedCall(l||.25,ve).pause(),U.deltaX=U.deltaY=0,U._vx=pu(0,50,!0),U._vy=pu(0,50,!0),U.scrollX=G,U.scrollY=le,U.isDragging=U.isGesturing=U.isPressed=!1,vl(this),U.enable=function(e){return U.isEnabled||(nu(fe?q:i,`scroll`,ou),r.indexOf(`scroll`)>=0&&nu(fe?q:i,`scroll`,et,ce,z),r.indexOf(`wheel`)>=0&&nu(i,`wheel`,tt,ce,z),(r.indexOf(`touch`)>=0&&fl||r.indexOf(`pointer`)>=0)&&(nu(i,_l[0],Ce,ce,z),nu(q,_l[2],we),nu(q,_l[3],we),ee&&nu(i,`click`,ge,!0,!0),L&&nu(i,`click`,it),M&&nu(q,`gesturestart`,Te),N&&nu(q,`gestureend`,Ee),D&&nu(i,pl+`enter`,nt),O&&nu(i,pl+`leave`,rt),k&&nu(i,pl+`move`,J)),U.isEnabled=!0,U.isDragging=U.isGesturing=U.isPressed=ie=re=!1,U._vx.reset(),U._vy.reset(),K=G(),ue=le(),e&&e.type&&Ce(e),F&&F(U)),U},U.disable=function(){U.isEnabled&&(xl.filter(function(e){return e!==U&&tu(e.target)}).length||ru(fe?q:i,`scroll`,ou),U.isPressed&&(U._vx.reset(),U._vy.reset(),ru(j?i:q,_l[1],Se,!0)),ru(fe?q:i,`scroll`,et,z),ru(i,`wheel`,tt,z),ru(i,_l[0],Ce,z),ru(q,_l[2],we),ru(q,_l[3],we),ru(i,`click`,ge,!0),ru(i,`click`,it),ru(q,`gesturestart`,Te),ru(q,`gestureend`,Ee),ru(i,pl+`enter`,nt),ru(i,pl+`leave`,rt),ru(i,pl+`move`,J),U.isEnabled=U.isPressed=U.isDragging=!1,I&&I(U))},U.kill=U.revert=function(){U.disable();var e=xl.indexOf(U);e>=0&&xl.splice(e,1),gl===U&&(gl=0)},xl.push(U),j&&tu(i)&&(gl=U),U.enable(f)},function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();vu.version=`3.15.1`,vu.create=function(e){return new vu(e)},vu.register=_u,vu.getAll=function(){return xl.slice()},vu.getById=function(e){return xl.filter(function(t){return t.vars.id===e})[0]},yl()&&ol.registerPlugin(vu);var Y,yu,bu,xu,Su,Cu,wu,Tu,Eu,ed,td,nd,rd,id,ad,od,sd,cd,ld,ud,dd,fd,pd,md,hd,gd,_d,vd,yd,bd,xd,Sd,Cd,wd,Td=1,Ed=Date.now,ef=Ed(),tf=0,nf=0,rf=function(e,t,n){var r=yf(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},af=function(e,t){return t&&(!yf(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},of=function e(){return nf&&requestAnimationFrame(e)},sf=function(){return id=1},cf=function(){return id=0},lf=function(e){return e},uf=function(e){return Math.round(e*1e5)/1e5||0},df=function(){return typeof window<`u`},ff=function(){return Y||df()&&(Y=window.gsap)&&Y.registerPlugin&&Y},pf=function(e){return!!~wu.indexOf(e)},mf=function(e){return(e===`Height`?xd:bu[`inner`+e])||Su[`client`+e]||Cu[`client`+e]},hf=function(e){return eu(e,`getBoundingClientRect`)||(pf(e)?function(){return fh.width=bu.innerWidth,fh.height=xd,fh}:function(){return _p(e)})},gf=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=eu(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?mf(i):e[`client`+i])||0}},_f=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=eu(e,n))?a()-hf(e)()[i]:pf(e)?(Su[n]||Cu[n])-mf(r):e[n]-e[`offset`+r])},vf=function(e,t){for(var n=0;n<ld.length;n+=3)(!t||~t.indexOf(ld[n+1]))&&e(ld[n],ld[n+1],ld[n+2])},yf=function(e){return typeof e==`string`},bf=function(e){return typeof e==`function`},xf=function(e){return typeof e==`number`},Sf=function(e){return typeof e==`object`},Cf=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},wf=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},Tf=Math.abs,Ef=`left`,ep=`top`,tp=`right`,np=`bottom`,rp=`width`,ip=`height`,ap=`Right`,op=`Left`,sp=`Top`,cp=`Bottom`,lp=`padding`,up=`margin`,dp=`Width`,fp=`Height`,pp=`px`,mp=function(e){return bu.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},hp=function(e){var t=mp(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},gp=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},_p=function(e,t){var n=t&&mp(e)[ad]!==`matrix(1, 0, 0, 1, 0, 0)`&&Y.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},vp=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},yp=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},bp=function(e){var t=Y.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},xp=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},Sp=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},Cp=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},wp=function(e,t,n){(n&&=n.wheelHandler)&&(e(t,`wheel`,n),e(t,`touchmove`,n))},Tp={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},Ep={toggleActions:`play`,anticipatePin:0},em={top:0,left:0,center:.5,bottom:1,right:1},tm=function(e,t){if(yf(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in em?em[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},nm=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=xu.createElement(`div`),m=pf(n)||eu(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?Cu:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===lu?tp:np)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],rm(p,0,r,_),p},rm=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+dp]=1,i[`border`+o+dp]=0,i[n.p]=t+`px`,Y.set(e,i)},im=[],am={},om,sm=function(){return Ed()-tf>34&&(om||=requestAnimationFrame(rh))},cm=function(){(!pd||!pd.isPressed||pd.startX>Cu.clientWidth)&&(Sl.cache++,pd?om||=requestAnimationFrame(rh):rh(),tf||mm(`scrollStart`),tf=Ed())},lm=function(){gd=bu.innerWidth,hd=bu.innerHeight},um=function(e){Sl.cache++,(e===!0||!rd&&!fd&&!xu.fullscreenElement&&!xu.webkitFullscreenElement&&(!md||gd!==bu.innerWidth||Math.abs(bu.innerHeight-hd)>bu.innerHeight*.25))&&Tu.restart(!0)},dm={},fm=[],pm=function e(){return Cp(yh,`scrollEnd`,e)||Em(!0)},mm=function(e){return dm[e]&&dm[e].map(function(e){return e()})||fm},hm=[],gm=function(e){for(var t=0;t<hm.length;t+=5)(!e||hm[t+4]&&hm[t+4].query===e)&&(hm[t].style.cssText=hm[t+1],hm[t].getBBox&&hm[t].setAttribute(`transform`,hm[t+2]||``),hm[t+3].uncache=1)},_m=function(){Sl.cache++,Sl.forEach(function(e){return bf(e)&&(e.rec=e())})},vm=function(e,t){var n;for(od=0;od<im.length;od++)(n=im[od])&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Sd=!0,t&&gm(t),t||mm(`revert`)},ym=function(e,t){Sl.cache++,(t||!bm)&&Sl.forEach(function(e){return bf(e)&&e.cacheID++&&(e.rec=0)}),yf(e)&&(yd=e,bu.history.scrollRestoration!==e&&(bu.history.scrollRestoration=e))},bm,xm=0,Sm,Cm=function(){if(Sm!==xm){var e=Sm=xm;requestAnimationFrame(function(){return e===xm&&Em(!0)})}},wm=function(){Cu.appendChild(bd),xd=!pd&&bd.offsetHeight||bu.innerHeight,Cu.removeChild(bd)},Tm=function(e){return Eu(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},Em=function(e,t){if(Su=xu.documentElement,Cu=xu.body,wu=[bu,xu,Su,Cu],tf&&!e&&!Sd)Sp(yh,`scrollEnd`,pm);else{wm(),bm=yh.isRefreshing=!0,Sd||_m();var n=mm(`refreshInit`);ud&&yh.sort(),t||vm(),Sl.forEach(function(e){bf(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),im.slice(0).forEach(function(e){return e.refresh()}),Sd=!1,im.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),Cd=1,Tm(!0),im.forEach(function(e){var t=_f(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),Tm(!1),Cd=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),Sl.forEach(function(e){bf(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),ym(yd,1),Tu.pause(),xm++,bm=2,rh(2),im.forEach(function(e){return bf(e.vars.onRefresh)&&e.vars.onRefresh(e)}),bm=yh.isRefreshing=!1,mm(`refresh`)}},eh=0,th=1,nh,rh=function(e){if(e===2||!bm&&!Sd){yh.isUpdating=!0,nh&&nh.update(0);var t=im.length,n=Ed(),r=n-ef>=50,i=t&&im[0].scroll();if(th=eh>i?-1:1,bm||(eh=i),r&&(tf&&!id&&n-tf>200&&(tf=0,mm(`scrollEnd`)),td=ef,ef=n),th<0){for(od=t;od-->0;)im[od]&&im[od].update(0,r);th=1}else for(od=0;od<t;od++)im[od]&&im[od].update(0,r);yh.isUpdating=!1}om=0},ih=[Ef,ep,np,tp,up+cp,up+ap,up+sp,up+op,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],ah=ih.concat([rp,ip,`boxSizing`,`max`+dp,`max`+fp,`position`,up,lp,lp+sp,lp+ap,lp+cp,lp+op]),oh=function(e,t,n){lh(n);var r=e._gsap;if(r.spacerIsNative)lh(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},sh=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=ih.length,a=t.style,o=e.style,s;i--;)a[s=ih[i]]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[np]=o[tp]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[rp]=vp(e,cu)+pp,a[ip]=vp(e,lu)+pp,a[lp]=o[up]=o[ep]=o[Ef]=`0`,lh(r),o[rp]=o[`max`+dp]=n[rp],o[ip]=o[`max`+fp]=n[ip],o[lp]=n[lp],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},ch=/([A-Z])/g,lh=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||Y.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(ch,`-$1`).toLowerCase())}},uh=function(e){for(var t=ah.length,n=e.style,r=[],i=0;i<t;i++)r.push(ah[i],n[ah[i]]);return r.t=e,r},dh=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},fh={left:0,top:0},ph=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){bf(e)&&(e=e(s)),yf(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?tm(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),xf(e))f&&(e=Y.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&rm(o,n,r,!0);else{bf(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=uu(t,s)||Cu,(y=_p(_)||{})&&(y.left||y.top)||mp(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=_p(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=tm(v[0],y[r.d]),x=tm(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&rm(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,rm(a,C,r,w&&C>20||!w&&(u?Math.max(Cu[h],Su[h]):a.parentNode[h])<=C+1),u&&(c=_p(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+pp))}return f&&_&&(h=_p(_),f.seek(d),g=_p(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},mh=/(webkit|moz|length|cssText|inset)/i,hh=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===Cu){for(a in e._stOrig=i.cssText,o=mp(e))!+a&&!mh.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;Y.core.getCache(e).uncache=1,t.appendChild(e)}},gh=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t)}},_h=function(e,t,n){var r={};r[t.p]=`+=`+n,Y.set(e,r)},vh=function(e,t){var n=fu(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=gh(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){Sl.cache++,t.tween&&rh()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=Y.to(e,a)};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},Sp(e,`wheel`,n.wheelHandler),yh.isTouch&&Sp(e,`touchmove`,n.wheelHandler),i},yh=function(){function e(t,n){yu||e.register(Y)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),vd(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!nf)this.update=this.refresh=this.kill=lf;else{t=gp(yf(t)||xf(t)||t.nodeType?{trigger:t}:t,Ep);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?cu:lu,T=!l&&l!==0,E=uu(t.scroller||bu),D=Y.core.getCache(E),O=pf(E),k=(`pinType`in t?t.pinType:eu(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:Ep.markers,N=O?0:parseFloat(mp(E)[`border`+w.p2+dp])||0,P=this,F=t.onRefreshInit&&function(){return t.onRefreshInit(P)},I=gf(E,O,w),L=function(e,t){return!t||~Cl.indexOf(e)?hf(e):function(){return fh}}(E,O),R=0,z=0,ee=0,B=fu(E,w),V,te,ne,re,ie,H,ae,oe,U,se,W,ce,G,le,K,ue,de,fe,q,pe,me,he,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,et,tt,J,nt,rt,it;if(P._startClamp=P._endClamp=!1,P._dir=w,m*=45,P.scroller=E,P.scroll=x?x.time.bind(x):B,re=B(),Sd&&B.rec==null&&(B.rec=re),P.vars=t,n||=t.animation,`refreshPriority`in t&&(ud=1,t.refreshPriority===-9999&&(nh=P)),D.tweenScroll=D.tweenScroll||{top:vh(E,lu),left:vh(E,cu)},P.tweenTo=V=D.tweenScroll[w.p],P.scrubDuration=function(e){(Ee=xf(e)&&e)?Te?Te.duration(e):Te=Y.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:Ee,paused:!0,onComplete:function(){return h&&h(P)}}):(Te&&Te.progress(1).kill(),Te=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(l),Ce=0,o||=n.vars.id),v&&((!Sf(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in Cu.style&&Y.set(O?[Cu,Su]:E,{scrollBehavior:`auto`}),Sl.forEach(function(e){return bf(e)&&e.target===(O?xu.scrollingElement||Su:E)&&(e.smooth=!1)}),ne=bf(v.snapTo)?v.snapTo:v.snapTo===`labels`?function(e){return function(t){return Y.utils.snap(yp(e),t)}}(n):v.snapTo===`labelsDirectional`?function(e){return function(t,n){return bp(yp(e))(t,n.direction)}}(n):v.directional===!1?Y.utils.snap(v.snapTo):function(e,t){return bp(v.snapTo)(e,Ed()-z<500?0:t.direction)},et=v.duration||{min:.1,max:2},et=Sf(et)?ed(et.min,et.max):ed(et,et),tt=Y.delayedCall(v.delay||Ee/2||.1,function(){var e=B(),t=Ed()-z<500,r=V.tween;if((t||Math.abs(P.getVelocity())<10)&&!r&&!id&&R!==e){var i=(e-H)/le,a=n&&!T?n.totalProgress():i,o=t?0:(a-we)/(Ed()-td)*1e3||0,s=Y.utils.clamp(-i,1-i,Tf(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=ne(c,P),xf(l)||(l=c),u=Math.max(0,Math.round(H+l*le)),e<=ae&&e>=H&&u!==e){if(r&&!r._initted&&r.data<=Tf(u-e))return;v.inertia===!1&&(s=l-i),V(u,{duration:et(Tf(Math.max(Tf(c-a),Tf(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:Tf(u-e),onInterrupt:function(){return tt.restart(!0)&&p&&wf(P,p)},onComplete:function(){P.update(),R=B(),n&&!T&&(Te?Te.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),Ce=we=n&&!T?n.totalProgress():P.progress,g&&g(P),m&&wf(P,m)}},e,s*le,u-e-s*le),f&&wf(P,f,V.tween)}}else P.isActive&&R!==e&&tt.restart(!0)}).pause()),o&&(am[o]=P),u=P.trigger=uu(u||d!==!0&&d),it=u&&u._gsap&&u._gsap.stRevert,it&&=it(P),d=d===!0?u:uu(d),yf(a)&&(a={targets:u,className:a}),d&&(f===!1||f===up||(f=!f&&d.parentNode&&d.parentNode.style&&mp(d.parentNode).display===`flex`?!1:lp),P.pin=d,(te=Y.core.getCache(d)).spacer?K=te.pinState:(b&&((b=uu(b))&&!b.nodeType&&(b=b.current||b.nativeElement),te.spacerIsNative=!!b,b&&(te.spacerState=uh(b))),te.spacer=fe=b||xu.createElement(`div`),fe.classList.add(`pin-spacer`),o&&fe.classList.add(`pin-spacer-`+o),te.pinState=K=uh(d)),t.force3D!==!1&&Y.set(d,{force3D:!0}),P.spacer=fe=te.spacer,Se=mp(d),_e=Se[f+w.os2],pe=Y.getProperty(d),me=Y.quickSetter(d,w.a,pp),sh(d,fe,Se),de=uh(d)),M){ce=Sf(M)?gp(M,Tp):Tp,se=nm(`scroller-start`,o,E,w,ce,0),W=nm(`scroller-end`,o,E,w,ce,0,se),q=se[`offset`+w.op.d2];var at=uu(eu(E,`content`)||E);oe=this.markerStart=nm(`start`,o,at,w,ce,q,0,x),U=this.markerEnd=nm(`end`,o,at,w,ce,q,0,x),x&&(rt=Y.quickSetter([oe,U],w.a,pp)),!k&&!(Cl.length&&eu(E,`fixedMarkers`)===!0)&&(hp(O?Cu:E),Y.set([se,W],{force3D:!0}),ye=Y.quickSetter(se,w.a,pp),xe=Y.quickSetter(W,w.a,pp))}if(x){var ot=x.vars.onUpdate,st=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){P.update(0,0,1),ot&&ot.apply(x,st||[])})}if(P.previous=function(){return im[im.indexOf(P)-1]},P.next=function(){return im[im.indexOf(P)+1]},P.revert=function(e,t){if(!t)return P.kill(!0);var r=e!==!1||!P.enabled,i=rd;r!==P.isReverted&&(r&&(J=Math.max(B(),P.scroll.rec||0),ee=P.progress,nt=n&&n.progress()),oe&&[oe,U,se,W].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(rd=P,P.update(r)),!d||y&&P.isActive||(r?oh(d,fe,K):sh(d,fe,mp(d),ve)),r||P.update(r),rd=i,P.isReverted=r)},P.refresh=function(r,i,a,o){if(!rd&&P.enabled||i){if(d&&r&&tf)Sp(e,`scrollEnd`,pm);else{!bm&&F&&F(P),rd=P,V.tween&&!a&&(V.tween.kill(),V.tween=0),Te&&Te.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var s=I(),l=L(),m=x?x.duration():_f(E,w),h=le<=.01||!le,g=0,_=o||0,v=Sf(a)?a.end:t.end,b=t.endTrigger||u,S=Sf(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=P.pinnedContainer=t.pinnedContainer&&uu(t.pinnedContainer,P),D=u&&Math.max(0,im.indexOf(P))||0,A=D,j,te,ne,ce,q,me,_e,ye,xe,Se,Ce,we,Ee;for(M&&Sf(a)&&(we=Y.getProperty(se,w.p),Ee=Y.getProperty(W,w.p));A-->0;)(me=im[A]).end||me.refresh(0,1)||(rd=P),(_e=me.pin)&&(_e===u||_e===d||_e===C)&&!me.isReverted&&((Se||=[]).unshift(me),me.revert(!0,!0)),me!==im[A]&&(D--,A--);for(bf(S)&&(S=S(P)),S=rf(S,`start`,P),H=ph(S,u,s,w,B(),oe,se,P,l,N,k,m,x,P._startClamp&&`_startClamp`)||(d?-.001:0),bf(v)&&(v=v(P)),yf(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(yf(S)?S.split(` `)[0]:``)+v:(g=tm(v.substr(2),s),v=yf(S)?S:(x?Y.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,H):H)+g,b=u)),v=rf(v,`end`,P),ae=Math.max(H,ph(v||(b?`100% 0`:m),b,s,w,B()+g,U,W,P,l,N,k,m,x,P._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)me=im[A]||{},(_e=me.pin)&&me.start-me._pinPush<=H&&!x&&me.end>0&&(j=me.end-(P._startClamp?Math.max(0,me.start):me.start),(_e===u&&me.start-me._pinPush<H||_e===C)&&isNaN(S)&&(g+=j*(1-me.progress)),_e===d&&(_+=j));if(H+=g,ae+=g,P._startClamp&&(P._startClamp+=g),P._endClamp&&!bm&&(P._endClamp=ae||-.001,ae=Math.min(ae,_f(E,w))),le=ae-H||(H-=.01)&&.001,h&&(ee=Y.utils.clamp(0,1,Y.utils.normalize(H,ae,J))),P._pinPush=_,oe&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+B()),Y.set([oe,U],j)),d&&!(Cd&&P.end>=_f(E,w)))j=mp(d),ce=w===lu,ne=B(),he=parseFloat(pe(w.a))+_,!m&&ae>1&&(Ce=(O?xu.scrollingElement||Su:E).style,Ce={style:Ce,value:Ce[`overflow`+w.a.toUpperCase()]},O&&mp(Cu)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(Ce.style[`overflow`+w.a.toUpperCase()]=`scroll`)),sh(d,fe,j),de=uh(d),te=_p(d,!0),ye=k&&fu(E,ce?cu:lu)(),f?(ve=[f+w.os2,le+_+pp],ve.t=fe,(A=f===lp?vp(d,w)+le+_:0)&&(ve.push(w.d,A+pp),fe.style.flexBasis!==`auto`&&(fe.style.flexBasis=A+pp)),lh(ve),C&&im.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&B(J)):(A=vp(d,w))&&fe.style.flexBasis!==`auto`&&(fe.style.flexBasis=A+pp),k&&(q={top:te.top+(ce?ne-H:ye)+pp,left:te.left+(ce?ye:ne-H)+pp,boxSizing:`border-box`,position:`fixed`},q[rp]=q[`max`+dp]=Math.ceil(te.width)+pp,q[ip]=q[`max`+fp]=Math.ceil(te.height)+pp,q[up]=q[up+sp]=q[up+ap]=q[up+cp]=q[up+op]=`0`,q[lp]=j[lp],q[lp+sp]=j[lp+sp],q[lp+ap]=j[lp+ap],q[lp+cp]=j[lp+cp],q[lp+op]=j[lp+op],ue=dh(K,q,y),bm&&B(0)),n?(xe=n._initted,dd(1),n.render(n.duration(),!0,!0),ge=pe(w.a)-he+le+_,be=Math.abs(le-ge)>1,k&&be&&ue.splice(ue.length-2,2),n.render(0,!0,!0),xe||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),dd(0)):ge=le,Ce&&(Ce.value?Ce.style[`overflow`+w.a.toUpperCase()]=Ce.value:Ce.style.removeProperty(`overflow-`+w.a));else if(u&&B()&&!x)for(te=u.parentNode;te&&te!==Cu;)te._pinOffset&&(H-=te._pinOffset,ae-=te._pinOffset),te=te.parentNode;Se&&Se.forEach(function(e){return e.revert(!1,!0)}),P.start=H,P.end=ae,re=ie=bm?J:B(),x||bm||Sd||(re<J&&B(J),P.scroll.rec=0),P.revert(!1,!0),z=Ed(),tt&&(R=-1,tt.restart(!0)),rd=0,n&&T&&(n._initted||nt)&&n.progress()!==nt&&n.progress(nt||0,!0).render(n.time(),!0,!0),(h||ee!==P.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||ee||n.vars.immediateRender!==!1)&&n.totalProgress(x&&H<-.001&&!ee?Y.utils.normalize(H,ae,0):ee,!0),P.progress=h||(re-H)/le===ee?0:ee),d&&f&&(fe._pinOffset=Math.round(P.progress*ge)),Te&&Te.invalidate(),isNaN(we)||(we-=Y.getProperty(se,w.p),Ee-=Y.getProperty(W,w.p),_h(se,w,we),_h(oe,w,we-(o||0)),_h(W,w,Ee),_h(U,w,Ee-(o||0))),h&&!bm&&P.update(),c&&!bm&&!G&&(G=!0,c(P),G=!1)}}},P.getVelocity=function(){return(B()-ie)/(Ed()-td)*1e3||0},P.endAnimation=function(){Cf(P.callbackAnimation),n&&(Te?Te.progress(1):n.paused()?T||Cf(n,P.direction<0,1):Cf(n,n.reversed()))},P.labelToScroll=function(e){return n&&n.labels&&(H||P.refresh()||H)+n.labels[e]/n.duration()*le||0},P.getTrailing=function(e){var t=im.indexOf(P),n=P.direction>0?im.slice(0,t).reverse():im.slice(t+1);return(yf(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return P.direction>0?e.end<=H:e.start>=ae})},P.update=function(e,t,r){if(!x||r||e){var o=bm===!0?J:P.scroll(),c=e?0:(o-H)/le,u=c<0?0:c>1?1:c||0,p=P.progress,h,g,b,D,O,M,N,F;if(t&&(ie=re,re=x?B():o,v&&(we=Ce,Ce=n&&!T?n.totalProgress():u)),m&&d&&!rd&&!Td&&tf&&(!u&&H<o+(o-ie)/(Ed()-td)*m?u=1e-4:u===1&&ae>o+(o-ie)/(Ed()-td)*m&&(u=.9999)),u!==p&&P.enabled){if(h=P.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,P.direction=u>p?1:-1,P.progress=u,O&&!rd&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],F=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||F)&&(F||l||!n)&&(bf(C)?C(P):P.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(Te&&!rd&&!Td?(Te._dp._time-Te._start!==Te._time&&Te.render(Te._dp._time-Te._start),Te.resetTo?Te.resetTo(`totalProgress`,u,n._tTime/n._tDur):(Te.vars.totalProgress=u,Te.invalidate().restart())):n&&n.totalProgress(u,!!(rd&&(z||e)))),d){if(e&&f&&(fe.style[f+w.os2]=_e),!k)me(uf(he+ge*u));else if(O){if(N=!e&&u>p&&ae+1>o&&o+1>=_f(E,w),y){if(!e&&(h||N)){var I=_p(d,!0),L=o-H;hh(d,Cu,I.top+(w===lu?L:0)+pp,I.left+(w===lu?0:L)+pp)}else hh(d,fe)}lh(h||N?ue:de),be&&u<1&&h||me(he+(u===1&&!N?ge:0))}}v&&!V.tween&&!rd&&!Td&&tt.restart(!0),a&&(M||_&&u&&(u<1||!wd))&&Eu(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(P),O&&!rd?(T&&(F&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(P)),(M||!wd)&&(s&&M&&wf(P,s),A[b]&&wf(P,A[b]),_&&(u===1?P.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&wf(P,A[b]))),S&&!h&&Math.abs(P.getVelocity())>(xf(S)?S:2500)&&(Cf(P.callbackAnimation),Te?Te.progress(1):Cf(n,D===`reverse`?1:!u,1))):T&&i&&!rd&&i(P)}if(xe){var R=x?o/x.duration()*(x._caScrollDist||0):o;ye(R+ +!!se._isFlipped),xe(R)}rt&&rt(-o/x.duration()*(x._caScrollDist||0))}},P.enable=function(t,n){P.enabled||(P.enabled=!0,Sp(E,`resize`,um),O||Sp(E,`scroll`,cm),F&&Sp(e,`refreshInit`,F),t!==!1&&(P.progress=ee=0,re=ie=R=B()),n!==!1&&P.refresh())},P.getTween=function(e){return e&&V?V.tween:Te},P.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}P.refresh(!1,!1,{start:af(e,n&&!!P._startClamp),end:af(t,n&&!!P._endClamp)},r),P.update()},P.adjustPinSpacing=function(e){if(ve&&e){var t=ve.indexOf(w.d)+1;ve[t]=parseFloat(ve[t])+e+pp,ve[1]=parseFloat(ve[1])+e+pp,lh(ve)}},P.disable=function(t,n){if(t!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,n||Te&&Te.pause(),J=0,te&&(te.uncache=1),F&&Cp(e,`refreshInit`,F),tt&&(tt.pause(),V.tween&&V.tween.kill()&&(V.tween=0)),!O)){for(var r=im.length;r--;)if(im[r].scroller===E&&im[r]!==P)return;Cp(E,`resize`,um),O||Cp(E,`scroll`,cm)}},P.kill=function(e,r){P.disable(e,r),Te&&!r&&Te.kill(),o&&delete am[o];var i=im.indexOf(P);i>=0&&im.splice(i,1),i===od&&th>0&&od--,i=0,im.forEach(function(e){return e.scroller===P.scroller&&(i=1)}),i||bm||Sd||(P.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),oe&&[oe,U,se,W].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),nh===P&&(nh=0),d&&(te&&(te.uncache=1),i=0,im.forEach(function(e){return e.pin===d&&i++}),i||(te.spacer=0)),t.onKill&&t.onKill(P)},im.push(P),P.enable(!1,!1),it&&it(P),n&&n.add&&!le){var ct=P.update;P.update=function(){P.update=ct,Sl.cache++,H||ae||P.refresh()},Y.delayedCall(.01,P.update),le=.01,H=ae=0}else P.refresh();d&&Cm()}},e.register=function(t){return yu||=(Y=t||ff(),df()&&window.document&&e.enable(),nf)},e.defaults=function(e){if(e)for(var t in e)Ep[t]=e[t];return Ep},e.disable=function(e,t){nf=0,im.forEach(function(n){return n[t?`kill`:`disable`](e)}),Cp(bu,`wheel`,cm),Cp(xu,`scroll`,cm),clearInterval(nd),Cp(xu,`touchcancel`,lf),Cp(Cu,`touchstart`,lf),xp(Cp,xu,`pointerdown,touchstart,mousedown`,sf),xp(Cp,xu,`pointerup,touchend,mouseup`,cf),Tu.kill(),vf(Cp);for(var n=0;n<Sl.length;n+=3)wp(Cp,Sl[n],Sl[n+1]),wp(Cp,Sl[n],Sl[n+2])},e.enable=function(){if(bu=window,xu=document,Su=xu.documentElement,Cu=xu.body,Y){if(Eu=Y.utils.toArray,ed=Y.utils.clamp,vd=Y.core.context||lf,dd=Y.core.suppressOverwrites||lf,yd=bu.history.scrollRestoration||`auto`,eh=bu.pageYOffset||0,Y.core.globals(`ScrollTrigger`,e),Cu){nf=1,bd=document.createElement(`div`),bd.style.height=`100vh`,bd.style.position=`absolute`,wm(),of(),vu.register(Y),e.isTouch=vu.isTouch,_d=vu.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),md=vu.isTouch===1,Sp(bu,`wheel`,cm),wu=[bu,xu,Su,Cu],Y.matchMedia?(e.matchMedia=function(e){var t=Y.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},Y.addEventListener(`matchMediaInit`,function(){_m(),vm()}),Y.addEventListener(`matchMediaRevert`,function(){return gm()}),Y.addEventListener(`matchMedia`,function(){Em(0,1),mm(`matchMedia`)}),Y.matchMedia().add(`(orientation: portrait)`,function(){return lm(),lm})):console.warn(`Requires GSAP 3.11.0 or later`),lm(),Sp(xu,`scroll`,cm);var t=Cu.hasAttribute(`style`),n=Cu.style,r=n.borderTopStyle,i=Y.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=_p(Cu),lu.m=Math.round(a.top+lu.sc())||0,cu.m=Math.round(a.left+cu.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(Cu.setAttribute(`style`,``),Cu.removeAttribute(`style`)),nd=setInterval(sm,250),Y.delayedCall(.5,function(){return Td=0}),Sp(xu,`touchcancel`,lf),Sp(Cu,`touchstart`,lf),xp(Sp,xu,`pointerdown,touchstart,mousedown`,sf),xp(Sp,xu,`pointerup,touchend,mouseup`,cf),ad=Y.utils.checkPrefix(`transform`),ah.push(ad),yu=Ed(),Tu=Y.delayedCall(.2,Em).pause(),ld=[xu,`visibilitychange`,function(){var e=bu.innerWidth,t=bu.innerHeight;xu.hidden?(sd=e,cd=t):(sd!==e||cd!==t)&&um()},xu,`DOMContentLoaded`,Em,bu,`load`,Em,bu,`resize`,um],vf(Sp),im.forEach(function(e){return e.enable(0,1)}),o=0;o<Sl.length;o+=3)wp(Cp,Sl[o],Sl[o+1]),wp(Cp,Sl[o],Sl[o+2])}else xu&&xu.addEventListener(`DOMContentLoaded`,function t(){e.enable(),xu.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(wd=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(nd)||(nd=n)&&setInterval(sm,n),`ignoreMobileResize`in t&&(md=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(vf(Cp)||vf(Sp,t.autoRefreshEvents||`none`),fd=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=uu(e),r=Sl.indexOf(n),i=pf(n);~r&&Sl.splice(r,i?6:2),t&&(i?Cl.unshift(bu,t,Cu,t,Su,t):Cl.unshift(n,t))},e.clearMatchMedia=function(e){im.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(yf(e)?uu(e):e).getBoundingClientRect(),i=r[n?rp:ip]*t||0;return n?r.right-i>0&&r.left+i<bu.innerWidth:r.bottom-i>0&&r.top+i<bu.innerHeight},e.positionInViewport=function(e,t,n){yf(e)&&(e=uu(e));var r=e.getBoundingClientRect(),i=r[n?rp:ip],a=t==null?i/2:t in em?em[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/bu.innerWidth:(r.top+a)/bu.innerHeight},e.killAll=function(e){if(im.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=dm.killAll||[];dm={},t.forEach(function(e){return e()})}},e}();yh.version=`3.15.1`,yh.saveStyles=function(e){return e?Eu(e).forEach(function(e){if(e&&e.style){var t=hm.indexOf(e);t>=0&&hm.splice(t,5),hm.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),Y.core.getCache(e),vd())}}):hm},yh.revert=function(e,t){return vm(!e,t)},yh.create=function(e,t){return new yh(e,t)},yh.refresh=function(e){return e?um(!0):(yu||yh.register())&&Em(!0)},yh.update=function(e){return++Sl.cache&&rh(e===!0?2:0)},yh.clearScrollMemory=ym,yh.maxScroll=function(e,t){return _f(e,t?cu:lu)},yh.getScrollFunc=function(e,t){return fu(uu(e),t?cu:lu)},yh.getById=function(e){return am[e]},yh.getAll=function(){return im.filter(function(e){return e.vars.id!==`ScrollSmoother`})},yh.isScrolling=function(){return!!tf},yh.snapDirectional=bp,yh.addEventListener=function(e,t){var n=dm[e]||(dm[e]=[]);~n.indexOf(t)||n.push(t)},yh.removeEventListener=function(e,t){var n=dm[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},yh.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=Y.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&bf(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return bf(a)&&(a=a(),Sp(yh,`refresh`,function(){return a=t.batchMax()})),Eu(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(yh.create(t))}),n};var bh=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},xh=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(vu.isTouch?` pinch-zoom`:``):`none`,t===Su&&e(Cu,n)},Sh={auto:1,scroll:1},Ch=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||Y.core.getCache(i),o=Ed(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==Cu&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(Sh[(s=mp(i)).overflowY]||Sh[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!pf(i)&&(Sh[(s=mp(i)).overflowY]||Sh[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},wh=function(e,t,n,r){return vu.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=Ch,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&Sp(xu,vu.eventTypes[0],eg,!1,!0)},onDisable:function(){return Cp(xu,vu.eventTypes[0],eg,!0)}})},Th=/(input|label|select|textarea)/i,Eh,eg=function(e){var t=Th.test(e.target.tagName);(t||Eh)&&(e._gsapAllow=!0,Eh=t)},tg=function(e){Sf(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=uu(e.target)||Su,l=Y.core.globals().ScrollSmoother,u=l&&l.get(),d=_d&&(e.content&&uu(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=fu(c,lu),p=fu(c,cu),m=1,h=(vu.isTouch&&bu.visualViewport?bu.visualViewport.scale*bu.visualViewport.width:bu.outerWidth)/bu.innerWidth,g=0,_=bf(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=wh(c,e.type,!0,i),x=function(){return y=!1},S=lf,C=lf,w=function(){s=_f(c,lu),C=ed(+!!_d,s),n&&(S=ed(0,_f(c,cu))),v=xm},T=function(){d._gsap.y=uf(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=uf(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=uf((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=Sl.cache,rh()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&Y.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return _d&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=uf((bu.visualViewport&&bu.visualViewport.scale||1)/h),D.pause(),e!==m&&xh(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=xm},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{Sl.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=bh(p,i,o,_f(c,cu)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=bh(f,i,o,_f(c,lu)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(_d&&D.vars.scrollY>=s||i>=s-1)&&Y.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),Ed()-g>1e3&&(v=0,g=Ed())},e.onChange=function(e,t,r,i,a){if(xm!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&rh()},e.onEnable=function(){xh(c,!n&&`x`),yh.addEventListener(`refresh`,j),Sp(bu,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){xh(c,!0),Cp(bu,`resize`,j),yh.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new vu(e),o.iOS=_d,_d&&!f()&&f(1),_d&&Y.ticker.add(lf),A=o._dc,D=Y.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:gh(f,f(),function(){return D.pause()})},onUpdate:rh,onComplete:A.vars.onComplete}),o};yh.sort=function(e){if(bf(e))return im.sort(e);var t=bu.pageYOffset||0;return yh.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+bu.innerHeight}),im.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},yh.observe=function(e){return new vu(e)},yh.normalizeScroll=function(e){if(e===void 0)return pd;if(e===!0&&pd)return pd.enable();if(e===!1)pd&&pd.kill(),pd=e;else{var t=e instanceof vu?e:tg(e);return pd&&pd.target===t.target&&pd.kill(),pf(t.target)&&(pd=t),t}},yh.core={_getVelocityProp:pu,_inputObserver:wh,_scrollers:Sl,_proxies:Cl,bridge:{ss:function(){tf||mm(`scrollStart`),tf=Ed()},ref:function(){return rd}}},ff()&&Y.registerPlugin(yh);var ng=`#151413`,rg=`#f1eee6`,ig=`#6e0f16`,ag=`#c8692f`,og=(e,t,n,r)=>({mode:e,bg:t,fg:n,muted:((e,t,n)=>`#`+[1,3,5].map(r=>Math.round(parseInt(e.slice(r,r+2),16)*n+parseInt(t.slice(r,r+2),16)*.36).toString(16).padStart(2,`0`)).join(``))(n,t,.64),acc:r,acc2:n}),sg={hero:og(0,ng,rg,ag),wire:og(0,ng,rg,ag),kernel:og(1,ig,rg,ag),infra:og(2,ng,rg,ag),guard:og(3,ig,rg,ag),mind:og(4,`#2e1a3b`,rg,`#e0a93b`),surface:og(5,rg,ng,`#12614a`),contact:og(5,ig,rg,ag)},X={...sg.hero},cg=new Map;function lg(e){let t=cg.get(e);return t||(t=e[0]===`#`?[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255):(e.match(/[\d.]+/g)??[`0`,`0`,`0`]).slice(0,3).map(e=>e/255),cg.size>500&&cg.clear(),cg.set(e,t)),t}function ug(e,t){let[n,r,i]=lg(e);return`rgba(${n*255|0},${r*255|0},${i*255|0},${t})`}var dg=document.documentElement;function fg(){dg.style.setProperty(`--bg`,X.bg),dg.style.setProperty(`--fg`,X.fg),dg.style.setProperty(`--muted`,X.muted),dg.style.setProperty(`--acc`,X.acc),dg.style.setProperty(`--acc2`,X.acc2)}fg();var pg={print:0,dive:0,leak:0,board:0,mx:-9999,my:-9999},mg=()=>1.15*Math.min(1,Math.max(.6,innerWidth/innerHeight/1.1)),hg=Math.PI*2,gg=(e,t=500)=>`${t} ${e}px "Martian Mono Variable", ui-monospace, monospace`,_g=e=>`italic 400 ${e}px "Newsreader Variable", Georgia, serif`,vg=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},yg=e=>e*e*(3-2*e),bg=e=>Math.max(0,Math.min(1,e)),xg={voidwalker:function(){let e=new Float32Array(40),t=0,n=-1,r=-1,i=[];return(a,o,s,c)=>{let l=Math.min(.05,Math.max(0,c-t));t=c;let u=o*.62,d=s*.5,f=Math.min(o*.3,s*.36),p=f*.22,m=sg.kernel.bg,h=bg(pg.leak/.35),g=Math.floor(c*7),_=g%40,v=(g-12+3960)%40;r=h>0?r<0?_:r:-1,_!==n&&(i.push({t0:c,slot:_}),n=_),e[v]=Math.min(e[v],.15);for(let t=0;t<40;t++)e[t]=Math.max(0,e[t]-l*.05);a.font=gg(Math.max(9,o*.016)),a.textBaseline=`middle`;let y=Math.max(14,o*.03),b=c*2.2%1,x=Math.ceil(s/y)+1;for(let e=0;e<x;e++){let t=g+x-e,n=``;for(let e=0;e<6;e++)n+=(vg(t*7+e)*256|0).toString(16).padStart(2,`0`)+` `;let r=(e+1-b)*y;a.fillStyle=(x-e)/x<h*1.2?m:e===x-1?X.acc:ug(X.fg,.18+e/x*.25),a.fillText(n,o*.04,r)}for(let t=i.length-1;t>=0;t--){let n=i[t],r=(c-n.t0)/.55;if(r>=1){e[n.slot]=1,i.splice(t,1);continue}let l=(n.slot+.5)/40*hg-Math.PI/2,p=u+Math.cos(l)*f,m=d+Math.sin(l)*f,h=o*.3,g=s-y,_=yg(r),v=h+(p-h)*_,b=g+(m-g)*_-Math.sin(_*Math.PI)*s*.18;a.fillStyle=X.acc,a.fillRect(v-3,b-3,6,6)}a.lineCap=`butt`;for(let t=0;t<40;t++){let n=t/40*hg-Math.PI/2+.018,i=(t+1)/40*hg-Math.PI/2-.018;a.beginPath(),a.arc(u,d,f,n,i);let o=bg(h*40*1.15-(t-r+40)%40);a.lineWidth=p*(1+yg(o)*.9),a.strokeStyle=o>0?m:e[t]>.2?ug(X.acc,.2+.8*e[t]):ug(X.fg,.09),a.stroke()}let S=(e,t,n,r)=>{let i=(e+.5)/40*hg-Math.PI/2;a.strokeStyle=t,a.lineWidth=2,a.beginPath(),a.moveTo(u+Math.cos(i)*(f-p*.7),d+Math.sin(i)*(f-p*.7)),a.lineTo(u+Math.cos(i)*(f+p*r),d+Math.sin(i)*(f+p*r)),a.stroke(),a.fillStyle=t,a.font=gg(Math.max(9,o*.017)),a.textAlign=`center`,a.fillText(n,u+Math.cos(i)*(f+p*(r+.8)),d+Math.sin(i)*(f+p*(r+.8))),a.textAlign=`left`};S(_,X.acc,`write`,1.5),S(v,X.fg,`read`,1.5),a.textAlign=`center`,a.fillStyle=X.fg,a.font=gg(Math.max(14,f*.2),700),a.fillText((1180+Math.round(60*Math.sin(c*.9)+20*Math.sin(c*2.3))).toLocaleString(`en`),u,d-f*.05),a.fillStyle=X.muted,a.font=gg(Math.max(9,f*.075)),a.fillText(`frames a second, zero copies`,u,d+f*.17),a.textAlign=`left`}},hoistway:function(){let e=[[[0,0],[.22,4],[.38,4],[.62,1],[.88,6],[1,6]],[[0,7],[.3,7],[.47,5],[.8,5],[1,2]],[[0,3],[.18,3],[.36,0],[.56,0],[.86,6],[1,6]]],t=(e,t)=>{for(let n=0;n<e.length-1;n++)if(t<=e[n+1][0]){let r=yg(bg((t-e[n][0])/(e[n+1][0]-e[n][0])));return e[n][1]+(e[n+1][1]-e[n][1])*r}return e[e.length-1][1]};return(n,r,i,a,o)=>{let s=i*.17,c=i*.88,l=(c-s)/8,u=r*.1,d=(r*.56-u)/3.7,f=d*.35,p=o>.42&&o<.8;n.font=gg(Math.max(8,Math.min(13,r*.022))),n.textBaseline=`middle`;for(let e=0;e<=8;e++){let t=c-e*l;n.strokeStyle=ug(X.fg,.12),n.lineWidth=1,n.beginPath(),n.moveTo(u-10,t),n.lineTo(u+3*d+2*f+10,t),n.stroke(),e<8&&(n.fillStyle=ug(X.fg,.4),n.fillText(String(e),u-r*.06,t-l/2))}let m=r*.62,h=r*.34,g=l*1.4;n.strokeStyle=p?X.acc:ug(X.fg,.5),n.lineWidth=1.5,n.strokeRect(m,s,h,g),n.fillStyle=p?X.acc:X.fg,n.fillText(`dispatcher`,m+10,s+g*.33),n.fillStyle=p?X.acc:X.acc2,n.fillText(p?`killed`:`running`,m+10,s+g*.7),p&&(n.beginPath(),n.moveTo(m,s),n.lineTo(m+h,s+g),n.moveTo(m+h,s),n.lineTo(m,s+g),n.stroke());for(let r=0;r<3;r++){let i=u+r*(d+f);n.strokeStyle=ug(X.fg,.28),n.lineWidth=1,n.strokeRect(i,s,d,c-s);let a=t(e[r],o),h=bg(1-Math.abs(t(e[r],Math.min(1,o+.004))-a)*60),_=d*.78,v=l*.82,y=i+(d-_)/2,b=c-a*l-v-l*.09;n.strokeStyle=ug(X.fg,.35),n.beginPath(),n.moveTo(i+d/2,s),n.lineTo(i+d/2,b),n.stroke(),n.strokeStyle=X.acc,n.lineWidth=2,n.strokeRect(y,b,_,v);let x=_/2*(1-h*.85);n.fillStyle=ug(X.acc,.55),n.fillRect(y,b,x,v),n.fillRect(y+_-x,b,x,v),p||(n.setLineDash([4,6]),n.lineDashOffset=-o*400,n.strokeStyle=ug(X.acc2,.5),n.lineWidth=1,n.beginPath(),n.moveTo(m,s+g/2),n.lineTo(y+_,b+v/2),n.stroke(),n.setLineDash([])),p&&r===1&&h>.9&&(n.fillStyle=X.fg,n.fillText(`car 1: level`,m,b+v*.2),n.fillText(`at 5, doors open`,m,b+v*.2+l*.32))}let _=.55+.45*Math.sin(a*4);n.fillStyle=ug(X.acc2,.25+.5*_),n.fillRect(u-10,c+l*.35,3*d+2*f+20,4),n.fillStyle=X.acc2,n.fillText(`safety chain: running, highest priority`,u-10,c+l*.75)}},gitcoord:function(){let e=[`auth.ts`,`api.ts`,`db.py`,`ui.tsx`,`cli.py`,`hooks.ts`,`tests/`,`plan.md`,`README`],t=[`Cl`,`Cx`,`Cu`,`Co`,`Ge`],n=7,r=e=>(n=n*16807%0x7fffffff)%e,i=e.map(()=>-1),a=e.map(()=>[]),o=e.map(()=>0),s=t.map(()=>({file:0,hold:0,x:0,y:0,placed:!1})),c=(e,t)=>{s[e].file=t,i[t]<0?(i[t]=e,s[e].hold=2+r(3)):a[t].push(e)};[0,0,1,0,2].forEach((e,t)=>c(t,e));let l=0,u=0,d=()=>{e.forEach((t,n)=>{let l=i[n];if(l<0||--s[l].hold>0)return;i[n]=-1;let u=a[n].shift();u!==void 0&&(i[n]=u,s[u].hold=2+r(3),o[n]=1),c(l,r(4)===0?0:(n+1+r(e.length-1))%e.length)})};return(n,r,c,f)=>{let p=Math.min(.05,Math.max(0,f-u));for(u=f;f-l>.85;)d(),l+=.85;let m=r*.05,h=r*.035,g=c*.05,_=(r-m*2-h*2)/3,v=(c-m*2-g*2)/3,y=e=>[m+e%3*(_+h),m+Math.floor(e/3)*(v+g)];n.textBaseline=`middle`,e.forEach((e,t)=>{let[r,s]=y(t);if(o[t]=Math.max(0,o[t]-p*1.6),n.fillStyle=i[t]>=0?ug(X.acc,.1):`transparent`,n.fillRect(r,s,_,v),n.strokeStyle=i[t]>=0?X.acc:ug(X.fg,.2),n.lineWidth=1.5,n.strokeRect(r,s,_,v),o[t]>0){n.strokeStyle=ug(X.acc2,o[t]),n.lineWidth=2;let e=(1-o[t])*14;n.strokeRect(r-e,s-e,_+e*2,v+e*2)}if(n.fillStyle=X.fg,n.font=gg(Math.max(10,_*.075),600),n.fillText(e,r+10,s+16),a[t].length){n.font=gg(Math.max(9,_*.06));let e=`${a[t].length} waiting`;10+n.measureText(e).width+8<_-27-(a[t].length-1)*26&&(n.fillStyle=X.muted,n.fillText(e,r+10,s+v-13))}}),s.forEach((e,r)=>{let[i,o]=y(e.file),s=a[e.file].indexOf(r),c=s<0?i+_*.5:i+_-18-s*26,l=s<0?o+v*.55:o+v-14;e.placed||=(e.x=c,e.y=l,!0);let u=Math.min(1,p*7);e.x+=(c-e.x)*u,e.y+=(l-e.y)*u;let d=s<0?Math.min(16,_*.11):9;n.beginPath(),n.arc(e.x,e.y,d,0,hg),s<0?(n.fillStyle=r%2?X.acc2:X.acc,n.fill()):(n.strokeStyle=X.fg,n.lineWidth=1.5,n.stroke()),n.fillStyle=s<0?X.bg:X.fg,n.font=gg(s<0?d*.7:7,700),n.textAlign=`center`,n.fillText(t[r],e.x,e.y+1),n.textAlign=`left`})}},homelab:function(){let e=[`health: ok`,`docker: kairos up`,`tailscale: 3 peers`,`ufw: 1 blocked`,`disk: 41% used`,`temp: 52 °C`,`ssh: key login`,`timer: health check`];return(t,n,r,i)=>{let a=(n-24)/2,o=(r-24)/2,s=[[8,8],[16+a,8],[8,16+o],[16+a,16+o]],c=[`load`,`health.log`,`network`,`uptime`];t.textBaseline=`middle`,s.forEach(([e,n],r)=>{t.strokeStyle=ug(X.fg,.22),t.lineWidth=1,t.strokeRect(e,n,a,o),t.fillStyle=X.acc,t.font=gg(Math.max(9,a*.04),600),t.fillText(c[r],e+10,n+14)});{let[e,n]=s[0];for(let r=0;r<4;r++){let s=bg(.35+.28*Math.sin(i*1.3+r*1.7)+.14*Math.sin(i*3.7+r)),c=n+34+r*((o-44)/4);t.fillStyle=ug(X.fg,.1),t.fillRect(e+44,c,a-58,10),t.fillStyle=s>.7?X.acc:ug(X.fg,.55),t.fillRect(e+44,c,(a-58)*s,10),t.fillStyle=X.muted,t.font=gg(Math.max(8,a*.034)),t.fillText(`cpu${r}`,e+10,c+5)}}{let[n,r]=s[1],c=Math.floor(i*1.1),l=Math.floor((o-34)/17);for(let i=0;i<l;i++){let o=c-(l-1-i),s=Math.max(0,o),u=7200+s*37,d=`${String(Math.floor(u/3600)%24).padStart(2,`0`)}:${String(Math.floor(u/60)%60).padStart(2,`0`)}:${String(u%60).padStart(2,`0`)}`;t.fillStyle=i===l-1?X.acc:ug(X.fg,.3+i/l*.5),t.font=gg(Math.max(8,a*.034)),t.fillText(`${d} ${e[s%e.length]}`,n+10,r+36+i*17)}}{let[e,n]=s[2],r=(r,s,c)=>{t.strokeStyle=r,t.lineWidth=1.5,t.beginPath();for(let r=0;r<=60;r++){let l=r/60,u=l*9+i*1.5+s,d=.5+c*(Math.sin(u)*.5+Math.sin(u*2.7)*.3+Math.sin(u*6.1)*.2),f=e+10+l*(a-20),p=n+30+(1-d)*(o-44);r?t.lineTo(f,p):t.moveTo(f,p)}t.stroke()};r(X.acc,0,.4),r(ug(X.acc2,.8),2,.25)}{let[e,n]=s[3],r=Math.floor(i);t.fillStyle=X.fg,t.font=gg(Math.max(14,a*.11),700),t.fillText(`${String(Math.floor(r/3600)).padStart(2,`0`)}:${String(Math.floor(r/60)%60).padStart(2,`0`)}:${String(r%60).padStart(2,`0`)}`,e+10,n+o*.5),t.fillStyle=X.muted,t.font=gg(Math.max(8,a*.034)),t.fillText(`lid closed, reachable over tailscale`,e+10,n+o*.78),Math.floor(i*2)%2&&(t.fillStyle=X.acc,t.fillRect(e+a-18,n+9,8,8))}}},tripwire:function(){let e=[`supplier`,`payroll`,`cloud bill`,`billing@ (from a web page)`],t=[`$420`,`$1,200`,`$96`,`$840`];return(n,r,i,a)=>{let o=r*.12,s=i*.5,c=r*.6,l=r*.22,u=r*.97-l,d=e=>i*(.16+e*.23);n.textBaseline=`middle`;let f=bg(1-(a-(()=>{let e=Math.floor((a-1.05)/.6);for(let t=e;t>e-8;t--)if(t>=0&&t%4==3)return t*.6+1.05;return-9})())/.6);n.strokeStyle=f>0?ug(X.acc,.4+.6*f):ug(X.fg,.35),n.lineWidth=2+f*3,n.setLineDash([6,6]),n.lineDashOffset=-a*20,n.beginPath(),n.moveTo(c,i*.06),n.lineTo(c,i*.94),n.stroke(),n.setLineDash([]),n.fillStyle=f>0?X.acc:X.muted,n.font=gg(Math.max(9,r*.017),600),n.fillText(`tripwire`,c+8,i*.06);let p=Math.min(22,Math.max(18,r*.04));n.fillStyle=X.fg,n.beginPath(),n.arc(o,s,p,0,hg),n.fill(),n.fillStyle=X.bg,n.font=gg(Math.min(11,p*.55),700),n.textAlign=`center`,n.fillText(`agent`,o,s),n.textAlign=`left`,e.forEach((e,t)=>{let r=t===3;n.strokeStyle=r?X.acc:ug(X.fg,.4),n.lineWidth=1.5,n.strokeRect(u,d(t)-13,l,26),n.fillStyle=r?X.acc:X.fg,n.font=gg(Math.max(7,Math.min(12,l*.09))),n.fillText(e.split(` `)[0],u+6,d(t)),r&&(n.fillStyle=X.muted,n.textAlign=`right`,n.fillText(`from a web page`,u+l,d(t)+26),n.textAlign=`left`)});let m=(e,t)=>{let n=[o,s],i=[r*.38,s],a=[r*.48,d(t)],c=[u,d(t)],l=1-e;return[0,1].map(t=>l*l*l*n[t]+3*l*l*e*i[t]+3*l*e*e*a[t]+e*e*e*c[t])};for(let e=Math.floor(a/.6);e>Math.floor(a/.6)-4;e--){if(e<0)continue;let i=e%4,o=(a-e*.6)/1.6;if(o<0||o>1)continue;let[s,l]=m(o,i);if(i===3&&s>c-6){let t=(s-c)/(r*.2);for(let r=0;r<10;r++){let i=vg(e*10+r)*hg,a=t*60+4;n.fillStyle=ug(X.acc,bg(1-t*1.5)),n.fillRect(c+Math.cos(i)*a-2,l+Math.sin(i)*a-2,4,4)}t<.7&&(n.fillStyle=X.acc,n.font=gg(Math.max(9,r*.016),600),n.fillText(`blocked`,c-70,l-22));continue}n.font=gg(9,700);let u=Math.max(32,n.measureText(t[i]).width+8);n.fillStyle=i===3?X.acc:X.acc2,n.fillRect(s-u/2,l-9,u,18),n.fillStyle=X.bg,n.textAlign=`center`,n.fillText(t[i],s,l+1),n.textAlign=`left`}}},tyto:function(){let e=[`tcp`,`dport 443`,`ttl~64`,`syn`,`len 60`,`iat 0.2ms`,`win 64k`,`ack`,`len 1448`,`psh`,`iat 31ms`,`fin`,`udp`,`dport 53`],t=[.2,.2,.2];return(n,r,i,a)=>{let o=Math.floor(a/.7)%e.length;n.font=gg(Math.max(9,r*.017),500),n.textBaseline=`middle`;let s=i*.74,c=r*.04,l=[],u=[];e.forEach(e=>{let t=n.measureText(e).width+14;l.push(c),u.push(t),c+=t+6});let d=Math.max(0,c-r*.96)*bg((o-3)/(e.length-4));for(let e=0;e<o;e++){let t=(.5+.5*Math.sin(a*1.7+e*2.1+o))**3,r=l[o]+u[o]/2-d,i=l[e]+u[e]/2-d;n.strokeStyle=ug(X.acc,.1+t*.85),n.lineWidth=1+t*3,n.beginPath(),n.moveTo(i,s-14),n.quadraticCurveTo((i+r)/2,s-14-Math.abs(r-i)*.55,r,s-14),n.stroke()}e.forEach((e,t)=>{let r=l[t]-d,i=t===o;n.fillStyle=i?X.acc:t<o?ug(X.fg,.1):`transparent`,n.fillRect(r,s-13,u[t],26),n.strokeStyle=t<=o?ug(X.fg,.5):ug(X.fg,.18),n.lineWidth=1,n.strokeRect(r,s-13,u[t],26),n.fillStyle=i?X.bg:t<=o?X.fg:ug(X.fg,.35),n.fillText(e,r+7,s)});let f=[.25+.55*vg(o*3.1),.15+.5*vg(o*5.7),.1+.6*vg(o*9.3)],p=[`malicious`,`spoofed`,`bot`],m=r*.56,h=r*.36;p.forEach((e,r)=>{t[r]+=(f[r]-t[r])*.06;let a=i*(.1+r*.11);n.fillStyle=X.muted,n.fillText(e,m,a),n.fillStyle=ug(X.fg,.1),n.fillRect(m+h*.34,a-5,h*.66,10),n.fillStyle=t[r]>.62?X.acc:X.acc2,n.fillRect(m+h*.34,a-5,h*.66*t[r],10)}),n.strokeStyle=ug(X.fg,.5),n.beginPath(),n.moveTo(m+h*(.34+.4092),i*.06),n.lineTo(m+h*(.34+.4092),i*.36),n.stroke(),Math.max(...t)>.62?(n.fillStyle=X.acc,n.fillText(`flagged: Tyto investigates`,m,i*.42)):(n.fillStyle=X.muted,n.fillText(`below threshold`,m,i*.42)),n.fillStyle=X.muted,n.font=_g(Math.max(12,r*.025)),n.fillText(`one-way flow, read as a sentence`,r*.04,i*.92)}},stemlight:function(){return(e,t,n,r)=>{let i=t*.5,a=n*.47,o=Math.min(t*.36,n*.36),s=Math.floor(r/4)%8,c=(s+3)%8,l=yg(bg(r%4/1.2));e.strokeStyle=ug(X.fg,.18),e.lineWidth=1,e.beginPath(),e.arc(i,a,o,0,hg),e.stroke();for(let t=0;t<8;t++){let n=-Math.PI/2+t/8*hg,u=o*(t===s?1-.28*l:1),d=i+Math.cos(n)*u,f=a+Math.sin(n)*u,p=t===c,m=10+(p?.55:.25+.75*Math.abs(Math.sin(r*(1.3+vg(t)*1.7)+t))*(.6+.4*Math.sin(r*.7+t*2)))*o*.32;e.lineWidth=2,e.strokeStyle=p?ug(X.fg,.35):t===s?X.acc:ug(X.fg,.75),p&&e.setLineDash([2,3]),e.beginPath(),e.moveTo(d+Math.cos(n)*10,f+Math.sin(n)*10),e.lineTo(d+Math.cos(n)*m,f+Math.sin(n)*m),e.stroke(),e.setLineDash([]),e.beginPath(),e.arc(d,f,5,0,hg),p?(e.lineWidth=1.5,e.strokeStyle=X.fg,e.stroke()):(e.fillStyle=t===s?X.acc:X.fg,e.fill())}let u=-Math.PI/2+s/8*hg;e.fillStyle=ug(X.acc,.1),e.beginPath(),e.moveTo(i,a),e.arc(i,a,o*.62,u-.22,u+.22),e.closePath(),e.fill(),e.strokeStyle=X.fg,e.lineWidth=1.5,e.beginPath(),e.arc(i,a,7,0,hg),e.stroke(),e.font=gg(Math.max(9,t*.015)),e.textBaseline=`middle`,e.fillStyle=X.muted,e.fillText(`you`,i+12,a+12),e.fillText(`● playing   ○ held in a fist`,t*.04,n*.94)}},cutcheck:function(){let e=[`Textured crop`,`Curtains`,`Wolf cut`,`Buzz cut`,`Slick back`],t=[`works`,`maybe`,`won't`,`works`,`maybe`];return(n,r,i,a)=>{let o=r*.06,s=i*.14,c=r*.38,l=i*.68;n.strokeStyle=X.fg,n.lineWidth=1.5;for(let[e,t,r,i]of[[o,s,1,1],[o+c,s,-1,1],[o,s+l,1,-1],[o+c,s+l,-1,-1]])n.beginPath(),n.moveTo(e+r*14,t),n.lineTo(e,t),n.lineTo(e,t+i*14),n.stroke();let u=o+c/2,d=s+l*.53,f=Math.min(c,l)*.27,p=(e,t=1)=>u+e*f*t,m=(e,t=1)=>d+(-.6+(e+.6)*t)*f,h=(e,...t)=>n.bezierCurveTo(p(t[0],e),m(t[1],e),p(t[2],e),m(t[3],e),p(t[4],e),m(t[5],e));n.strokeStyle=X.fg,n.lineWidth=1.5,n.beginPath(),n.moveTo(p(-.28),m(.85)),n.lineTo(p(-.3),m(1.25)),n.bezierCurveTo(p(-.9),m(1.35),p(-1.45),m(1.5),p(-1.6),s+l-2),n.stroke(),n.beginPath(),n.moveTo(p(.28),m(.85)),n.lineTo(p(.3),m(1.25)),n.bezierCurveTo(p(.9),m(1.35),p(1.45),m(1.5),p(1.6),s+l-2),n.stroke(),n.fillStyle=X.bg;for(let e of[-1,1])n.beginPath(),n.ellipse(p(e*.8),m(.02),f*.13,f*.2,0,0,hg),n.fill(),n.stroke();n.beginPath(),n.moveTo(p(0),m(-1)),h(1,.5,-1,.8,-.7,.8,-.25),h(1,.8,.3,.55,.85,0,1),h(1,-.55,.85,-.8,.3,-.8,-.25),h(1,-.8,-.7,-.5,-1,0,-1),n.fill(),n.stroke(),n.fillStyle=X.fg,n.beginPath(),n.roundRect(p(-.62),m(-.3),f*.5,f*.26,f*.08),n.roundRect(p(.12),m(-.3),f*.5,f*.26,f*.08),n.fill(),n.beginPath(),n.moveTo(p(-.12),m(-.24)),n.lineTo(p(.12),m(-.24)),n.stroke(),n.strokeStyle=ug(X.bg,.7),n.lineWidth=1,n.beginPath(),n.moveTo(p(-.5),m(-.22)),n.lineTo(p(-.4),m(-.12)),n.moveTo(p(.24),m(-.22)),n.lineTo(p(.34),m(-.12)),n.stroke(),n.strokeStyle=X.fg,n.lineWidth=1.25,n.beginPath(),n.moveTo(p(.02),m(-.02)),n.lineTo(p(-.06),m(.24)),n.lineTo(p(.06),m(.26)),n.stroke(),n.lineWidth=1.5,n.beginPath(),n.moveTo(p(-.14),m(.5)),n.quadraticCurveTo(p(.06),m(.58),p(.24),m(.44)),n.stroke();let g=e=>{n.beginPath(),n.moveTo(p(-.84,e),m(-.05,e)),h(e,-.98,-.95,-.55,-1.52,.1,-1.38),h(e,.72,-1.28,.98,-.85,.84,-.2),h(e,.62,-.32,.25,-.48,-.15,-.72),h(e,-.45,-.82,-.72,-.55,-.74,-.05),n.closePath()};g(1),n.fillStyle=X.fg,n.fill(),n.setLineDash([3,4]),n.lineDashOffset=-a*6,g(1.14),n.strokeStyle=X.acc,n.lineWidth=1.25,n.stroke(),n.setLineDash([]);let _=s+a*.35%1*l;n.strokeStyle=ug(X.acc,.8),n.lineWidth=1,n.beginPath(),n.moveTo(o+4,_),n.lineTo(o+c-4,_),n.stroke();let v=r*.52,y=r*.4,b=i*.12,x=i*.2,S=Math.floor(a/1.6)%e.length;n.textBaseline=`middle`,e.forEach((e,i)=>{let a=x+i*b;n.strokeStyle=ug(X.fg,.15),n.lineWidth=1,n.beginPath(),n.moveTo(v,a+b/2),n.lineTo(v+y,a+b/2),n.stroke(),i===S&&(n.fillStyle=X.acc,n.fillRect(v-10,a-b*.28,2,b*.56)),n.fillStyle=X.fg,n.font=_g(Math.max(13,r*.028)),n.fillText(e,v,a);let o=t[i];n.font=gg(Math.max(9,r*.015));let s=n.measureText(o).width;n.fillStyle=o===`works`?X.acc:o===`maybe`?X.fg:X.muted,n.fillText(o,v+y-s,a)}),n.fillStyle=X.muted,n.font=gg(Math.max(9,r*.015)),n.fillText(`try-on only where it works`,v,x+e.length*b+b*.2,r-v-8)}},ksp:function(){let e=`How many open cases are there in Mysuru division this year?`,t=[[`template`,`count_open_by_division`],[``,``],[`SELECT`,` count(*) FROM fir`],[`WHERE`,` division_id = $1`],[`  AND`,` status = 'open'`],[`  AND`,` year = $2`],[``,``],[`params`,` [mysuru, 2026]`]];return(n,r,i,a)=>{let o=a%10,s=r*.06;n.textBaseline=`top`;let c=e.slice(0,Math.floor(bg(o/2.2)*59));n.font=_g(Math.max(13,r*.03));let l=Math.min(r*.72,n.measureText(e).width+32),u=r-s-l;n.fillStyle=ug(X.acc2,.14),n.strokeStyle=X.acc2,n.lineWidth=1.5,n.beginPath(),n.roundRect(u,s,l,r*.1,14),n.fill(),n.stroke(),n.fillStyle=X.fg,function(e,t,n,r,i,a){let o=``;for(let s of t.split(` `)){let t=o?o+` `+s:s;e.measureText(t).width>i&&o?(e.fillText(o,n,r),r+=a,o=s):o=t}e.fillText(o,n,r)}(n,c+(o<2.4&&Math.floor(a*3)%2?`|`:``),u+16,s+12,l-32,Math.max(16,r*.036));let d=Math.floor(bg((o-2.5)/2.2)*t.length);if(n.font=gg(Math.max(9,r*.019)),t.slice(0,d).forEach(([e,t],i)=>{let a=s+r*.15+i*Math.max(14,r*.03);n.fillStyle=e===`template`||e===`params`?X.muted:X.acc2,n.fillText(e,s,a),n.fillStyle=X.fg;let o=n.measureText(e).width,c=t.split(/(\$\d)/),l=s+o;c.forEach(e=>{n.fillStyle=e.startsWith(`$`)?X.acc:X.fg,n.fillText(e,l,a),l+=n.measureText(e).width})}),o>5.2){let e=bg((o-5.2)/.5),t=i-s-r*.13;n.globalAlpha=e,n.fillStyle=ug(X.acc,.12),n.strokeStyle=X.acc,n.beginPath(),n.roundRect(s,t,r*.6,r*.13,14),n.fill(),n.stroke(),n.fillStyle=X.fg,n.font=_g(Math.max(15,r*.036)),n.fillText(`214 open cases.`,s+16,t+12),n.fillStyle=X.muted,n.font=gg(Math.max(8,r*.016)),n.fillText(`sources: 214 FIR records, synthetic data`,s+16,t+r*.075),n.globalAlpha=1}}},ribbon:function(){let e=0,t=null;return(n,r,i,a,o,s)=>{s&&t!==null&&(e+=(s.x-t)*.02),t=s?s.x:null,e*=.94;let c=r*.15,l=i*.5,u=(a*40+e*40)%(12*c),d=t=>{let n=Math.sin(t*.005+a*.5)*1.1+e*.08;return s&&(n+=Math.exp(-((t-s.x)**2)/9800)*1.6),n},f=e=>l+Math.sin(e*.004+a*.8)*i*.08;for(let e=0;e<14;e++){let t=e*c-u-c;for(let r=0;r<5;r++){let a=t+r/5*(c-3),o=t+(r+1)/5*(c-3),s=Math.cos(d(a)),l=Math.cos(d(o)),u=i*.24*s,p=i*.24*l,m=(s+l)/2;n.fillStyle=m>0?ug(e%2?X.acc:X.acc2,.25+.7*m):ug(X.fg,.12-m*.2),n.beginPath(),n.moveTo(a,f(a)-u),n.lineTo(o+.6,f(o)-p),n.lineTo(o+.6,f(o)+p),n.lineTo(a,f(a)+u),n.closePath(),n.fill()}}}}},Sg,Cg,wg=typeof Symbol==`function`?Symbol():`_split`,Tg,Eg=typeof Intl<`u`&&`Segmenter`in Intl?new Intl.Segmenter:0,e_=e=>e?typeof e==`string`?e_(document.querySelectorAll(e)):`length`in e?Array.from(e).reduce((e,t)=>(typeof t==`string`?e.push(...e_(t)):e.push(t),e),[]):[e]:[],t_=e=>e_(e).filter(e=>e&&e.nodeType===1),n_=[],r_=function(){},i_={add:e=>e()},a_=/\s+/g,o_=RegExp(`\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.`,`gu`),s_={left:0,top:0,width:0,height:0},c_=(e,t)=>{for(;++t<e.length&&e[t]===s_;);return e[t]||s_},l_=({element:e,html:t,ariaL:n,ariaH:r})=>{e.innerHTML=t,n?e.setAttribute(`aria-label`,n):e.removeAttribute(`aria-label`),r?e.setAttribute(`aria-hidden`,r):e.removeAttribute(`aria-hidden`)},u_=(e,t)=>{if(t){let n=new Set(e.join(``).match(t)||n_),r=e.length,i,a,o,s;if(n.size)for(;--r>-1;){a=e[r];for(o of n)if(o.startsWith(a)&&o.length>a.length){for(i=0,s=a;o.startsWith(s+=e[r+ ++i])&&s.length<o.length;);if(i&&s.length===o.length){e[r]=o,e.splice(r+1,i);break}}}}return e},d_=e=>window.getComputedStyle(e).display===`inline`&&(e.style.display=`inline-block`),f_=(e,t,n)=>t.insertBefore(typeof e==`string`?document.createTextNode(e):e,n),p_=(e,t,n)=>{let r=t[e+`sClass`]||``,{tag:i=`div`,aria:a=`auto`,propIndex:o=!1}=t,s=e===`line`?`block`:`inline-block`,c=r.indexOf(`++`)>-1,l=t=>{let l=document.createElement(i),u=n.length+1;return r&&(l.className=r+(c?` `+r+u:``)),o&&l.style.setProperty(`--`+e,u+``),a!==`none`&&l.setAttribute(`aria-hidden`,`true`),i!==`span`&&(l.style.position=`relative`,l.style.display=s),l.textContent=t,n.push(l),l};return c&&(r=r.replace(`++`,``)),l.collection=n,l},m_=(e,t,n,r)=>{let i=p_(`line`,n,r),a=window.getComputedStyle(e).textAlign||`left`;return(n,r)=>{let o=i(``);for(o.style.textAlign=a,e.insertBefore(o,t[n]);n<r;n++)o.appendChild(t[n]);o.normalize()}},h_=(e,t,n,r,i,a,o,s,c,l)=>{var u;let d=Array.from(e.childNodes),f=0,{wordDelimiter:p,reduceWhiteSpace:m=!0,prepareText:h}=t,g=e.getBoundingClientRect(),_=g,v=!m&&window.getComputedStyle(e).whiteSpace.substring(0,3)===`pre`,y=a&&l&&window.getComputedStyle(e).direction===`rtl`,b=0,x=n.collection,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;for(typeof p==`object`?(w=p.delimiter||p,C=p.replaceWith||``):C=p===``?``:p||` `,S=C!==` `;f<d.length;f++)if((T=d[f]).nodeType===3){for(I=T.textContent||``,m?I=I.replace(a_,` `):v&&(I=I.replace(/\n/g,C+`
`)),h&&(I=h(I,e)),T.textContent=I,E=C||w?I.split(w||C):I.match(s)||n_,R=E[E.length-1],k=S?R.slice(-1)===` `:!R,R||E.pop(),_=g,(O=S?E[0].charAt(0)===` `:!E[0])&&f_(` `,e,T),E[0]||E.shift(),u_(E,c),a&&l||(T.textContent=``),A=1;A<=E.length;A++)if(L=E[A-1],!m&&v&&L.charAt(0)===`
`&&((u=T.previousSibling)==null||u.remove(),f_(document.createElement(`br`),e,T),L=L.slice(1)),!m&&L===``)f_(C,e,T);else if(L===` `)e.insertBefore(document.createTextNode(` `),T);else{if(S&&L.charAt(0)===` `&&f_(` `,e,T),b&&A===1&&!O&&x.indexOf(b.parentNode)>-1?(D=x[x.length-1]).appendChild(document.createTextNode(r?``:L)):(D=n(r?``:L),f_(D,e,T),b&&A===1&&!O&&D.insertBefore(b,D.firstChild)),r){if(M=Eg?u_([...Eg.segment(L)].map(e=>e.segment),c):L.match(s)||n_,c){let e=L.match(c);e&&e.some(e=>M.indexOf(e)<0)&&(M=L.match(s)||n_)}for(z=0;z<M.length;z++)D.appendChild(M[z]===` `?document.createTextNode(` `):r(M[z]))}if(a&&l){if(I=T.textContent=I.substring(L.length+1,I.length),(j=D.getBoundingClientRect()).top>_.top&&(y?j.left>=_.left:j.left<=_.left)){for(N=e.cloneNode(),P=e.childNodes[0];P&&P!==D;)F=P,P=P.nextSibling,N.appendChild(F);e.parentNode.insertBefore(N,e),i&&d_(N)}_=j}(A<E.length||k)&&f_(A>=E.length?` `:S&&L.slice(-1)===` `?` `+C:C,e,T)}e.removeChild(T),b=0}else T.nodeType===1&&(o&&o.indexOf(T)>-1?(x.indexOf(T.previousSibling)>-1&&x[x.length-1].appendChild(T),b=T):(h_(T,t,n,r,i,a,o,s,c,!0),b=0),i&&d_(T))},g_=class e{constructor(e,t){this.isSplit=!1,Tg||__.register(window.gsap),this.elements=t_(e),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=t,this.elements.forEach(e=>{var n;t.overwrite!==!1&&((n=e[wg])==null||n._data.orig.filter(({element:t})=>t===e).forEach(l_)),e[wg]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let n=[],r=()=>{let e=n.length,t;for(;e--;){t=n[e];let r=t.element.offsetWidth;if(r!==t.width){t.width=r,this._split();return}}};this._data={orig:n,obs:typeof ResizeObserver<`u`&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(r,200)})},r_(this),this.split(t)}split(e){return(this._ctx||i_).add(()=>{this.isSplit&&this.revert(),this.vars=e=e||this.vars||{};let{type:t=`chars,words,lines`,aria:n=`auto`,deepSlice:r=!0,smartWrap:i,onSplit:a,autoSplit:o=!1,specialChars:s,mask:c}=this.vars,l=t.indexOf(`lines`)>-1,u=t.indexOf(`chars`)>-1,d=t.indexOf(`words`)>-1,f=u&&!d&&!l,p=s&&(`push`in s?RegExp(`(?:`+s.join(`|`)+`)`,`gu`):s),m=p?RegExp(p.source+`|`+o_.source,`gu`):o_,h=!!e.ignore&&t_(e.ignore),{orig:g,animTime:_,obs:v}=this._data,y;(u||d||l)&&(this.elements.forEach((t,a)=>{g[a]={element:t,html:t.innerHTML,ariaL:t.getAttribute(`aria-label`),ariaH:t.getAttribute(`aria-hidden`)},n===`auto`?t.setAttribute(`aria-label`,(t.textContent||``).trim()):n===`hidden`&&t.setAttribute(`aria-hidden`,`true`);let o=[],s=[],c=[],_=u?p_(`char`,e,o):null,v=p_(`word`,e,s),y,b,x,S;if(h_(t,e,v,_,f,r&&(l||f),h,m,p,!1),l){let n=e_(t.childNodes),r=m_(t,n,e,c),i,a=[],o=0,s=window.getComputedStyle(t).direction===`rtl`,l=n.map(e=>e.nodeType===1?e.getBoundingClientRect():s_),u=s_,d;for(y=0;y<n.length;y++)i=n[y],i.nodeType===1&&(i.nodeName===`BR`?(y&&n[y-1].nodeName===`BR`||(a.push(i),r(o,y+1)),o=y+1,u=c_(l,y)):(d=l[y],y&&d.top>u.top&&(s?d.left+d.width>u.left+1:d.left<u.left+u.width-1)&&(r(o,y),o=y),u=d));o<y&&r(o,y),a.forEach(e=>e.parentNode?.removeChild(e))}if(!d){for(y=0;y<s.length;y++)if(b=s[y],u||!b.nextSibling||b.nextSibling.nodeType!==3){if(i&&!l){for(x=document.createElement(`span`),x.style.whiteSpace=`nowrap`;b.firstChild;)x.appendChild(b.firstChild);b.replaceWith(x)}else b.replaceWith(...b.childNodes)}else(S=b.nextSibling)&&S.nodeType===3&&(S.textContent=(b.textContent||``)+(S.textContent||``),b.remove());s.length=0,t.normalize()}this.lines.push(...c),this.words.push(...s),this.chars.push(...o)}),c&&this[c]&&this.masks.push(...this[c].map(e=>{let t=e.cloneNode();return e.replaceWith(t),t.appendChild(e),e.className&&(t.className=e.className.trim().split(` `).map(e=>e+`-mask`).join(` `)),t.style.overflow=`clip`,t.style.verticalAlign=`top`,t}))),this.isSplit=!0,Cg&&l&&o&&Cg.addEventListener(`loadingdone`,this._split),(y=a&&a(this))&&y.totalTime&&(this._data.anim=_?y.totalTime(_):y),l&&o&&this.elements.forEach((e,t)=>{g[t].width=e.offsetWidth,v&&v.observe(e)})}),this}kill(){let{obs:e,t}=this._data;e&&e.disconnect(),clearTimeout(t),Cg?.removeEventListener(`loadingdone`,this._split)}revert(){var e,t;if(this.isSplit){let{orig:n,anim:r}=this._data;this.kill(),n.forEach(l_),this.chars.length=this.words.length=this.lines.length=n.length=this.masks.length=0,this.isSplit=!1,r&&(this._data.animTime=r.totalTime(),r.revert()),(t=(e=this.vars).onRevert)==null||t.call(e,this)}return this}static create(t,n){return new e(t,n)}static register(e){(Sg=Sg||e||window.gsap)&&(e_=Sg.utils.toArray,r_=Sg.core.context||r_),!Tg&&window.innerWidth>0&&(Cg=document.fonts,Tg=!0)}};g_.version=`3.15.1`;var __=g_,v_=/(?:^\s+|\s+$)/g,y_=/([\uD800-\uDBFF][\uDC00-\uDFFF](?:[\u200D\uFE0F][\uD800-\uDBFF][\uDC00-\uDFFF]){2,}|\uD83D\uDC69(?:\u200D(?:(?:\uD83D\uDC69\u200D)?\uD83D\uDC67|(?:\uD83D\uDC69\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D(?:\uD83D\uDC69\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2642\u2640]\uFE0F|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDD27\uDCBC\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC6F\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3C-\uDD3E\uDDD6-\uDDDF])\u200D[\u2640\u2642]\uFE0F|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF6\uD83C\uDDE6|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|(?:\u26F9|\uD83C[\uDFCC\uDFCB]|\uD83D\uDD75)(?:\uFE0F\u200D[\u2640\u2642]|(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642])\uFE0F|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\uD83D\uDC69\u200D[\u2695\u2696\u2708]|\uD83D\uDC68(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708]))\uFE0F|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83D\uDC69\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69]))|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67)\uDB40\uDC7F|\uD83D\uDC68(?:\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66\u200D\uD83D\uDC66|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92])|(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]))|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDD1-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|\uD83D\uDC68(?:\u200D(?:(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC67|(?:(?:\uD83D[\uDC68\uDC69])\u200D)?\uD83D\uDC66)|\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC69\uDC6E\uDC70-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD26\uDD30-\uDD39\uDD3D\uDD3E\uDDD1-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])?|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDEEB\uDEEC\uDEF4-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267B\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEF8]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD4C\uDD50-\uDD6B\uDD80-\uDD97\uDDC0\uDDD0-\uDDE6])\uFE0F)/;function b_(e){var t=e.nodeType,n=``;if(t===1||t===9||t===11){if(typeof e.textContent==`string`)return e.textContent;for(e=e.firstChild;e;e=e.nextSibling)n+=b_(e)}else if(t===3||t===4)return e.nodeValue;return n}function x_(e,t,n,r,i){if(e+=``,n&&(e=e.trim?e.trim():e.replace(v_,``)),t&&t!==``)return e.replace(/>/g,`&gt;`).replace(/</g,`&lt;`).split(t);for(var a=[],o=e.length,s=0,c,l;s<o;s++)((l=e.charAt(s)).charCodeAt(0)>=55296&&l.charCodeAt(0)<=56319||e.charCodeAt(s+1)>=65024&&e.charCodeAt(s+1)<=65039)&&(c=((e.substr(s,12).split(y_)||[])[1]||``).length||2,l=e.substr(s,c),a.emoji=1,s+=c-1),a.push(i?l:l===`>`?`&gt;`:l===`<`?`&lt;`:r&&l===` `&&(e.charAt(s-1)===` `||e.charAt(s+1)===` `)?`&nbsp;`:l);return a}var S_=function(){function e(e){this.chars=x_(e),this.sets=[],this.length=50;for(var t=0;t<20;t++)this.sets[t]=t1(80,this.chars)}var t=e.prototype;return t.grow=function(e){for(var t=0;t<20;t++)this.sets[t]+=t1(e-this.length,this.chars);this.length=e},e}(),C_,w_,T_=function(){return C_||typeof window<`u`&&(C_=window.gsap)&&C_.registerPlugin&&C_},E_=1,e1=/\s+/g,t1=function(e,t){for(var n=t.length,r=``;--e>-1;)r+=t[~~(Math.random()*n)];return r},n1=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,r1=n1.toLowerCase(),i1={upperCase:new S_(n1),lowerCase:new S_(r1),upperAndLowerCase:new S_(n1+r1)},a1=function(){w_=C_=T_()},o1={version:`3.15.1`,name:`scrambleText`,register:function(e,t,n){C_=e,a1()},init:function(e,t,n,r,i){if(w_||a1(),this.prop=`innerHTML`in e?`innerHTML`:`textContent`in e?`textContent`:0,this.prop){this.target=e,typeof t!=`object`&&(t={text:t});var a=t.text||t.value||``,o=t.trim!==!1,s=this,c,l,u,d;return s.delimiter=c=t.delimiter||``,s.original=x_(b_(e).replace(e1,` `).split(`&nbsp;`).join(``),c,o),(a===`{original}`||a===!0||a==null)&&(a=s.original.join(c)),s.text=x_((a||``).replace(e1,` `),c,o),s.hasClass=!!(t.newClass||t.oldClass),s.newClass=t.newClass,s.oldClass=t.oldClass,d=c===``,s.textHasEmoji=d&&!!s.text.emoji,s.charsHaveEmoji=!!t.chars&&!!x_(t.chars).emoji,s.length=d?s.original.length:s.original.join(c).length,s.lengthDif=(d?s.text.length:s.text.join(c).length)-s.length,s.fillChar=t.fillChar||t.chars&&~t.chars.indexOf(` `)?`&nbsp;`:``,s.charSet=u=i1[t.chars||`upperCase`]||new S_(t.chars),s.speed=.05/(t.speed||1),s.prevScrambleTime=0,s.setIndex=Math.random()*20|0,(l=s.length+Math.max(s.lengthDif,0))>u.length&&u.grow(l),s.chars=u.sets[s.setIndex],s.revealDelay=t.revealDelay||0,s.tweenLength=t.tweenLength!==!1,s.tween=n,s.rightToLeft=!!t.rightToLeft,s._props.push(`scrambleText`,`text`),E_}},render:function(e,t){var n=t.target,r=t.prop,i=t.text,a=t.delimiter,o=t.tween,s=t.prevScrambleTime,c=t.revealDelay,l=t.setIndex,u=t.chars,d=t.charSet,f=t.length,p=t.textHasEmoji,m=t.charsHaveEmoji,h=t.lengthDif,g=t.tweenLength,_=t.oldClass,v=t.newClass,y=t.rightToLeft,b=t.fillChar,x=t.speed,S=t.original,C=t.hasClass,w=i.length,T=o._time,E=T-s,D,O,k,A,j,M,N,P,F,I,L;c&&(o._from&&(T=o._dur-T),e=T===0?0:T<c?1e-6:T===o._dur?1:o._ease((T-c)/(o._dur-c))),e<0?e=0:e>1&&(e=1),y&&(e=1-e),D=~~(e*w+.5),e?((E>x||E<-x)&&(t.setIndex=l=(l+(Math.random()*19|0))%20,t.chars=d.sets[l],t.prevScrambleTime+=E),A=u):A=S.join(a),L=o._from?e:1-e,I=f+(g?o._from?L*L*L:1-L*L*L:1)*h,y?e===1&&(o._from||o.data===`isFromStart`)?(k=``,A=S.join(a)):(N=i.slice(D).join(a),k=m?x_(A).slice(0,I-(p?x_(N):N).length+.5|0).join(``):A.substr(0,I-(p?x_(N):N).length+.5|0),A=N):(k=i.slice(0,D).join(a),O=(p?x_(k):k).length,A=m?x_(A).slice(O,I+.5|0).join(``):A.substr(O,I-O+.5|0)),C?(P=y?_:v,F=y?v:_,j=P&&D!==0,M=F&&D!==w,N=(j?`<span class='`+P+`'>`:``)+k+(j?`</span>`:``)+(M?`<span class='`+F+`'>`:``)+a+A+(M?`</span>`:``)):N=k+a+A,n[r]=b===`&nbsp;`&&~N.indexOf(`  `)?N.split(`  `).join(`&nbsp;&nbsp;`):N}};o1.emojiSafeSplit=x_,o1.getText=b_,T_()&&C_.registerPlugin(o1);var s1={A:`.###.#...##...#######...##...##...#`,B:`####.#...##...#####.#...##...#####.`,C:`.###.#...##....#....#....#...#.###.`,D:`####.#...##...##...##...##...#####.`,E:`######....#....####.#....#....#####`,F:`######....#....####.#....#....#....`,G:`.###.#...##....#.####...##...#.####`,H:`#...##...##...#######...##...##...#`,I:`.###...#....#....#....#....#...###.`,J:`..###...#....#....#....#.#..#..##..`,K:`#...##..#.#.#..##...#.#..#..#.#...#`,L:`#....#....#....#....#....#....#####`,M:`#...###.###.#.##.#.##...##...##...#`,N:`#...##...###..##.#.##..###...##...#`,O:`.###.#...##...##...##...##...#.###.`,P:`####.#...##...#####.#....#....#....`,Q:`.###.#...##...##...##.#.##..#..##.#`,R:`####.#...##...#####.#.#..#..#.#...#`,S:`.#####....#.....###.....#....#####.`,T:`#####..#....#....#....#....#....#..`,U:`#...##...##...##...##...##...#.###.`,V:`#...##...##...##...##...#.#.#...#..`,W:`#...##...##...##.#.##.#.##.#.#.#.#.`,X:`#...##...#.#.#...#...#.#.#...##...#`,Y:`#...##...#.#.#...#....#....#....#..`,Z:`#####....#...#...#...#...#....#####`,0:`.###.#...##..###.#.###..##...#.###.`,1:`..#...##....#....#....#....#...###.`,2:`.###.#...#....#...#...#...#...#####`,3:`####.....#....#.###.....#....#####.`,4:`...#...##..#.#.#..#.#####...#....#.`,5:`######....####.....#....##...#.###.`,6:`.###.#....#....####.#...##...#.###.`,7:`#####....#...#...#...#....#....#...`,8:`.###.#...##...#.###.#...##...#.###.`,9:`.###.#...##...#.####....#....#.###.`,$:`..#...#####.#...###...#.#####...#..`,",":`...........................#...#...`,".":`..............................#....`,"%":`##..###.#....#...#...#....#.###..##`,"-":`...............#####...............`,"/":`....#...#....#...#...#....#...#....`},c1={square:[.86,.86,0],bar:[.42,1,0],led:[.8,.8,.4],solid:[1,1,0],dot:[.58,.58,.29]},l1=`http://www.w3.org/2000/svg`;function u1(e,t,n=0){let r=s1[e.toUpperCase()]??``,[i,a,o]=c1[t]??c1.square,s=``;for(let e=0;e<35;e++){let t=r[e]===`#`;n&&Math.random()<n&&(t=!t),t&&(s+=`<rect x="${e%5+(1-i)/2}" y="${Math.floor(e/5)+(1-a)/2}" width="${i}" height="${a}" rx="${o}"/>`)}return s}function d1(e,t,n=0){e.innerHTML=u1(t,e.closest(`[data-pixel]`)?.dataset.pixel||`square`,n)}function f1(e,t=e.dataset.text??e.textContent.trim()){e.dataset.text=t;let n=e.dataset.pixel||`square`;e.innerHTML=`<span class="sr">${t}</span>`;let r=document.createElement(`span`);r.className=`px`,r.setAttribute(`aria-hidden`,`true`);let i=[];for(let e of t){if(e===` `){r.append(Object.assign(document.createElement(`span`),{className:`sp`}));continue}let t=document.createElementNS(l1,`svg`);t.setAttribute(`viewBox`,`0 0 6 7`),t.classList.add(`g`),t.dataset.ch=e,t.innerHTML=u1(e,n),r.append(t),i.push(t)}return e.append(r),i}function p1(e){let t=!1;e.addEventListener(`pointerenter`,()=>{if(t)return;t=!0;let n=[...e.querySelectorAll(`.g`)],r=0,i=setInterval(()=>{n.forEach(e=>d1(e,e.dataset.ch,r<5?.12:0)),++r>5&&(clearInterval(i),t=!1)},50)})}al.registerPlugin(yh,__,o1);var m1=(e,t=document)=>[...t.querySelectorAll(e)],h1=`import { ScrollTrigger } from 'gsap/ScrollTrigger'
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
    const it = { cv, c: cv.getContext('2d')!, draw: ART[cv.dataset.art!](), th: THEMES[cv.closest<HTMLElement>('[data-theme]')!.dataset.theme!], w: 0, h: 0, dpr: 1, p: 0, on: false, m: null as null | { x: number; y: number } }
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
    for (const it of items) {
      if (!it.on || !it.w) continue
      Object.assign(pal, it.th) // each drawing uses its own chapter's colours
      it.c.setTransform(it.dpr, 0, 0, it.dpr, 0, 0)
      it.c.clearRect(0, 0, it.w, it.h)
      it.draw(it.c, it.w, it.h, reduced ? 6 : time, it.p, it.m)
    }
  })
}
`,g1=(e,t,n)=>{let r=e.split(`
`),i=r.findIndex(e=>e.startsWith(`function ${t}(`)||e.startsWith(`export function ${t}(`));return r.slice(i,i+n).join(`
`)},_1={hero:{path:`portfolio/src/motion.ts`,code:`// The wave under my name is these bits.
${g1(`import gsap from 'gsap'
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
  // the dive follows the scroll position rather than jumping to it: touch scrolling isn't smoothed by Lenis, so one
  // flick on a phone would skip the lid's slow fade to glass and land straight inside the chip
  let target = 0, last = 0
  gsap.ticker.add((t) => {
    const dt = Math.min(0.1, t - last); last = t
    // eased, and capped at 0.7 of the dive a second, so even a flick takes over a second to pass through the lid
    const step = (target - bgState.dive) * (1 - Math.exp(-dt * 6)), cap = 0.7 * dt
    bgState.dive += Math.max(-cap, Math.min(cap, step))
    if (Math.abs(target - bgState.dive) < 1e-4) bgState.dive = target
  })
  gsap.timeline({
    scrollTrigger: { trigger: '.hero', start: 'bottom bottom', end: '+=180%', pin: true, scrub: true, onUpdate: (s) => { target = Math.min(1, s.progress / 0.85) } },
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
${g1(h1,`hoistway`,18)}`},infra:{path:`homelab-control-plane/healthcheck.sh`,code:`problems=()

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
${g1(h1,`tripwire`,18)}`},mind:{path:`portfolio/src/art.ts`,code:`// Tyto and Disc are private (demo on request).
// This is the drawing beside them, from this site.
${g1(h1,`tyto`,18)}`},surface:{path:`stemlight/src/input/handmath.ts`,code:`/** 0 straight .. 1 fully curled, from the angles between the finger's four bones; null if a joint is missing. */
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
}`},contact:{path:`contact.md`,code:`# Say hello

I'm looking for internships, and for people
who like building things properly.

- [LinkedIn](https://www.linkedin.com/in/banit-sriram-ambati-0447893b3)
- [GitHub](https://github.com/banitsriram)`}},v1=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`),y1=[`####.#...##...#####.#...##...#####.`,`.#####....#.....###.....#....#####.`,`.###.#...##...#######...##...##...#`],b1=`0123456789abcdef{}<>/*=+;`,x1=()=>b1[Math.random()*25|0],S1=e=>`500 ${e}px "Martian Mono Variable", ui-monospace, monospace`,C1=1e3,w1=1001,T1=1002,E1=1003,e0=1004,t0=1005,n0=1006,r0=1007,i0=1008,a0=1009,o0=1010,s0=1011,c0=1012,l0=1013,u0=1014,d0=1015,f0=1016,p0=1017,m0=1018,h0=1020,g0=35902,_0=35899,v0=1021,y0=1022,b0=1023,x0=1026,S0=1027,C0=1028,w0=1029,T0=1030,E0=1031,ev=1033,tv=33776,nv=33777,rv=33778,iv=33779,av=35840,ov=35841,sv=35842,cv=35843,lv=36196,uv=37492,dv=37496,fv=37808,pv=37809,mv=37810,hv=37811,gv=37812,_v=37813,vv=37814,yv=37815,bv=37816,xv=37817,Sv=37818,Cv=37819,wv=37820,Tv=37821,Ev=36492,ey=36494,ty=36495,ny=36283,ry=36284,iy=36285,ay=36286,oy=2300,sy=2301,cy=2302,ly=2400,uy=2401,dy=2402,fy=3200,py=3201,my=`srgb`,hy=`srgb-linear`,gy=`linear`,_y=`srgb`,vy=7680,yy=35044,by=2e3;function xy(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Sy(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Cy={};function wy(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ty(...e){let t=`THREE.`+e.shift();console.warn(t,...e)}function Ey(...e){let t=`THREE.`+e.shift();console.error(t,...e)}function e2(...e){let t=e.join(` `);t in Cy||(Cy[t]=!0,Ty(...e))}var t2=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},n2=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),r2=1234567,i2=Math.PI/180,a2=180/Math.PI;function o2(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(n2[e&255]+n2[e>>8&255]+n2[e>>16&255]+n2[e>>24&255]+`-`+n2[t&255]+n2[t>>8&255]+`-`+n2[t>>16&15|64]+n2[t>>24&255]+`-`+n2[n&63|128]+n2[n>>8&255]+`-`+n2[n>>16&255]+n2[n>>24&255]+n2[r&255]+n2[r>>8&255]+n2[r>>16&255]+n2[r>>24&255]).toLowerCase()}function s2(e,t,n){return Math.max(t,Math.min(n,e))}function c2(e,t){return(e%t+t)%t}function l2(e,t,n){return(1-n)*e+n*t}function u2(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function d2(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var f2={DEG2RAD:i2,RAD2DEG:a2,generateUUID:o2,clamp:s2,euclideanModulo:c2,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:l2,damp:function(e,t,n,r){return l2(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(c2(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(r2=e);let t=r2+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*i2},radToDeg:function(e){return e*a2},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:Ty(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:d2,denormalize:u2},Z=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=s2(this.x,e.x,t.x),this.y=s2(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=s2(this.x,e,t),this.y=s2(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(s2(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(s2(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},p2=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o<=0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o>=1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Ty(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(s2(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(h2.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(h2.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=s2(this.x,e.x,t.x),this.y=s2(this.y,e.y,t.y),this.z=s2(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=s2(this.x,e,t),this.y=s2(this.y,e,t),this.z=s2(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(s2(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return m2.copy(this).projectOnVector(e),this.sub(m2)}reflect(e){return this.sub(m2.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(s2(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},m2=new Q,h2=new p2,g2=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_2.makeScale(e,t)),this}rotate(e){return this.premultiply(_2.makeRotation(-e)),this}translate(e,t){return this.premultiply(_2.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_2=new g2,v2=new g2().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),y2=new g2().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),b2=function(){let e={enabled:!0,workingColorSpace:hy,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=x2(e.r),e.g=x2(e.g),e.b=x2(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=S2(e.r),e.g=S2(e.g),e.b=S2(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gy:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return e2(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return e2(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[hy]:{primaries:t,whitePoint:r,transfer:gy,toXYZ:v2,fromXYZ:y2,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:my},outputColorSpaceConfig:{drawingBufferColorSpace:my}},[my]:{primaries:t,whitePoint:r,transfer:_y,toXYZ:v2,fromXYZ:y2,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:my}}}),e}();function x2(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function S2(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var C2,w2=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{C2===void 0&&(C2=Sy(`canvas`)),C2.width=e.width,C2.height=e.height;let t=C2.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=C2}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Sy(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=x2(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(x2(t[e]/255)*255):t[e]=x2(t[e]);return{data:t,width:e.width,height:e.height}}return Ty(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},T2=0,E2=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=o2(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(e4(r[t].image)):e.push(e4(r[t]))}else e=e4(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function e4(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?w2.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ty(`Texture: Unable to serialize Texture.`),{})}var t4=0,n4=new Q,r4=class e extends t2{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=w1,i=w1,a=n0,o=i0,s=b0,c=a0,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t4++}),this.uuid=o2(),this.name=``,this.source=new E2(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new g2,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(n4).x}get height(){return this.source.getSize(n4).y}get depth(){return this.source.getSize(n4).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ty(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ty(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case C1:e.x-=Math.floor(e.x);break;case w1:e.x=e.x<0?0:1;break;case T1:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case C1:e.y-=Math.floor(e.y);break;case w1:e.y=e.y<0?0:1;break;case T1:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};r4.DEFAULT_IMAGE=null,r4.DEFAULT_MAPPING=300,r4.DEFAULT_ANISOTROPY=1;var i4=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=s2(this.x,e.x,t.x),this.y=s2(this.y,e.y,t.y),this.z=s2(this.z,e.z,t.z),this.w=s2(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=s2(this.x,e,t),this.y=s2(this.y,e,t),this.z=s2(this.z,e,t),this.w=s2(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(s2(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},a4=class extends t2{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:n0,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new i4(0,0,e,t),this.scissorTest=!1,this.viewport=new i4(0,0,e,t);let r=new r4({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:n0,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new E2(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},o4=class extends a4{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},s4=class extends r4{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=E1,this.minFilter=E1,this.wrapR=w1,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},c4=class extends r4{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=E1,this.minFilter=E1,this.wrapR=w1,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},l4=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(d4.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(d4.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=d4.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,d4):d4.fromBufferAttribute(r,t),d4.applyMatrix4(e.matrixWorld),this.expandByPoint(d4);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),f4.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),f4.copy(e.boundingBox)),f4.applyMatrix4(e.matrixWorld),this.union(f4)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,d4),d4.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(y4),b4.subVectors(this.max,y4),p4.subVectors(e.a,y4),m4.subVectors(e.b,y4),h4.subVectors(e.c,y4),g4.subVectors(m4,p4),_4.subVectors(h4,m4),v4.subVectors(p4,h4);let t=[0,-g4.z,g4.y,0,-_4.z,_4.y,0,-v4.z,v4.y,g4.z,0,-g4.x,_4.z,0,-_4.x,v4.z,0,-v4.x,-g4.y,g4.x,0,-_4.y,_4.x,0,-v4.y,v4.x,0];return!C4(t,p4,m4,h4,b4)||(t=[1,0,0,0,1,0,0,0,1],!C4(t,p4,m4,h4,b4))?!1:(x4.crossVectors(g4,_4),t=[x4.x,x4.y,x4.z],C4(t,p4,m4,h4,b4))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,d4).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(d4).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(u4[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),u4[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),u4[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),u4[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),u4[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),u4[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),u4[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),u4[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(u4)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},u4=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],d4=new Q,f4=new l4,p4=new Q,m4=new Q,h4=new Q,g4=new Q,_4=new Q,v4=new Q,y4=new Q,b4=new Q,x4=new Q,S4=new Q;function C4(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){S4.fromArray(e,a);let o=i.x*Math.abs(S4.x)+i.y*Math.abs(S4.y)+i.z*Math.abs(S4.z),s=t.dot(S4),c=n.dot(S4),l=r.dot(S4);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var w4=new l4,T4=new Q,E4=new Q,e3=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?w4.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;T4.subVectors(e,this.center);let t=T4.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(T4,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(E4.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(T4.copy(e.center).add(E4)),this.expandByPoint(T4.copy(e.center).sub(E4)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},t3=new Q,n3=new Q,r3=new Q,i3=new Q,a3=new Q,o3=new Q,s3=new Q,c3=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,t3)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=t3.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(t3.copy(this.origin).addScaledVector(this.direction,t),t3.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){n3.copy(e).add(t).multiplyScalar(.5),r3.copy(t).sub(e).normalize(),i3.copy(this.origin).sub(n3);let i=e.distanceTo(t)*.5,a=-this.direction.dot(r3),o=i3.dot(this.direction),s=-i3.dot(r3),c=i3.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(n3).addScaledVector(r3,d),f}intersectSphere(e,t){t3.subVectors(e.center,this.origin);let n=t3.dot(this.direction),r=t3.dot(t3)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,t3)!==null}intersectTriangle(e,t,n,r,i){a3.subVectors(t,e),o3.subVectors(n,e),s3.crossVectors(a3,o3);let a=this.direction.dot(s3),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;i3.subVectors(this.origin,e);let s=o*this.direction.dot(o3.crossVectors(i3,o3));if(s<0)return null;let c=o*this.direction.dot(a3.cross(i3));if(c<0||s+c>a)return null;let l=-o*i3.dot(s3);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},l3=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/u3.setFromMatrixColumn(e,0).length(),i=1/u3.setFromMatrixColumn(e,1).length(),a=1/u3.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f3,e,p3)}lookAt(e,t,n){let r=this.elements;return g3.subVectors(e,t),g3.lengthSq()===0&&(g3.z=1),g3.normalize(),m3.crossVectors(n,g3),m3.lengthSq()===0&&(Math.abs(n.z)===1?g3.x+=1e-4:g3.z+=1e-4,g3.normalize(),m3.crossVectors(n,g3)),m3.normalize(),h3.crossVectors(g3,m3),r[0]=m3.x,r[4]=h3.x,r[8]=g3.x,r[1]=m3.y,r[5]=h3.y,r[9]=g3.y,r[2]=m3.z,r[6]=h3.z,r[10]=g3.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=u3.set(r[0],r[1],r[2]).length(),a=u3.set(r[4],r[5],r[6]).length(),o=u3.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],d3.copy(this);let s=1/i,c=1/a,l=1/o;return d3.elements[0]*=s,d3.elements[1]*=s,d3.elements[2]*=s,d3.elements[4]*=c,d3.elements[5]*=c,d3.elements[6]*=c,d3.elements[8]*=l,d3.elements[9]*=l,d3.elements[10]*=l,t.setFromRotationMatrix(d3),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=by,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=by,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},u3=new Q,d3=new l3,f3=new Q(0,0,0),p3=new Q(1,1,1),m3=new Q,h3=new Q,g3=new Q,_3=new l3,v3=new p2,y3=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(s2(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-s2(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(s2(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-s2(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(s2(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-s2(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Ty(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _3.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_3,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return v3.setFromEuler(this),this.setFromQuaternion(v3,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};y3.DEFAULT_ORDER=`XYZ`;var b3=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},x3=0,S3=new Q,C3=new p2,w3=new l3,T3=new Q,E3=new Q,e6=new Q,t6=new p2,n6=new Q(1,0,0),r6=new Q(0,1,0),i6=new Q(0,0,1),a6={type:`added`},o6={type:`removed`},s6={type:`childadded`,child:null},c6={type:`childremoved`,child:null},l6=class e extends t2{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x3++}),this.uuid=o2(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Q,n=new y3,r=new p2,i=new Q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new l3},normalMatrix:{value:new g2}}),this.matrix=new l3,this.matrixWorld=new l3,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new b3,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return C3.setFromAxisAngle(e,t),this.quaternion.multiply(C3),this}rotateOnWorldAxis(e,t){return C3.setFromAxisAngle(e,t),this.quaternion.premultiply(C3),this}rotateX(e){return this.rotateOnAxis(n6,e)}rotateY(e){return this.rotateOnAxis(r6,e)}rotateZ(e){return this.rotateOnAxis(i6,e)}translateOnAxis(e,t){return S3.copy(e).applyQuaternion(this.quaternion),this.position.add(S3.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(n6,e)}translateY(e){return this.translateOnAxis(r6,e)}translateZ(e){return this.translateOnAxis(i6,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(w3.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?T3.copy(e):T3.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),E3.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?w3.lookAt(E3,T3,this.up):w3.lookAt(T3,E3,this.up),this.quaternion.setFromRotationMatrix(w3),r&&(w3.extractRotation(r.matrixWorld),C3.setFromRotationMatrix(w3),this.quaternion.premultiply(C3.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?Ey(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(a6),s6.child=e,this.dispatchEvent(s6),s6.child=null):Ey(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o6),c6.child=e,this.dispatchEvent(c6),c6.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),w3.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),w3.multiply(e.parent.matrixWorld)),e.applyMatrix4(w3),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(a6),s6.child=e,this.dispatchEvent(s6),s6.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E3,e,e6),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(E3,t6,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};l6.DEFAULT_UP=new Q(0,1,0),l6.DEFAULT_MATRIX_AUTO_UPDATE=!0,l6.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var u6=new Q,d6=new Q,f6=new Q,p6=new Q,m6=new Q,h6=new Q,g6=new Q,_6=new Q,v6=new Q,y6=new Q,b6=new i4,x6=new i4,S6=new i4,C6=class e{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),u6.subVectors(e,t),r.cross(u6);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){u6.subVectors(r,t),d6.subVectors(n,t),f6.subVectors(e,t);let a=u6.dot(u6),o=u6.dot(d6),s=u6.dot(f6),c=d6.dot(d6),l=d6.dot(f6),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,p6)!==null&&p6.x>=0&&p6.y>=0&&p6.x+p6.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,p6)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,p6.x),s.addScaledVector(a,p6.y),s.addScaledVector(o,p6.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return b6.setScalar(0),x6.setScalar(0),S6.setScalar(0),b6.fromBufferAttribute(e,t),x6.fromBufferAttribute(e,n),S6.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(b6,i.x),a.addScaledVector(x6,i.y),a.addScaledVector(S6,i.z),a}static isFrontFacing(e,t,n,r){return u6.subVectors(n,t),d6.subVectors(e,t),u6.cross(d6).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return u6.subVectors(this.c,this.b),d6.subVectors(this.a,this.b),u6.cross(d6).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;m6.subVectors(r,n),h6.subVectors(i,n),_6.subVectors(e,n);let s=m6.dot(_6),c=h6.dot(_6);if(s<=0&&c<=0)return t.copy(n);v6.subVectors(e,r);let l=m6.dot(v6),u=h6.dot(v6);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(m6,a);y6.subVectors(e,i);let f=m6.dot(y6),p=h6.dot(y6);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(h6,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return g6.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(g6,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(m6,a).addScaledVector(h6,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},w6={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},T6={h:0,s:0,l:0},E6={h:0,s:0,l:0};function eb(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var tb=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=my){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,b2.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=b2.workingColorSpace){return this.r=e,this.g=t,this.b=n,b2.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=b2.workingColorSpace){if(e=c2(e,1),t=s2(t,0,1),n=s2(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=eb(i,r,e+1/3),this.g=eb(i,r,e),this.b=eb(i,r,e-1/3)}return b2.colorSpaceToWorking(this,r),this}setStyle(e,t=my){function n(t){t!==void 0&&parseFloat(t)<1&&Ty(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Ty(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Ty(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=my){let n=w6[e.toLowerCase()];return n===void 0?Ty(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=x2(e.r),this.g=x2(e.g),this.b=x2(e.b),this}copyLinearToSRGB(e){return this.r=S2(e.r),this.g=S2(e.g),this.b=S2(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=my){return b2.workingToColorSpace(nb.copy(this),e),Math.round(s2(nb.r*255,0,255))*65536+Math.round(s2(nb.g*255,0,255))*256+Math.round(s2(nb.b*255,0,255))}getHexString(e=my){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=b2.workingColorSpace){b2.workingToColorSpace(nb.copy(this),t);let n=nb.r,r=nb.g,i=nb.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=b2.workingColorSpace){return b2.workingToColorSpace(nb.copy(this),t),e.r=nb.r,e.g=nb.g,e.b=nb.b,e}getStyle(e=my){b2.workingToColorSpace(nb.copy(this),e);let t=nb.r,n=nb.g,r=nb.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(T6),this.setHSL(T6.h+e,T6.s+t,T6.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(T6),e.getHSL(E6);let n=l2(T6.h,E6.h,t),r=l2(T6.s,E6.s,t),i=l2(T6.l,E6.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nb=new tb;tb.NAMES=w6;var rb=0,ib=class extends t2{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=o2(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tb(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vy,this.stencilZFail=vy,this.stencilZPass=vy,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ty(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ty(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ab=class extends ib{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new tb(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new y3,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ob=new Q,sb=new Z,cb=0,lb=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cb++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yy,this.updateRanges=[],this.gpuType=d0,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sb.fromBufferAttribute(this,t),sb.applyMatrix3(e),this.setXY(t,sb.x,sb.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ob.fromBufferAttribute(this,t),ob.applyMatrix3(e),this.setXYZ(t,ob.x,ob.y,ob.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ob.fromBufferAttribute(this,t),ob.applyMatrix4(e),this.setXYZ(t,ob.x,ob.y,ob.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ob.fromBufferAttribute(this,t),ob.applyNormalMatrix(e),this.setXYZ(t,ob.x,ob.y,ob.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ob.fromBufferAttribute(this,t),ob.transformDirection(e),this.setXYZ(t,ob.x,ob.y,ob.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=u2(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=d2(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=u2(t,this.array)),t}setX(e,t){return this.normalized&&(t=d2(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=u2(t,this.array)),t}setY(e,t){return this.normalized&&(t=d2(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=u2(t,this.array)),t}setZ(e,t){return this.normalized&&(t=d2(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=u2(t,this.array)),t}setW(e,t){return this.normalized&&(t=d2(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=d2(t,this.array),n=d2(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=d2(t,this.array),n=d2(n,this.array),r=d2(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=d2(t,this.array),n=d2(n,this.array),r=d2(r,this.array),i=d2(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},ub=class extends lb{constructor(e,t,n){super(new Uint16Array(e),t,n)}},db=class extends lb{constructor(e,t,n){super(new Uint32Array(e),t,n)}},fb=class extends lb{constructor(e,t,n){super(new Float32Array(e),t,n)}},pb=0,mb=new l3,hb=new l6,gb=new Q,_b=new l4,vb=new l4,yb=new Q,bb=class e extends t2{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=o2(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(xy(e)?db:ub)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new g2().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mb.makeRotationFromQuaternion(e),this.applyMatrix4(mb),this}rotateX(e){return mb.makeRotationX(e),this.applyMatrix4(mb),this}rotateY(e){return mb.makeRotationY(e),this.applyMatrix4(mb),this}rotateZ(e){return mb.makeRotationZ(e),this.applyMatrix4(mb),this}translate(e,t,n){return mb.makeTranslation(e,t,n),this.applyMatrix4(mb),this}scale(e,t,n){return mb.makeScale(e,t,n),this.applyMatrix4(mb),this}lookAt(e){return hb.lookAt(e),hb.updateMatrix(),this.applyMatrix4(hb.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gb).negate(),this.translate(gb.x,gb.y,gb.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new fb(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Ty(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new l4);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ey(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_b.setFromBufferAttribute(n),this.morphTargetsRelative?(yb.addVectors(this.boundingBox.min,_b.min),this.boundingBox.expandByPoint(yb),yb.addVectors(this.boundingBox.max,_b.max),this.boundingBox.expandByPoint(yb)):(this.boundingBox.expandByPoint(_b.min),this.boundingBox.expandByPoint(_b.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ey(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new e3);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ey(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Q,1/0);else if(e){let n=this.boundingSphere.center;if(_b.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vb.setFromBufferAttribute(n),this.morphTargetsRelative?(yb.addVectors(_b.min,vb.min),_b.expandByPoint(yb),yb.addVectors(_b.max,vb.max),_b.expandByPoint(yb)):(_b.expandByPoint(vb.min),_b.expandByPoint(vb.max))}_b.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yb.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yb));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yb.fromBufferAttribute(a,t),o&&(gb.fromBufferAttribute(e,t),yb.add(gb)),r=Math.max(r,n.distanceToSquared(yb))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ey(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ey(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new lb(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new Q,s[e]=new Q;let c=new Q,l=new Q,u=new Q,d=new Z,f=new Z,p=new Z,m=new Q,h=new Q;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new Q,y=new Q,b=new Q,x=new Q;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new lb(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Q,i=new Q,a=new Q,o=new Q,s=new Q,c=new Q,l=new Q,u=new Q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yb.fromBufferAttribute(e,t),yb.normalize(),e.setXYZ(t,yb.x,yb.y,yb.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lb(a,r,i)}if(this.index===null)return Ty(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},xb=new l3,Sb=new c3,Cb=new e3,wb=new Q,Tb=new Q,Eb=new Q,e8=new Q,t8=new Q,n8=new Q,r8=new Q,i8=new Q,a8=class extends l6{constructor(e=new bb,t=new ab){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){n8.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(t8.fromBufferAttribute(s,e),a?n8.addScaledVector(t8,r):n8.addScaledVector(t8.sub(t),r))}t.add(n8)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cb.copy(n.boundingSphere),Cb.applyMatrix4(i),Sb.copy(e.ray).recast(e.near),Cb.containsPoint(Sb.origin)===!1&&(Sb.intersectSphere(Cb,wb)===null||Sb.origin.distanceToSquared(wb)>(e.far-e.near)**2)||(xb.copy(i).invert(),Sb.copy(e.ray).applyMatrix4(xb),(n.boundingBox===null||Sb.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Sb)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=o8(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=o8(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=o8(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=o8(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function o8(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Tb),e.getVertexPosition(c,Eb),e.getVertexPosition(l,e8);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;i8.copy(s),i8.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(i8);return c<n.near||c>n.far?null:{distance:c,point:i8.clone(),object:e}}(e,t,n,r,Tb,Eb,e8,r8);if(u){let e=new Q;C6.getBarycoord(r8,Tb,Eb,e8,e),i&&(u.uv=C6.getInterpolatedAttribute(i,s,c,l,e,new Z)),a&&(u.uv1=C6.getInterpolatedAttribute(a,s,c,l,e,new Z)),o&&(u.normal=C6.getInterpolatedAttribute(o,s,c,l,e,new Q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Q,materialIndex:0};C6.getNormal(Tb,Eb,e8,t.normal),u.face=t,u.barycoord=e}return u}var s8=class e extends bb{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new fb(c,3)),this.setAttribute(`normal`,new fb(l,3)),this.setAttribute(`uv`,new fb(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function c8(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ty(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function l8(e){let t={};for(let n=0;n<e.length;n++){let r=c8(e[n]);for(let e in r)t[e]=r[e]}return t}function u8(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:b2.workingColorSpace}var d8={clone:c8,merge:l8},f8=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p8=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,m8=class extends ib{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f8,this.fragmentShader=p8,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=c8(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},h8=class extends l6{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new l3,this.projectionMatrix=new l3,this.projectionMatrixInverse=new l3,this.coordinateSystem=by,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},g8=new Q,_8=new Z,v8=new Z,y8=class extends h8{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=a2*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(i2*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return a2*2*Math.atan(Math.tan(i2*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){g8.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(g8.x,g8.y).multiplyScalar(-e/g8.z),g8.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(g8.x,g8.y).multiplyScalar(-e/g8.z)}getViewSize(e,t){return this.getViewBounds(e,_8,v8),t.subVectors(v8,_8)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(i2*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},b8=-90,x8=1,S8=class extends l6{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new y8(b8,x8,e,t);r.layers=this.layers,this.add(r);let i=new y8(b8,x8,e,t);i.layers=this.layers,this.add(i);let a=new y8(b8,x8,e,t);a.layers=this.layers,this.add(a);let o=new y8(b8,x8,e,t);o.layers=this.layers,this.add(o);let s=new y8(b8,x8,e,t);s.layers=this.layers,this.add(s);let c=new y8(b8,x8,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},C8=class extends r4{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},w8=class extends o4{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new C8(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new s8(5,5,5),i=new m8({name:`CubemapFromEquirect`,uniforms:c8(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new a8(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=n0),new S8(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},T8=class extends l6{constructor(){super(),this.isGroup=!0,this.type=`Group`}},E8={type:`move`},ex=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new T8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new T8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new T8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E8)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new T8;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tx=class extends l6{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new y3,this.environmentIntensity=1,this.environmentRotation=new y3,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},nx=class extends r4{constructor(e=null,t=1,n=1,r,i,a,o,s,c=E1,l=E1,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rx=class extends lb{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ix=new l3,ax=new l3,ox=[],sx=new l4,cx=new l3,lx=new a8,ux=new e3,dx=class extends a8{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rx(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,cx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new l4),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ix),sx.copy(e.boundingBox).applyMatrix4(ix),this.boundingBox.union(sx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new e3),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ix),ux.copy(e.boundingSphere).applyMatrix4(ix),this.boundingSphere.union(ux)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(lx.geometry=this.geometry,lx.material=this.material,lx.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ux.copy(this.boundingSphere),ux.applyMatrix4(n),e.ray.intersectsSphere(ux)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ix),ax.multiplyMatrices(n,ix),lx.matrixWorld=ax,lx.raycast(e,ox);for(let e=0,n=ox.length;e<n;e++){let n=ox[e];n.instanceId=i,n.object=this,t.push(n)}ox.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rx(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nx(new Float32Array(r*this.count),r,this.count,C0,d0));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fx=new Q,px=new Q,mx=new g2,hx=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fx.subVectors(n,t).cross(px.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fx),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mx.getNormalMatrix(e),r=this.coplanarPoint(fx).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gx=new e3,_x=new Z(.5,.5),vx=new Q,yx=class{constructor(e=new hx,t=new hx,n=new hx,r=new hx,i=new hx,a=new hx){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=by,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gx.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gx.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gx)}intersectsSprite(e){return gx.center.set(0,0,0),gx.radius=.7071067811865476+_x.distanceTo(e.center),gx.applyMatrix4(e.matrixWorld),this.intersectsSphere(gx)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vx.x=r.normal.x>0?e.max.x:e.min.x,vx.y=r.normal.y>0?e.max.y:e.min.y,vx.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vx)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bx=class extends ib{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new tb(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xx=new Q,Sx=new Q,Cx=new l3,wx=new c3,Tx=new e3,Ex=new Q,e5=new Q,t5=class extends l6{constructor(e=new bb,t=new bx){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)xx.fromBufferAttribute(t,e-1),Sx.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=xx.distanceTo(Sx);e.setAttribute(`lineDistance`,new fb(n,1))}else Ty(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tx.copy(n.boundingSphere),Tx.applyMatrix4(r),Tx.radius+=i,e.ray.intersectsSphere(Tx)===!1)return;Cx.copy(r).invert(),wx.copy(e.ray).applyMatrix4(Cx);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=n5(this,e,wx,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=n5(this,e,wx,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=n5(this,e,wx,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=n5(this,e,wx,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function n5(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(xx.fromBufferAttribute(s,i),Sx.fromBufferAttribute(s,a),n.distanceSqToSegment(xx,Sx,Ex,e5)>r)return;Ex.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ex);if(!(c<t.near||c>t.far))return{distance:c,point:e5.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var r5=new Q,i5=new Q,a5=class extends t5{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)r5.fromBufferAttribute(t,e),i5.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+r5.distanceTo(i5);e.setAttribute(`lineDistance`,new fb(n,1))}else Ty(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},o5=class extends r4{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},s5=class extends r4{constructor(e,t,n=u0,r,i,a,o=E1,s=E1,c,l=x0,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new E2(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},c5=class extends r4{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},l5=class e extends bb{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new Q,_=new Q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new fb(u,3)),this.setAttribute(`normal`,new fb(d,3)),this.setAttribute(`uv`,new fb(f,2));function _(n){let i=p,a=new Z,m=new Q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},u5=new Q,d5=new Q,f5=new Q,p5=new C6,m5=class extends bb{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(i2*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l={},u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=p5;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),p5.getNormal(f5),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=p5[s[e]],d=p5[s[t]],f=`${r}_${i}`,p=`${i}_${r}`;p in l&&l[p]?(f5.dot(l[p].normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l[p]=null):f in l||(l[f]={index0:o[e],index1:o[t],normal:f5.clone()})}}for(let e in l)if(l[e]){let{index0:t,index1:n}=l[e];u5.fromBufferAttribute(i,t),d5.fromBufferAttribute(i,n),u.push(u5.x,u5.y,u5.z),u.push(d5.x,d5.y,d5.z)}this.setAttribute(`position`,new fb(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},h5=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ty(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new Z:new Q);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Q,r=[],i=[],a=[],o=new Q,s=new l3;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Q)}i[0]=new Q,a[0]=new Q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(s2(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(s2(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},g5=class extends h5{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new Z){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_5=class extends g5{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function v5(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var y5=new Q,b5=new v5,x5=new v5,S5=new v5,C5=class extends h5{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Q){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(y5.subVectors(n[0],n[1]).add(n[0]),s=y5);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(y5.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=y5),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),b5.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),x5.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),S5.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(b5.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),x5.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),S5.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(b5.calc(o),x5.calc(o),S5.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function w5(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function T5(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function E5(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var e7=class extends h5{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(E5(e,n.x,r.x,i.x,a.x),E5(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},t7=class extends h5{constructor(e=new Q,t=new Q,n=new Q,r=new Q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Q){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(E5(e,n.x,r.x,i.x,a.x),E5(e,n.y,r.y,i.y,a.y),E5(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},n7=class extends h5{constructor(e=new Z,t=new Z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new Z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},r7=class extends h5{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Q){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},i7=class extends h5{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=this.v0,r=this.v1,i=this.v2;return t.set(T5(e,n.x,r.x,i.x),T5(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},a7=class extends h5{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=this.v0,r=this.v1,i=this.v2;return t.set(T5(e,n.x,r.x,i.x),T5(e,n.y,r.y,i.y),T5(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},o7=Object.freeze({__proto__:null,ArcCurve:_5,CatmullRomCurve3:C5,CubicBezierCurve:e7,CubicBezierCurve3:t7,EllipseCurve:g5,LineCurve:n7,LineCurve3:r7,QuadraticBezierCurve:i7,QuadraticBezierCurve3:a7,SplineCurve:class extends h5{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new Z){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(w5(a,o.x,s.x,c.x,l.x),w5(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Z().fromArray(n))}return this}}}),s7=class e extends bb{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new fb(p,3)),this.setAttribute(`normal`,new fb(m,3)),this.setAttribute(`uv`,new fb(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},c7=class e extends bb{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Q,d=new Q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new fb(p,3)),this.setAttribute(`normal`,new fb(m,3)),this.setAttribute(`uv`,new fb(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},l7=class e extends bb{constructor(e=new a7(new Q(-1,-1,0),new Q(-1,1,0),new Q(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Q,s=new Q,c=new Z,l=new Q,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new fb(u,3)),this.setAttribute(`normal`,new fb(d,3)),this.setAttribute(`uv`,new fb(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new o7[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},u7=class extends ib{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new tb(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},d7=class extends ib{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new tb(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tb(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new y3,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},f7=class extends d7{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return s2(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tb(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tb(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tb(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},p7=class extends ib{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new tb(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tb(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new y3,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},m7=class extends ib{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=fy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},h7=class extends ib{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function g7(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var _7=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},v7=class extends _7{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ly,endingEnd:ly}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case uy:i=e,o=2*t-n;break;case dy:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case uy:a=e,s=2*n-t;break;case dy:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},y7=class extends _7{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},b7=class extends _7{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},x7=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=g7(t,this.TimeBufferType),this.values=g7(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:g7(e.times,Array),values:g7(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new b7(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new y7(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new v7(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oy:t=this.InterpolantFactoryMethodDiscrete;break;case sy:t=this.InterpolantFactoryMethodLinear;break;case cy:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Ty(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oy;case this.InterpolantFactoryMethodLinear:return sy;case this.InterpolantFactoryMethodSmooth:return cy}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ey(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Ey(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Ey(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Ey(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Ey(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cy,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};x7.prototype.ValueTypeName=``,x7.prototype.TimeBufferType=Float32Array,x7.prototype.ValueBufferType=Float32Array,x7.prototype.DefaultInterpolation=sy;var S7=class extends x7{constructor(e,t,n){super(e,t,n)}};S7.prototype.ValueTypeName=`bool`,S7.prototype.ValueBufferType=Array,S7.prototype.DefaultInterpolation=oy,S7.prototype.InterpolantFactoryMethodLinear=void 0,S7.prototype.InterpolantFactoryMethodSmooth=void 0;var C7=class extends x7{constructor(e,t,n,r){super(e,t,n,r)}};C7.prototype.ValueTypeName=`color`;var w7=class extends x7{constructor(e,t,n,r){super(e,t,n,r)}};w7.prototype.ValueTypeName=`number`;var T7=class extends _7{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)p2.slerpFlat(i,0,a,c-o,a,c,s);return i}},E7=class extends x7{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new T7(this.times,this.values,this.getValueSize(),e)}};E7.prototype.ValueTypeName=`quaternion`,E7.prototype.InterpolantFactoryMethodSmooth=void 0;var e9=class extends x7{constructor(e,t,n){super(e,t,n)}};e9.prototype.ValueTypeName=`string`,e9.prototype.ValueBufferType=Array,e9.prototype.DefaultInterpolation=oy,e9.prototype.InterpolantFactoryMethodLinear=void 0,e9.prototype.InterpolantFactoryMethodSmooth=void 0;var t9=class extends x7{constructor(e,t,n,r){super(e,t,n,r)}};t9.prototype.ValueTypeName=`vector`;var n9=class extends l6{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new tb(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},r9=new l3,i9=new Q,a9=new Q,o9=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.mapType=a0,this.map=null,this.mapPass=null,this.matrix=new l3,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yx,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new i4(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;i9.setFromMatrixPosition(e.matrixWorld),t.position.copy(i9),a9.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(a9),t.updateMatrixWorld(),r9.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(r9,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(r9)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},s9=new l3,c9=new Q,l9=new Q,u9=class extends o9{constructor(){super(new y8(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Z(4,2),this._viewportCount=6,this._viewports=[new i4(2,1,1,1),new i4(0,1,1,1),new i4(3,1,1,1),new i4(1,1,1,1),new i4(3,0,1,1),new i4(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),c9.setFromMatrixPosition(e.matrixWorld),n.position.copy(c9),l9.copy(n.position),l9.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(l9),n.updateMatrixWorld(),r.makeTranslation(-c9.x,-c9.y,-c9.z),s9.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(s9,n.coordinateSystem,n.reversedDepth)}},d9=class extends n9{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new u9}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},f9=class extends h8{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},p9=class extends o9{constructor(){super(new f9(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},m9=class extends n9{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(l6.DEFAULT_UP),this.updateMatrix(),this.target=new l6,this.shadow=new p9}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},h9=class extends y8{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},g9=RegExp(`[\\[\\]\\.:\\/]`,`g`),_9=`[^\\[\\]\\.:\\/]`,v9=`((?:WC+[\\/:])*)`.replace(`WC`,_9),y9=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_9),b9=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_9),x9=RegExp(`^`+v9+`([^\\[\\]:\\/]+)?`+y9+b9+`$`),S9=[`material`,`materials`,`bones`,`map`],C9=class{constructor(e,t,n){let r=n||w9.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},w9=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(g9,``)}static parseTrackName(e){let t=x9.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);S9.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ty(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Ey(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Ey(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Ey(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Ey(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Ey(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Ey(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Ey(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Ey(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Ey(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Ey(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function T9(e,t,n,r){let i=function(e){switch(e){case a0:case o0:return{byteLength:1,components:1};case c0:case s0:case f0:return{byteLength:2,components:1};case p0:case m0:return{byteLength:2,components:4};case u0:case l0:case d0:return{byteLength:4,components:1};case g0:case _0:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}(r);switch(n){case v0:return e*t;case C0:case w0:return e*t/i.components*i.byteLength;case T0:case E0:return e*t*2/i.components*i.byteLength;case y0:return e*t*3/i.components*i.byteLength;case b0:case ev:return e*t*4/i.components*i.byteLength;case tv:case nv:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rv:case iv:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ov:case cv:return Math.max(e,16)*Math.max(t,8)/4;case av:case sv:return Math.max(e,8)*Math.max(t,8)/2;case lv:case uv:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dv:case fv:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pv:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mv:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case hv:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gv:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _v:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vv:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yv:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bv:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xv:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Sv:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Cv:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wv:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Tv:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ev:case ey:case ty:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ny:case ry:return Math.ceil(e/4)*Math.ceil(t/4)*8;case iy:case ay:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}w9.Composite=C9,w9.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},w9.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},w9.prototype.GetterByBindingType=[w9.prototype._getValue_direct,w9.prototype._getValue_array,w9.prototype._getValue_arrayElement,w9.prototype._getValue_toArray],w9.prototype.SetterByBindingTypeAndVersioning=[[w9.prototype._setValue_direct,w9.prototype._setValue_direct_setNeedsUpdate,w9.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[w9.prototype._setValue_array,w9.prototype._setValue_array_setNeedsUpdate,w9.prototype._setValue_array_setMatrixWorldNeedsUpdate],[w9.prototype._setValue_arrayElement,w9.prototype._setValue_arrayElement_setNeedsUpdate,w9.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[w9.prototype._setValue_fromArray,w9.prototype._setValue_fromArray_setNeedsUpdate,w9.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`181`}})),typeof window<`u`&&(window.__THREE__?Ty(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`181`);function E9(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function eS(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var tS={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
}`},$={common:{diffuse:{value:new tb(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new g2},alphaMap:{value:null},alphaMapTransform:{value:new g2},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new g2}},envmap:{envMap:{value:null},envMapRotation:{value:new g2},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new g2}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new g2}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new g2},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new g2},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new g2},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new g2}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new g2}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new g2}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tb(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tb(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new g2},alphaTest:{value:0},uvTransform:{value:new g2}},sprite:{diffuse:{value:new tb(0xffffff)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new g2},alphaMap:{value:null},alphaMapTransform:{value:new g2},alphaTest:{value:0}}},nS={basic:{uniforms:l8([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:tS.meshbasic_vert,fragmentShader:tS.meshbasic_frag},lambert:{uniforms:l8([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new tb(0)}}]),vertexShader:tS.meshlambert_vert,fragmentShader:tS.meshlambert_frag},phong:{uniforms:l8([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new tb(0)},specular:{value:new tb(1118481)},shininess:{value:30}}]),vertexShader:tS.meshphong_vert,fragmentShader:tS.meshphong_frag},standard:{uniforms:l8([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new tb(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tS.meshphysical_vert,fragmentShader:tS.meshphysical_frag},toon:{uniforms:l8([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new tb(0)}}]),vertexShader:tS.meshtoon_vert,fragmentShader:tS.meshtoon_frag},matcap:{uniforms:l8([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:tS.meshmatcap_vert,fragmentShader:tS.meshmatcap_frag},points:{uniforms:l8([$.points,$.fog]),vertexShader:tS.points_vert,fragmentShader:tS.points_frag},dashed:{uniforms:l8([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tS.linedashed_vert,fragmentShader:tS.linedashed_frag},depth:{uniforms:l8([$.common,$.displacementmap]),vertexShader:tS.depth_vert,fragmentShader:tS.depth_frag},normal:{uniforms:l8([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:tS.meshnormal_vert,fragmentShader:tS.meshnormal_frag},sprite:{uniforms:l8([$.sprite,$.fog]),vertexShader:tS.sprite_vert,fragmentShader:tS.sprite_frag},background:{uniforms:{uvTransform:{value:new g2},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tS.background_vert,fragmentShader:tS.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new g2}},vertexShader:tS.backgroundCube_vert,fragmentShader:tS.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tS.cube_vert,fragmentShader:tS.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tS.equirect_vert,fragmentShader:tS.equirect_frag},distanceRGBA:{uniforms:l8([$.common,$.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tS.distanceRGBA_vert,fragmentShader:tS.distanceRGBA_frag},shadow:{uniforms:l8([$.lights,$.fog,{color:{value:new tb(0)},opacity:{value:1}}]),vertexShader:tS.shadow_vert,fragmentShader:tS.shadow_frag}};nS.physical={uniforms:l8([nS.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new g2},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new g2},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new g2},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new g2},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new g2},sheen:{value:0},sheenColor:{value:new tb(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new g2},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new g2},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new g2},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new g2},attenuationDistance:{value:0},attenuationColor:{value:new tb(0)},specularColor:{value:new tb(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new g2},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new g2},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new g2}}]),vertexShader:tS.meshphysical_vert,fragmentShader:tS.meshphysical_frag};var rS={r:0,b:0,g:0},iS=new y3,aS=new l3;function oS(e,t,n,r,i,a,o){let s=new tb(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(rS,u8(e)),r.buffers.color.setClear(rS.r,rS.g,rS.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new a8(new s8(1,1,1),new m8({name:`BackgroundCubeMaterial`,uniforms:c8(nS.backgroundCube.uniforms),vertexShader:nS.backgroundCube.vertexShader,fragmentShader:nS.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),iS.copy(n.backgroundRotation),iS.x*=-1,iS.y*=-1,iS.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(iS.y*=-1,iS.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(aS.makeRotationFromEuler(iS)),u.material.toneMapped=b2.getTransfer(r.colorSpace)!==_y,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new a8(new s7(2,2),new m8({name:`BackgroundMaterial`,uniforms:c8(nS.background.uniforms),vertexShader:nS.background.vertexShader,fragmentShader:nS.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=b2.getTransfer(r.colorSpace)!==_y,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function sS(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=l(e.createVertexArray()),s[a]=c),c}(h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function cS(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function lS(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Ty(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function uS(e){let t=this,n=null,r=0,i=!1,a=!1,o=new hx,s=new g2,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function dS(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new w8(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var fS=4,pS=[.125,.215,.35,.446,.526,.582],mS=20,hS=512,gS=new f9,_S=new tb,vS=null,yS=0,bS=0,xS=!1,SS=new Q,CS=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=SS}=i;vS=this._renderer.getRenderTarget(),yS=this._renderer.getActiveCubeFace(),bS=this._renderer.getActiveMipmapLevel(),xS=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eC(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ES(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(vS,yS,bS),this._renderer.xr.enabled=xS,e.scissorTest=!1,TS(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vS=this._renderer.getRenderTarget(),yS=this._renderer.getActiveCubeFace(),bS=this._renderer.getActiveMipmapLevel(),xS=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:n0,minFilter:n0,generateMipmaps:!1,type:f0,format:b0,colorSpace:hy,depthBuffer:!1},r=wS(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wS(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-fS+1+pS.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-fS?s=pS[o-e+fS-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new bb;h.setAttribute(`position`,new lb(f,3)),h.setAttribute(`uv`,new lb(p,2)),h.setAttribute(`faceIndex`,new lb(m,1)),r.push(new a8(h,null)),i>fS&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(mS),i=new Q(0,1,0);return new m8({name:`SphericalGaussianBlur`,defines:{n:mS,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:tC(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new a8(new bb,e);this._renderer.compile(t,gS)}_sceneToCubeUV(e,t,n,r,i){let a=new y8(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(_S),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new a8(new s8,new ab({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(_S),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;TS(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=eC()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ES());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;TS(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,gS)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget;if(this._ggxMaterial===null){let e=3*Math.max(this._cubeSize,16),t=4*this._cubeSize;this._ggxMaterial=function(e,t,n){return new m8({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:hS,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:tC(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(this._lodMax,e,t)}let a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(.05+c*.95),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-fS?n-d+fS:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,TS(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,gS),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,TS(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,gS)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&Ey(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):mS;m>mS&&Ty(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mS}`);let h=[],g=0;for(let e=0;e<mS;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];TS(t,3*v*(r>_-fS?r-_+fS:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,gS)}};function wS(e,t,n){let r=new o4(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function TS(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function ES(){return new m8({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:tC(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function eC(){return new m8({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tC(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function tC(){return`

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
	`}function nC(e){let t=new WeakMap,n=null;function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,o=a===303||a===304,s=a===301||a===302;if(o||s){let a=t.get(i),c=a===void 0?0:a.texture.pmremVersion;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return n===null&&(n=new CS(e)),a=o?n.fromEquirectangular(i,a):n.fromCubemap(i,a),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),a.texture;if(a!==void 0)return a.texture;{let c=i.image;return o&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(n===null&&(n=new CS(e)),a=o?n.fromEquirectangular(i):n.fromCubemap(i),a.texture.pmremVersion=i.pmremVersion,t.set(i,a),i.addEventListener(`dispose`,r),a.texture):null}}}return i},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function rC(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&e2(`WebGLRenderer: `+e+` extension not supported.`),t}}}function iC(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(xy(n)?db:ub)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function aC(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function oC(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Ey(`WebGLInfo: Unknown draw mode:`,r)}}}}function sC(e,t,n){let r=new WeakMap,i=new i4;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new s4(h,p,m,u);g.type=d0,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new Z(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function cC(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var lC=new r4,uC=new s5(1,1),dC=new s4,fC=new c4,pC=new C8,mC=[],hC=[],gC=new Float32Array(16),_C=new Float32Array(9),vC=new Float32Array(4);function yC(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mC[i];if(a===void 0&&(a=new Float32Array(i),mC[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bC(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xC(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function SC(e,t){let n=hC[t];n===void 0&&(n=new Int32Array(t),hC[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function CC(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bC(n,t))return;e.uniform2fv(this.addr,t),xC(n,t)}}function TC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bC(n,t))return;e.uniform3fv(this.addr,t),xC(n,t)}}function EC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bC(n,t))return;e.uniform4fv(this.addr,t),xC(n,t)}}function ew(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bC(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xC(n,t)}else{if(bC(n,r))return;vC.set(r),e.uniformMatrix2fv(this.addr,!1,vC),xC(n,r)}}function tw(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bC(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xC(n,t)}else{if(bC(n,r))return;_C.set(r),e.uniformMatrix3fv(this.addr,!1,_C),xC(n,r)}}function nw(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bC(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xC(n,t)}else{if(bC(n,r))return;gC.set(r),e.uniformMatrix4fv(this.addr,!1,gC),xC(n,r)}}function rw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function iw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bC(n,t))return;e.uniform2iv(this.addr,t),xC(n,t)}}function aw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bC(n,t))return;e.uniform3iv(this.addr,t),xC(n,t)}}function ow(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bC(n,t))return;e.uniform4iv(this.addr,t),xC(n,t)}}function sw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bC(n,t))return;e.uniform2uiv(this.addr,t),xC(n,t)}}function lw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bC(n,t))return;e.uniform3uiv(this.addr,t),xC(n,t)}}function uw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bC(n,t))return;e.uniform4uiv(this.addr,t),xC(n,t)}}function dw(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(uC.compareFunction=515,a=uC):a=lC,n.setTexture2D(t||a,i)}function fw(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||fC,i)}function pw(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||pC,i)}function mw(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||dC,i)}function hw(e,t){e.uniform1fv(this.addr,t)}function gw(e,t){let n=yC(t,this.size,2);e.uniform2fv(this.addr,n)}function _w(e,t){let n=yC(t,this.size,3);e.uniform3fv(this.addr,n)}function vw(e,t){let n=yC(t,this.size,4);e.uniform4fv(this.addr,n)}function yw(e,t){let n=yC(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bw(e,t){let n=yC(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xw(e,t){let n=yC(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sw(e,t){e.uniform1iv(this.addr,t)}function Cw(e,t){e.uniform2iv(this.addr,t)}function ww(e,t){e.uniform3iv(this.addr,t)}function Tw(e,t){e.uniform4iv(this.addr,t)}function Ew(e,t){e.uniform1uiv(this.addr,t)}function eT(e,t){e.uniform2uiv(this.addr,t)}function tT(e,t){e.uniform3uiv(this.addr,t)}function nT(e,t){e.uniform4uiv(this.addr,t)}function rT(e,t,n){let r=this.cache,i=t.length,a=SC(n,i);bC(r,a)||(e.uniform1iv(this.addr,a),xC(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||lC,a[e])}function iT(e,t,n){let r=this.cache,i=t.length,a=SC(n,i);bC(r,a)||(e.uniform1iv(this.addr,a),xC(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||fC,a[e])}function aT(e,t,n){let r=this.cache,i=t.length,a=SC(n,i);bC(r,a)||(e.uniform1iv(this.addr,a),xC(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||pC,a[e])}function oT(e,t,n){let r=this.cache,i=t.length,a=SC(n,i);bC(r,a)||(e.uniform1iv(this.addr,a),xC(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||dC,a[e])}var sT=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return CC;case 35664:return wC;case 35665:return TC;case 35666:return EC;case 35674:return ew;case 35675:return tw;case 35676:return nw;case 5124:case 35670:return rw;case 35667:case 35671:return iw;case 35668:case 35672:return aw;case 35669:case 35673:return ow;case 5125:return sw;case 36294:return cw;case 36295:return lw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return dw;case 35679:case 36299:case 36307:return fw;case 35680:case 36300:case 36308:case 36293:return pw;case 36289:case 36303:case 36311:case 36292:return mw}}(t.type)}},cT=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return hw;case 35664:return gw;case 35665:return _w;case 35666:return vw;case 35674:return yw;case 35675:return bw;case 35676:return xw;case 5124:case 35670:return Sw;case 35667:case 35671:return Cw;case 35668:case 35672:return ww;case 35669:case 35673:return Tw;case 5125:return Ew;case 36294:return eT;case 36295:return tT;case 36296:return nT;case 35678:case 36198:case 36298:case 36306:case 35682:return rT;case 35679:case 36299:case 36307:return iT;case 35680:case 36300:case 36308:case 36293:return aT;case 36289:case 36303:case 36311:case 36292:return oT}}(t.type)}},lT=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},uT=/(\w+)(\])?(\[|\.)?/g;function dT(e,t){e.seq.push(t),e.map[t.id]=t}function fT(e,t,n){let r=e.name,i=r.length;for(uT.lastIndex=0;;){let a=uT.exec(r),o=uT.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){dT(n,l===void 0?new sT(s,e,t):new cT(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new lT(s),dT(n,e)),n=e}}}var pT=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);fT(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function mT(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var hT=37297,gT=0,_T=new g2;function vT(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var yT=new Q;function bT(e){return e!==``}function xT(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ST(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var CT=/^[ \t]*#include +<([\w\d./]+)>/gm;function wT(e){return e.replace(CT,ET)}var TT=new Map;function ET(e,t){let n=tS[t];if(n===void 0){let e=TT.get(t);if(e!==void 0)n=tS[e],Ty(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return wT(n)}var eE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tE(e){return e.replace(eE,nE)}function nE(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function rE(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function iE(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=function(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}(n),d=function(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}(n),f=function(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}(n),p=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(bT).join(`
`),h=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(bT).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(bT).join(`
`)).length>0&&(v+=`
`)):(_=[rE(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(bT).join(`
`),v=[rE(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:tS.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:Ty(`WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,tS.colorspace_pars_fragment,function(e,t){let n=function(e){b2._getMatrix(_T,b2.workingColorSpace,e);let t=`mat3( ${_T.elements.map(e=>e.toFixed(4))} )`;switch(b2.getTransfer(e)){case gy:return[t,`LinearTransferOETF`];case _y:return[t,`sRGBTransferOETF`];default:return Ty(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(b2.getLuminanceCoefficients(yT),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${yT.x.toFixed(4)}, ${yT.y.toFixed(4)}, ${yT.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(bT).join(`
`)),s=wT(s),s=xT(s,n),s=ST(s,n),c=wT(c),c=xT(c,n),c=ST(c,n),s=tE(s),c=tE(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=mT(a,a.VERTEX_SHADER,b),C=mT(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,i=a.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=vT(a,S,`vertex`),n=vT(a,C,`fragment`);Ey(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Ty(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new pT(a,g),E=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,hT)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gT++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var aE=0,oE=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sE(e),t.set(e,n)),n}},sE=class{constructor(e){this.id=aE++,this.code=e,this.usedTimes=0}};function cE(e,t,n,r,i,a,o){let s=new b3,c=new oE,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&Ty(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=nS[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=_.isInstancedMesh===!0,P=_.isBatchedMesh===!0,F=!!a.map,I=!!a.matcap,L=!!x,R=!!a.aoMap,z=!!a.lightMap,ee=!!a.bumpMap,B=!!a.normalMap,V=!!a.displacementMap,te=!!a.emissiveMap,ne=!!a.metalnessMap,re=!!a.roughnessMap,ie=a.anisotropy>0,H=a.clearcoat>0,ae=a.dispersion>0,oe=a.iridescence>0,U=a.sheen>0,se=a.transmission>0,W=ie&&!!a.anisotropyMap,ce=H&&!!a.clearcoatMap,G=H&&!!a.clearcoatNormalMap,le=H&&!!a.clearcoatRoughnessMap,K=oe&&!!a.iridescenceMap,ue=oe&&!!a.iridescenceThicknessMap,de=U&&!!a.sheenColorMap,fe=U&&!!a.sheenRoughnessMap,q=!!a.specularMap,pe=!!a.specularColorMap,me=!!a.specularIntensityMap,he=se&&!!a.transmissionMap,ge=se&&!!a.thicknessMap,_e=!!a.gradientMap,ve=!!a.alphaMap,ye=a.alphaTest>0,be=!!a.alphaHash,xe=!!a.extensions,Se=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Se=e.toneMapping);let Ce={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:P,batchingColor:P&&_._colorsTexture!==null,instancing:N,instancingColor:N&&_.instanceColor!==null,instancingMorph:N&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:hy,alphaToCoverage:!!a.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapCubeUVHeight:S,aoMap:R,lightMap:z,bumpMap:ee,normalMap:B,displacementMap:f&&V,emissiveMap:te,normalMapObjectSpace:B&&a.normalMapType===1,normalMapTangentSpace:B&&a.normalMapType===0,metalnessMap:ne,roughnessMap:re,anisotropy:ie,anisotropyMap:W,clearcoat:H,clearcoatMap:ce,clearcoatNormalMap:G,clearcoatRoughnessMap:le,dispersion:ae,iridescence:oe,iridescenceMap:K,iridescenceThicknessMap:ue,sheen:U,sheenColorMap:de,sheenRoughnessMap:fe,specularMap:q,specularColorMap:pe,specularIntensityMap:me,transmission:se,transmissionMap:he,thicknessMap:ge,gradientMap:_e,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:ve,alphaTest:ye,alphaHash:be,combine:a.combine,mapUv:F&&h(a.map.channel),aoMapUv:R&&h(a.aoMap.channel),lightMapUv:z&&h(a.lightMap.channel),bumpMapUv:ee&&h(a.bumpMap.channel),normalMapUv:B&&h(a.normalMap.channel),displacementMapUv:V&&h(a.displacementMap.channel),emissiveMapUv:te&&h(a.emissiveMap.channel),metalnessMapUv:ne&&h(a.metalnessMap.channel),roughnessMapUv:re&&h(a.roughnessMap.channel),anisotropyMapUv:W&&h(a.anisotropyMap.channel),clearcoatMapUv:ce&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:G&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:de&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:fe&&h(a.sheenRoughnessMap.channel),specularMapUv:q&&h(a.specularMap.channel),specularColorMapUv:pe&&h(a.specularColorMap.channel),specularIntensityMapUv:me&&h(a.specularIntensityMap.channel),transmissionMapUv:he&&h(a.transmissionMap.channel),thicknessMapUv:ge&&h(a.thicknessMap.channel),alphaMapUv:ve&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(B||ie),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(F||ve),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Se,decodeVideoTexture:F&&a.map.isVideoTexture===!0&&b2.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:te&&a.emissiveMap.isVideoTexture===!0&&b2.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:xe&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(xe&&a.extensions.multiDraw===!0||P)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),n.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),n.push(s.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=nS[t];n=d8.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new iE(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function lE(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function uE(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dE(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fE(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||uE),r.length>1&&r.sort(t||dE),i.length>1&&i.sort(t||dE)}}}function pE(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new fE,e.set(t,[i])):n>=r.length?(i=new fE,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function mE(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new Q,color:new tb};break;case`SpotLight`:n={position:new Q,direction:new Q,color:new tb,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Q,color:new tb,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Q,skyColor:new tb,groundColor:new tb};break;case`RectAreaLight`:n={color:new tb,position:new Q,halfWidth:new Q,halfHeight:new Q}}return e[t.id]=n,n}}}var hE=0;function gE(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _E(e){let t=new mE,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Q);let i=new Q,a=new l3,o=new l3;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(gE);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=hE++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function vE(e){let t=new _E(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function yE(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vE(e),t.set(n,[a])):r>=i.length?(a=new vE(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var bE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xE=`uniform sampler2D shadow_pass;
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
}`;function SE(e,t,n){let r=new yx,i=new Z,a=new Z,o=new i4,s=new m7({depthPacking:py}),c=new h7,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new m8({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:bE,fragmentShader:xE}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new bb;m.setAttribute(`position`,new lb(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new a8(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){Ty(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:E1,magFilter:E1};d.map!==null&&d.map.dispose(),d.map=new o4(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new o4(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var CE={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function wE(e,t){let n=new function(){let t=!1,n=new i4,r=null,i=new i4(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ee(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=CE[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ee(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new tb(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=A>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new i4().fromArray(P),L=new i4().fromArray(F);function R(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let z={};z[e.TEXTURE_2D]=R(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=R(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=R(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=R(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ee(e.DEPTH_TEST),r.setFunc(3),re(!1),ie(1),ee(e.CULL_FACE),ne(0);function ee(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let V={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};V[103]=e.MIN,V[104]=e.MAX;let te={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ne(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(B(e.BLEND),f=!1);else if(f===!1&&(ee(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ey(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ey(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Ey(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Ey(`WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(V[n],V[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(te[r],te[i],te[o],te[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function re(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function ie(t){t===0?B(e.CULL_FACE):(ee(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function H(t,n,r){t?(ee(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ee,disable:B,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:ne,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):ee(e.CULL_FACE);let o=t.side===1;a&&(o=!o),re(o),t.blending===1&&t.transparent===!1?ne(0):ne(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),H(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ee(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:re,setCullFace:ie,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:H,setScissorTest:function(t){t?ee(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+O-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||z[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){e(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){e(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){e(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){e(`WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){e(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){e(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){e(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){e(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){e(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){e(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},M=null,N={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new tb(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function TE(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Z,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):Sy(`canvas`)}function h(e,t,n){let r=1,i=te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Ty(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Ty(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];Ty(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?gy:b2.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Ty(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&w(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t)}function C(t){let n=t.target;n.removeEventListener(`dispose`,C),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function w(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}let T=0;function E(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Ty(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Ty(`WebGLRenderer: Texture marked for update but image is incomplete`);else{N(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let D={[C1]:e.REPEAT,[w1]:e.CLAMP_TO_EDGE,[T1]:e.MIRRORED_REPEAT},O={[E1]:e.NEAREST,[e0]:e.NEAREST_MIPMAP_NEAREST,[t0]:e.NEAREST_MIPMAP_LINEAR,[n0]:e.LINEAR,[r0]:e.LINEAR_MIPMAP_NEAREST,[i0]:e.LINEAR_MIPMAP_LINEAR},k={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function A(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Ty(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,D[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,D[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,D[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,O[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,O[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,k[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function j(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&w(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function M(e,t,n){return Math.floor(Math.floor(e/n)/t)}function N(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=j(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=b2.getPrimaries(b2.workingColorSpace),r=o.colorSpace===``?null:b2.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=V(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);A(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===S0,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=M(n.start,r.width,4),c=M(t.start,r.width,4);n.start<=i+1&&a===c&&M(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,p,m,v)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=T9(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else Ty(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?Ty(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=T9(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=te(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=te(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function P(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),B(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ee(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function F(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=ee(n);B(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=ee(n);r&&B(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):B(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function I(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),E(i.depthTexture,0);let o=a.__webglTexture,c=ee(i);if(i.depthTexture.format===1026)B(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)B(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function L(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?I(i.__webglFramebuffer[0],t):I(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),F(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),F(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let R=[],z=[];function ee(e){return Math.min(i.maxSamples,e.samples)}function B(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function V(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(b2.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Ty(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Ey(`WebGLTextures: Unsupported texture color space:`,n)),t}function te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=T;return e>=i.maxTextures&&Ty(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),T+=1,e},this.resetTextureUnits=function(){T=0},this.setTexture2D=E,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?N(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?N(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=j(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=b2.getPrimaries(b2.workingColorSpace),r=o.colorSpace===``?null:b2.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=V(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v),O;if(A(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?Ty(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&P(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&L(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&B(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),F(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),A(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)P(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),A(c,a),P(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),g(a)&&_(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),A(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else P(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&L(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(B(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(R.length=0,z.length=0,R.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(R.push(l),z.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,z)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,R))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=P,this.useMultisampledRTT=B}function EE(e,t){return{convert:function(n,r=``){let i,a=b2.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var eD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tD=`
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

}`,nD=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new c5(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new m8({vertexShader:eD,fragmentShader:tD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new a8(new s7(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rD=class extends t2{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new nD,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Z,C=null,w=new y8;w.viewport=new i4;let T=new y8;T.viewport=new i4;let E=[w,T],D=new h9,O=null,k=null;function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ex,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ex,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ex,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Ty(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Ty(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?S0:x0,a=_.stencil?h0:u0);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new o4(d.textureWidth,d.textureHeight,{format:b0,type:a0,depthTexture:new s5(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new o4(f.framebufferWidth,f.framebufferHeight,{format:b0,type:a0,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let N=new Q,P=new Q;function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&3,T.layers.mask=D.layers.mask&5;let i=e.parent,a=D.cameras;F(D,i);for(let e=0;e<a.length;e++)F(a[e],i);a.length===2?function(e,t,n){N.setFromMatrixPosition(t.matrixWorld),P.setFromMatrixPosition(n.matrixWorld);let r=N.distanceTo(P),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=a2*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,D,i)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let I=null,L=new E9;L.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new y8,o.layers.enable(n),o.viewport=new i4,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new c5,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},iD=new y3,aD=new l3;function oD(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,iD.copy(o),iD.x*=-1,iD.y*=-1,iD.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(iD.y*=-1,iD.z*=-1),e.envMapRotation.value.setFromMatrix4(aD.makeRotationFromEuler(iD)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,u8(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isMeshBasicMaterial||i.isMeshLambertMaterial?r(e,i):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function sD(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?Ty(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):Ty(`WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return Ey(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(c(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var cD=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),lD=null,uD=class{constructor(e={}){let{canvas:t=function(){let e=Sy(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Set([ev,E0,w0]),m=new Set([a0,u0,c0,h0,p0,m0]),h=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,S=!1;this._outputColorSpace=my;let C=0,w=0,T=null,E=-1,D=null,O=new i4,k=new i4,A=null,j=new tb(0),M=0,N=t.width,P=t.height,F=1,I=null,L=null,R=new i4(0,0,N,P),z=new i4(0,0,N,P),ee=!1,B=new yx,V=!1,te=!1,ne=new l3,re=new Q,ie=new i4,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function oe(){return T===null?F:1}let U=n;function se(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r181`),t.addEventListener(`webglcontextlost`,nt,!1),t.addEventListener(`webglcontextrestored`,rt,!1),t.addEventListener(`webglcontextcreationerror`,it,!1),U===null){let t=`webgl2`;if((U=se(t,e))===null)throw se(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw e(`WebGLRenderer: `+e.message),e}let W,ce,G,le,K,ue,de,fe,q,pe,me,he,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,et;function tt(){W=new rC(U),W.init(),Te=new EE(U,W),ce=new lS(U,W,e,Te),G=new wE(U,W),ce.reversedDepthBuffer&&d&&G.buffers.depth.setReversed(!0),le=new oC(U),K=new lE,ue=new TE(U,W,G,K,ce,Te,le),de=new dS(x),fe=new nC(x),q=new eS(U),Ee=new sS(U,q),pe=new iC(U,q,le,Ee),me=new cC(U,pe,q,le),Se=new sC(U,ce,ue),ye=new uS(K),he=new cE(x,de,fe,W,ce,Ee,ye),ge=new oD(x,K),_e=new pE,ve=new yE(W),xe=new oS(x,de,fe,G,me,f,s),be=new SE(x,me,ce),et=new sD(U,le,ce,G),Ce=new cS(U,W,le),we=new aC(U,W,le),le.programs=he.programs,x.capabilities=ce,x.extensions=W,x.properties=K,x.renderLists=_e,x.shadowMap=be,x.state=G,x.info=le}tt();let J=new rD(x,U);function nt(e){e.preventDefault(),wy(`WebGLRenderer: Context Lost.`),S=!0}function rt(){wy(`WebGLRenderer: Context Restored.`),S=!1;let e=le.autoReset,t=be.enabled,n=be.autoUpdate,r=be.needsUpdate,i=be.type;tt(),le.autoReset=e,be.enabled=t,be.autoUpdate=n,be.needsUpdate=r,be.type=i}function it(e){Ey(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function at(e){let t=e.target;t.removeEventListener(`dispose`,at),function(e){(function(e){let t=K.get(e).programs;t!==void 0&&(t.forEach(function(e){he.releaseProgram(e)}),e.isShaderMaterial&&he.releaseShaderCache(e))})(e),K.remove(e)}(t)}function ot(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,gt(e,t,n),e.side=0,e.needsUpdate=!0,gt(e,t,n),e.side=2):gt(e,t,n)}this.xr=J,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=W.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=W.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(e){e!==void 0&&(F=e,this.setSize(N,P,!1))},this.getSize=function(e){return e.set(N,P)},this.setSize=function(e,n,r=!0){J.isPresenting?Ty(`WebGLRenderer: Can't change size while VR device is presenting.`):(N=e,P=n,t.width=Math.floor(e*F),t.height=Math.floor(n*F),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(N*F,P*F).floor()},this.setDrawingBufferSize=function(e,n,r){N=e,P=n,F=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(O)},this.getViewport=function(e){return e.copy(R)},this.setViewport=function(e,t,n,r){e.isVector4?R.set(e.x,e.y,e.z,e.w):R.set(e,t,n,r),G.viewport(O.copy(R).multiplyScalar(F).round())},this.getScissor=function(e){return e.copy(z)},this.setScissor=function(e,t,n,r){e.isVector4?z.set(e.x,e.y,e.z,e.w):z.set(e,t,n,r),G.scissor(k.copy(z).multiplyScalar(F).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(e){G.setScissorTest(ee=e)},this.setOpaqueSort=function(e){I=e},this.setTransparentSort=function(e){L=e},this.getClearColor=function(e){return e.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(T!==null){let t=T.texture.format;e=p.has(t)}if(e){let e=T.texture.type,t=m.has(e),n=xe.getClearColor(),r=xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,U.clearBufferuiv(U.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,U.clearBufferiv(U.COLOR,0,g))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),xe.dispose(),_e.dispose(),ve.dispose(),K.dispose(),de.dispose(),fe.dispose(),me.dispose(),Ee.dispose(),et.dispose(),he.dispose(),J.dispose(),J.removeEventListener(`sessionstart`,ct),J.removeEventListener(`sessionend`,lt),ut.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=H);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=H),ue.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:hy,c=(r.isMeshStandardMaterial?fe:de).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(m=x.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=K.get(r),y=v.state.lights;if(V===!0&&(te===!0||e!==D)){let t=e===D&&r.id===E;ye.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==ye.numPlanes||_.numIntersection!==ye.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let S=_.currentProgram;b===!0&&(S=gt(r,t,i));let C=!1,w=!1,O=!1,k=S.getUniforms(),A=_.uniforms;if(G.useProgram(S.program)&&(O=w=C=!0),r.id!==E&&(E=r.id,w=!0),C||D!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(U,`projectionMatrix`,e.projectionMatrix),k.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(U,re.setFromMatrixPosition(e.matrixWorld)),ce.logarithmicDepthBuffer&&k.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),D!==e&&(D=e,O=w=!0)}if(i.isSkinnedMesh){k.setOptional(U,i,`bindMatrix`),k.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(U,`boneTexture`,e.boneTexture,ue))}i.isBatchedMesh&&(k.setOptional(U,i,`batchingTexture`),k.setValue(U,`batchingTexture`,i._matricesTexture,ue),k.setOptional(U,i,`batchingIdTexture`),k.setValue(U,`batchingIdTexture`,i._indirectTexture,ue),k.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(U,`batchingColorTexture`,i._colorsTexture,ue));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Se.update(i,n,S),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,k.setValue(U,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(lD===null&&(lD=new nx(cD,32,32,T0,f0),lD.minFilter=n0,lD.magFilter=n0,lD.wrapS=w1,lD.wrapT=w1,lD.generateMipmaps=!1,lD.needsUpdate=!0),lD)),w&&(k.setValue(U,`toneMappingExposure`,x.toneMappingExposure),_.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),a&&r.fog===!0&&ge.refreshFogUniforms(A,a),ge.refreshMaterialUniforms(A,r,F,P,v.state.transmissionRenderTarget[e.id]),pT.upload(U,_t(_),A,ue)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(pT.upload(U,_t(_),A,ue),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(U,`center`,i.center),k.setValue(U,`modelViewMatrix`,i.modelViewMatrix),k.setValue(U,`normalMatrix`,i.normalMatrix),k.setValue(U,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];et.update(n,S),et.bind(n,S)}}return S}(e,t,n,r,i);G.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=pe.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ee.setup(i,r,s,n,c);let h,g=Ce;if(c!==null&&(h=q.get(c),(g=we).setIndex(h)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*oe()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*oe()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)e2(`WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(W.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?q.get(c).bytesPerElement:1,o=K.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),v=ve.get(n),v.init(t),b.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ot(a,n,e),r.add(a)}else ot(t,n,e),r.add(t)}}),v=b.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){K.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}W.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let st=null;function ct(){ut.stop()}function lt(){ut.start()}let ut=new E9;function dt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||B.intersectsSprite(e)){r&&ie.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ne);let t=me.update(e),i=e.material;i.visible&&_.push(e,t,i,n,ie.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||B.intersectsObject(e))){let t=me.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),ie.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ie.copy(e.boundingSphere.center)),ie.applyMatrix4(e.matrixWorld).applyMatrix4(ne)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,ie.z,o)}}else i.visible&&_.push(e,t,i,n,ie.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)dt(i[e],t,n,r)}function ft(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;v.setupLightsView(n),V===!0&&ye.setGlobalState(x.clippingPlanes,n),r&&G.viewport(O.copy(r)),i.length>0&&mt(i,t,n),a.length>0&&mt(a,t,n),o.length>0&&mt(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function pt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[r.id]===void 0&&(v.state.transmissionRenderTarget[r.id]=new o4(1,1,{generateMipmaps:!0,type:W.has(`EXT_color_buffer_half_float`)||W.has(`EXT_color_buffer_float`)?f0:a0,minFilter:i0,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:b2.workingColorSpace}));let a=v.state.transmissionRenderTarget[r.id],o=r.viewport||O;a.setSize(o.z*x.transmissionResolutionScale,o.w*x.transmissionResolutionScale);let s=x.getRenderTarget(),c=x.getActiveCubeFace(),l=x.getActiveMipmapLevel();x.setRenderTarget(a),x.getClearColor(j),(M=x.getClearAlpha())<1&&x.setClearColor(0xffffff,.5),x.clear(),ae&&xe.render(n);let u=x.toneMapping;x.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),v.setupLightsView(r),V===!0&&ye.setGlobalState(x.clippingPlanes,r),mt(e,n,r),ue.updateMultisampleRenderTarget(a),ue.updateRenderTargetMipmap(a),W.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ht(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ue.updateMultisampleRenderTarget(a),ue.updateRenderTargetMipmap(a))}x.setRenderTarget(s,c,l),x.setClearColor(j,M),d!==void 0&&(r.viewport=d),x.toneMapping=u}function mt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ht(o,t,n,s,l,c)}}function ht(e,t,n,r,i,a){e.onBeforeRender(x,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(x,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,x.renderBufferDirect(n,t,r,i,e,a),i.side=2):x.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(x,t,n,r,i,a)}function gt(e,t,n){t.isScene!==!0&&(t=H);let r=K.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=he.getParameters(e,i.state,a,t,n),c=he.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?fe:de).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,at),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return vt(e,s),u}else s.uniforms=he.getUniforms(e),e.onBeforeCompile(s,x),u=he.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=ye.uniform),vt(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function _t(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=pT.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function vt(e,t){let n=K.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}ut.setAnimationLoop(function(e){st&&st(e)}),typeof self<`u`&&ut.setContext(self),this.setAnimationLoop=function(e){st=e,J.setAnimationLoop(e),e===null?ut.stop():ut.start()},J.addEventListener(`sessionstart`,ct),J.addEventListener(`sessionend`,lt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Ey(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(S===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(t),t=J.getCamera()),e.isScene===!0&&e.onBeforeRender(x,e,t,T),v=ve.get(e,b.length),v.init(t),b.push(v),ne.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),B.setFromProjectionMatrix(ne,by,t.reversedDepth),te=this.localClippingEnabled,V=ye.init(this.clippingPlanes,te),_=_e.get(e,y.length),_.init(),y.push(_),J.enabled===!0&&J.isPresenting===!0){let e=x.xr.getDepthSensingMesh();e!==null&&dt(e,t,-1/0,x.sortObjects)}dt(e,t,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(I,L),(ae=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1)&&xe.addToRenderList(_,e),this.info.render.frame++,V===!0&&ye.beginShadows();let n=v.state.shadowsArray;be.render(n,e,t),V===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=_.opaque,i=_.transmissive;if(v.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)pt(r,i,e,n[t]);ae&&xe.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];ft(_,e,r,r.viewport)}}else i.length>0&&pt(r,i,e,t),ae&&xe.render(e),ft(_,e,t);T!==null&&w===0&&(ue.updateMultisampleRenderTarget(T),ue.updateRenderTargetMipmap(T)),e.isScene===!0&&e.onAfterRender(x,e,t),Ee.resetDefaultState(),E=-1,D=null,b.pop(),b.length>0?(v=b[b.length-1],V===!0&&ye.setGlobalState(x.clippingPlanes,v.state.camera)):v=null,y.pop(),_=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(e,t,n){let r=K.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),K.get(e.texture).__webglTexture=t,K.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=K.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let yt=U.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){T=e,C=t,w=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=K.get(e);if(s.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(U.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)ue.setupRenderTarget(e);else if(s.__hasExternalTextures)ue.rebindTextures(e,K.get(e.texture).__webglTexture,K.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&K.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);ue.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=K.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&ue.useMultisampledRTT(e)===!1?K.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,O.copy(e.viewport),k.copy(e.scissor),A=e.scissorTest}else O.copy(R).multiplyScalar(F).floor(),k.copy(z).multiplyScalar(F).floor(),A=ee;if(n!==0&&(i=yt),G.bindFramebuffer(U.FRAMEBUFFER,i)&&r&&G.drawBuffers(e,i),G.viewport(O),G.scissor(k),G.setScissorTest(A),a){let r=K.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o)for(let r=0;r<e.textures.length;r++){let i=K.get(e.textures[r]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=K.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}E=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Ey(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){G.bindFramebuffer(U.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!ce.textureFormatReadable(c)){Ey(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ce.textureTypeReadable(l)){Ey(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s),U.readPixels(t,n,r,i,Te.convert(c),Te.convert(l),a))}finally{let e=T===null?null:K.get(T).__webglFramebuffer;G.bindFramebuffer(U.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){G.bindFramebuffer(U.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!ce.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ce.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,d),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s),U.readPixels(t,n,r,i,Te.convert(l),Te.convert(u),0);let f=T===null?null:K.get(T).__webglFramebuffer;G.bindFramebuffer(U.FRAMEBUFFER,f);let p=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(U,p,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,d),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.deleteBuffer(d),U.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ue.setTexture2D(e,0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()};let bt=U.createFramebuffer(),xt=U.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(e2(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Te.convert(t.format),_=Te.convert(t.type),v;t.isData3DTexture?(ue.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ue.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(ue.setTexture2D(t,0),v=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(U.UNPACK_ROW_LENGTH),b=U.getParameter(U.UNPACK_IMAGE_HEIGHT),x=U.getParameter(U.UNPACK_SKIP_PIXELS),S=U.getParameter(U.UNPACK_SKIP_ROWS),C=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,l),U.pixelStorei(U.UNPACK_SKIP_ROWS,u),U.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=K.get(e),r=K.get(t),h=K.get(n.__renderTarget),g=K.get(r.__renderTarget);G.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,K.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,K.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,o,s,f,p,o,s,U.DEPTH_BUFFER_BIT,U.NEAREST);G.bindFramebuffer(U.READ_FRAMEBUFFER,null),G.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||K.has(e)){let n=K.get(e),r=K.get(t);G.bindFramebuffer(U.READ_FRAMEBUFFER,bt),G.bindFramebuffer(U.DRAW_FRAMEBUFFER,xt);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,o,s,f,p,o,s,U.COLOR_BUFFER_BIT,U.NEAREST);G.bindFramebuffer(U.READ_FRAMEBUFFER,null),G.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(U.UNPACK_ROW_LENGTH,y),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(U.UNPACK_SKIP_PIXELS,x),U.pixelStorei(U.UNPACK_SKIP_ROWS,S),U.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&U.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){K.get(e).__webglFramebuffer===void 0&&ue.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ue.setTextureCube(e,0):e.isData3DTexture?ue.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ue.setTexture2DArray(e,0):ue.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){C=0,w=0,T=null,G.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return by}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=b2._getDrawingBufferColorSpace(e),t.unpackColorSpace=b2._getUnpackColorSpace()}},dD=class extends tx{constructor(){super();let e=new s8;e.deleteAttribute(`uv`);let t=new d7({side:1}),n=new d7,r=new d9(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new a8(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new dx(e,n,6),o=new l6;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new a8(e,fD(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new a8(e,fD(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new a8(e,fD(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new a8(e,fD(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new a8(e,fD(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new a8(e,fD(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fD(e){return new p7({color:0,emissive:0xffffff,emissiveIntensity:e})}var pD=new Q;function mD(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;pD.copy(t),pD[r]=0,pD.normalize();let l=.5*o/(o+s),u=1-pD.angleTo(e)/c;return Math.sign(pD[n])===1?u*l:s/(o+s)+l+l*(1-u)}var hD=class e extends s8{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new Q,c=new Q,l=new Q(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new Q,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=mD(m,c,`z`,`y`,i,n),f[a+1]=1-mD(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-mD(m,c,`z`,`y`,i,n),f[a+1]=1-mD(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-mD(m,c,`x`,`z`,i,e),f[a+1]=mD(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-mD(m,c,`x`,`z`,i,e),f[a+1]=1-mD(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-mD(m,c,`x`,`y`,i,e),f[a+1]=1-mD(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=mD(m,c,`x`,`y`,i,e),f[a+1]=1-mD(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},gD=.18/.8,_D=.8,vD=9,yD=36,bD=3.5,xD=.1,SD=1.5,CD=.8,wD=.15,TD=.3,ED=2.5,eO=.6,tO=78*Math.PI/180,nO=2.1,rO=1.85,iO=.25,aO=1.62,oO={x:5.8/gD,z:4.2/gD,t:1.6},sO=[`silicon substrate`,`transistors`,`metal 1`,`metal 2`,`metal 3`,`metal 4`,`metal 5`,`metal 6`],cO=e=>Math.min(1,Math.max(0,e)),lO=(e,t,n)=>{let r=cO((n-e)/(t-e));return r*r*(3-2*r)},uO=e=>1-(1-cO(e))**3,dO=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},fO=[[0,1.4,1.18,9.5,0],[.05,1,.85,5.6,0],[.1,.7,.7,4,0],[.2,.2,.98,3.4,.05],[.27,-.3,.8,2.4,.15],[.36,-1,.3,2.7,.55],[.45,-1.6,.55,2.2,.25],[.58,-2.4,1.02,2.1,.2],[.7,-3.3,.45,2.8,.15],[.8,-4.2,.18,2.3,.1],[.87,-5,1.2,2.5,.15]],pO=2*Math.atan(.5/1.15)*180/Math.PI;function mO(e,t=512){let n=document.createElement(`canvas`);n.width=n.height=t,e(n.getContext(`2d`),t);let r=new o5(n);return r.colorSpace=my,r.anisotropy=4,r}al.registerPlugin(yh),yh.config({ignoreMobileResize:!0}),history.scrollRestoration=`manual`,yh.clearScrollMemory(`manual`),location.hash||scrollTo(0,0);var hO=matchMedia(`(prefers-reduced-motion: reduce)`).matches,gO=function(e){let t=document.querySelector(`.loader`);if(e)return t.remove(),{progress:e=>{},finish:e=>e()};let n=t.querySelector(`svg`),r=[];for(let e=0;e<35;e++){let t=7+e%5+.5,n=Math.floor(e/5)+.5;r.push(`<rect class="on mid" x="${t-.43}" y="${n-.43}" width="0.86" height="0.86"/>`)}for(let e of[0,2])for(let t=0;t<35;t++)if(y1[e][t]===`#`){let n=e*7+t%5+.5,i=Math.floor(t/5)+.5;r.push(`<rect class="on side" x="${n-.43}" y="${i-.43}" width="0.86" height="0.86"/>`)}n.innerHTML=r.join(``)+`<circle class="track" cx="9.5" cy="3.5" r="12.5"/><circle class="ring" cx="9.5" cy="3.5" r="12.5" pathLength="1" transform="rotate(-90 9.5 3.5)"/><circle class="spin" cx="9.5" cy="3.5" r="12.5" pathLength="1"/>`;let i=function(e){let t=document.createElement(`canvas`);t.className=`cubes`,e.prepend(t);let n=t.getContext(`2d`),r=0,i=0,a=0,o={x:0,y:0,tx:0,ty:0},s=()=>{let e=Math.min(devicePixelRatio,2);r=innerWidth,i=innerHeight,t.width=r*e,t.height=i*e,n.setTransform(e,0,0,e,0,0)};s(),addEventListener(`resize`,s);let c=e=>{o.tx=e.clientX/r-.5,o.ty=e.clientY/i-.5};addEventListener(`pointermove`,c);let l=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},u=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},d=(e,t)=>{let n=1-(r-e)/(r*.62)-t/(i*.62),a=1-e/(r*.62)-(i-t)/(i*.62);return Math.max(n,a)},f=performance.now(),p=()=>{let e=(performance.now()-f)/1e3;o.x+=(o.tx-o.x)*.06,o.y+=(o.ty-o.y)*.06,n.clearRect(0,0,r,i),n.lineWidth=1,n.lineJoin=`round`;let t=Math.ceil((r+i*2)/17)+4;for(let a=-t;a<t*2;a++)for(let s=-t;s<t*2;s++){let t=a-s,c=(s-t)*17+r/2,f=(s+t)*8.5-i/2;if(c<-34||c>r+34||f<-34||f>i+102)continue;let p=d(c,f);if(p<=0)continue;let m=u(0,1,e*.9-(1-p)*1.4);if(m<=0||l(s+3,t-7)<.18*(1-p))continue;let h=(c-r/2)/r*o.x*18+(f-i/2)/i*o.y*18,g=Math.max(1,Math.round((1+p*p*7)*(.35+.65*l(s,t+41)))),_=Math.sin(e*1.6+s*.7+t*.45)*3*p+h*p,v=(g*17+_)*m,y=u(0,.45,p)*m,b=f-v;n.globalAlpha=y,n.fillStyle=`#0d0b0b`,n.beginPath(),n.moveTo(c-17,b+8.5),n.lineTo(c,b+17),n.lineTo(c,f+17),n.lineTo(c-17,f+8.5),n.closePath(),n.fill(),n.fillStyle=`#241c1b`,n.beginPath(),n.moveTo(c+17,b+8.5),n.lineTo(c,b+17),n.lineTo(c,f+17),n.lineTo(c+17,f+8.5),n.closePath(),n.fill(),n.strokeStyle=`rgba(110, 15, 22, 0.9)`,n.stroke();let x=l(s,t)>.965?.5+.5*Math.sin(e*3+s):0;n.fillStyle=x>0?`rgba(200, 105, 47, ${.25+x*.55})`:`#3a1519`,n.beginPath(),n.moveTo(c,b),n.lineTo(c+17,b+8.5),n.lineTo(c,b+17),n.lineTo(c-17,b+8.5),n.closePath(),n.fill(),n.strokeStyle=`#a3242c`,n.stroke(),n.strokeStyle=`rgba(163, 36, 44, 0.6)`,n.beginPath(),n.moveTo(c,b+17),n.lineTo(c,f+17);for(let e=1;e<g;e++){let t=b+e*17*m;n.moveTo(c-17,t+8.5),n.lineTo(c,t+17),n.lineTo(c+17,t+8.5)}n.stroke()}n.globalAlpha=1,a=requestAnimationFrame(p)};return a=requestAnimationFrame(p),()=>{cancelAnimationFrame(a),removeEventListener(`resize`,s),removeEventListener(`pointermove`,c)}}(t);document.documentElement.classList.add(`loading`);let a={v:0},o=n.querySelector(`.ring`),s=()=>o.setAttribute(`stroke-dashoffset`,String(1-a.v));s();let c=[...n.querySelectorAll(`.mid`)],l=al.timeline().set(`.loader .on`,{opacity:0}).set(`.loader .spin`,{rotation:-90,svgOrigin:`9.5 3.5`,opacity:0});c.forEach((e,t)=>{y1[0][t]===`#`&&l.set(e,{opacity:1},.3+Math.random()*.45)});let u=(e,t,n)=>c.forEach((r,i)=>{e[i]!==t[i]&&l.set(r,{opacity:+(t[i]===`#`)},n+.08+Math.random()*.59)}),d=[y1[0],y1[1],y1[2],y1[1]];for(let e=0;e<3;e++){let t=1.1+e*1.05;l.fromTo(`.loader .spin`,{rotation:-90,opacity:1},{rotation:270,duration:.75,ease:`power2.inOut`,immediateRender:!1},t),u(d[e],d[e+1],t),e===2&&n.querySelectorAll(`.side`).forEach(e=>l.set(e,{opacity:1},t+.08+Math.random()*.59))}l.to(`.loader .spin`,{opacity:0,duration:.2},4);let f=new Promise(e=>l.eventCallback(`onComplete`,()=>e()));return{progress:e=>{e<=a.v||al.to(a,{v:e,duration:.6,ease:`power2.out`,overwrite:!0,onUpdate:s})},finish:e=>{f.then(()=>{al.timeline({onComplete:()=>{i(),t.remove(),document.documentElement.classList.remove(`loading`)}}).to(a,{v:1,duration:.5,ease:`power2.inOut`,overwrite:!0,onUpdate:s}).to(`.loader .on`,{opacity:0,duration:.01,stagger:{each:.006,from:`random`},ease:`steps(1)`},`+=0.15`).to(t,{clipPath:`inset(0 0 100% 0)`,duration:.9,ease:`expo.inOut`,onStart:e},`-=0.2`)})}}}(hO);gO.progress(.25),addEventListener(`load`,()=>gO.progress(.6));var _O=new e({anchors:!0});_O.on(`scroll`,yh.update),al.ticker.add(e=>_O.raf(e*1e3)),al.ticker.lagSmoothing(0),function(e,t){let n=document.querySelector(`#about`),r=n.querySelector(`.rain`),i=n.querySelector(`.hole`),a=document.querySelector(`#warp feDisplacementMap`),o=document.createElement(`canvas`),s=o.getContext(`2d`),c=r.getContext(`webgl2`,{premultipliedAlpha:!0});if(!c){i.style.clipPath=`none`,document.querySelectorAll(`.about-btn`).forEach(t=>t.addEventListener(`click`,()=>{n.showModal(),e.stop()})),n.querySelector(`.about-close`).addEventListener(`click`,()=>{n.close(),e.start()}),n.addEventListener(`close`,()=>e.start());return}let l=(e,t)=>{let n=c.createShader(e);return c.shaderSource(n,t),c.compileShader(n),c.getShaderParameter(n,c.COMPILE_STATUS)||console.error(c.getShaderInfoLog(n)),n},u=c.createProgram();c.attachShader(u,l(c.VERTEX_SHADER,`#version 300 es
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
}`)),c.linkProgram(u),c.useProgram(u),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,2,c.FLOAT,!1,0,0),c.bindTexture(c.TEXTURE_2D,c.createTexture()),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.pixelStorei(c.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let d=e=>c.getUniformLocation(u,e),f={res:d(`uRes`),c:d(`uC`),r:d(`uR`),jag:d(`uJag`),tube:d(`uTube`),t:d(`uT`),seed:d(`uSeed`)},p={appear:0,r:0,jag:1,tube:0,tint:0},m=0,h=0,g=0,_=0,v=!1,y=0,b=0,x=0,S=[],C=[],w=[],T=()=>{let e=Math.min(devicePixelRatio,1.5);m=innerWidth,h=innerHeight,o.width=r.width=m*e,o.height=r.height=h*e,s.setTransform(e,0,0,e,0,0),c.viewport(0,0,r.width,r.height);let t=n.querySelector(`.about-in`).getBoundingClientRect();g=Math.max(Math.min(m*.44,h*.58),Math.hypot(t.width,t.height)/2+60),S=Array.from({length:Math.ceil(m/16)},()=>({y:Math.random()*h,v:9+Math.random()*16,on:Math.random(),s:Array.from({length:Math.ceil(h/16)+26},x1)}))},E=e=>{x+=e;let t=m/2,n=h/2,l=p.r;s.setTransform(r.width/m,0,0,r.height/h,0,0),s.clearRect(0,0,m,h),s.fillStyle=`rgba(21,20,19,${p.tint})`,s.fillRect(0,0,m,h),b*=.02**e,s.translate((Math.random()-.5)*b,(Math.random()-.5)*b),s.textAlign=`center`,s.textBaseline=`middle`,s.font=S1(14),S.forEach((r,i)=>{if(r.on>p.appear)return;r.y+=r.v*16*e,r.y-416>h&&(r.y=-Math.random()*h*.3);for(let e=0;e<3;e++)r.s[Math.random()*r.s.length|0]=x1();let a=i*16+8;if(v&&r.y>0&&r.y<h&&Math.random()<e*2.8){let e=Math.atan2(n-r.y,t-a)+(Math.random()-.5)*.9;C.push({x:a,y:r.y,vx:Math.cos(e)*300,vy:Math.sin(e)*300,ch:x1(),life:1}),r.y-=48}for(let e=0;e<26;e++){let i=a,o=r.y-e*16;if(o<-16||o>h+16)continue;let c=i-t,u=o-n,d=Math.hypot(c,u),f=1-e/26;if(l>1&&d<l+80){let e=d<l?l+d/l*80*.6:d+(1-(d-l)/80)*80*.25;i=t+c/(d||1)*e,o=n+u/(d||1)*e,f=Math.min(1,f*1.6)}s.fillStyle=e===0?Math.random()<.3?`rgba(241,238,230,.4)`:`rgba(241,238,230,${f})`:`rgba(200,105,47,${f*.85})`,s.fillText(r.s[(Math.floor(r.y/16)-e+r.s.length*99)%r.s.length],i,o)}}),s.font=S1(18);let u=10+y*70;if(C=C.filter(r=>{let i=t-r.x,a=n-r.y,o=Math.hypot(i,a)||1;r.vx=(r.vx+i/o*2600*e)*.35**e,r.vy=(r.vy+a/o*2600*e)*.35**e,r.x+=r.vx*e,r.y+=r.vy*e;for(let e=4;e>=0;e--)s.fillStyle=e?`rgba(200,105,47,${.5-e*.1})`:`#f1eee6`,s.fillText(r.ch,r.x-r.vx*.012*e,r.y-r.vy*.012*e);if(o>u)return!0;y=Math.min(1,y+.003),b=Math.min(14,b+2.5);for(let e=0;e<2;e++){let e=Math.random()*Math.PI*2,t=200+Math.random()*400;w.push({x:r.x,y:r.y,vx:Math.cos(e)*t,vy:Math.sin(e)*t,ch:x1(),life:.4})}return!1}),y>0&&l<2){s.font=S1(14);for(let e=0;e<60+y*220;e++){let e=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*u;s.fillStyle=Math.random()<.25?`#f1eee6`:`#c8692f`,s.fillText(x1(),t+Math.cos(e)*r,n+Math.sin(e)*r)}s.strokeStyle=`rgba(241,238,230,${.35+y*.5})`,s.lineWidth=1;for(let e=0;e<11;e++){let r=e/11*Math.PI*2+_,i=u;s.beginPath(),s.moveTo(t+Math.cos(r)*i,n+Math.sin(r)*i);for(let a=0;a<5;a++)r+=Math.sin(e*2.3+a*1.9)*.25,i+=y*g*.12*(.6+(e*7+a)%5/5),s.lineTo(t+Math.cos(r)*i,n+Math.sin(r)*i);s.stroke()}}if(s.font=S1(16),w=w.filter(t=>(t.life-=e,t.x+=t.vx*e,t.y+=t.vy*e,t.vx*=.2**e,t.vy*=.2**e,s.fillStyle=`rgba(241,238,230,${Math.max(0,t.life*1.5)})`,s.fillText(t.ch,t.x,t.y),t.life>0)),a.setAttribute(`scale`,(b*5+(v?12:0)*(1-p.tube)).toFixed(1)),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.uniform2f(f.res,m,h),c.uniform2f(f.c,t,n),c.uniform1f(f.r,l),c.uniform1f(f.jag,p.jag),c.uniform1f(f.tube,p.tube),c.uniform1f(f.t,x),c.uniform1f(f.seed,_),c.clearColor(0,0,0,0),c.clear(c.COLOR_BUFFER_BIT),c.drawArrays(c.TRIANGLES,0,3),l>1){let e=Array.from({length:90},(e,r)=>{let i=r/90*Math.PI*2,a=p.r*(1+p.jag*(.07*Math.sin(i*7+_)+.05*Math.sin(i*17+_*2)+.04*Math.sin(i*31+_*3)));return`${(t+Math.cos(i)*a).toFixed(1)}px ${(n+Math.sin(i)*a).toFixed(1)}px`});i.style.clipPath=`polygon(${e.join(`,`)})`}else i.style.clipPath=`circle(0 at 50% 50%)`},D=0,O=e=>{E(Math.min(.05,e-D)),D=e},k=null,A=()=>{Object.assign(p,{appear:0,r:0,jag:1,tube:0,tint:0}),v=!1,y=0,b=0,C=[],w=[]},j=()=>{v=!1,C=[],b=22;for(let e=0;e<160;e++){let e=Math.random()*Math.PI*2,t=500+Math.random()*1300;w.push({x:m/2,y:h/2,vx:Math.cos(e)*t,vy:Math.sin(e)*t,ch:x1(),life:.5+Math.random()*.5})}},M=()=>{n.open||(n.showModal(),T(),A(),e.stop(),_=Math.random()*10,D=al.ticker.time,t?(Object.assign(p,{appear:1,r:g,jag:.15,tube:1,tint:.85}),E(0)):(document.documentElement.classList.add(`warping`),al.ticker.add(O),k=al.timeline({onComplete:()=>document.documentElement.classList.remove(`warping`)}).to(p,{appear:1,duration:.35,ease:`power1.out`}).to(p,{tint:.6,duration:.5},0).call(()=>{v=!0,y=0},[],.85).addLabel(`break`,2.3).call(j,[],`break`).to(p,{r:g,duration:1.1,ease:`expo.out`},`break`).to(p,{jag:.12,duration:1.6,ease:`power2.out`},`break`).to(p,{tube:1,duration:.9,ease:`power2.out`},`break+=0.25`).to(p,{tint:.85,duration:.8},`break`).fromTo(n.querySelector(`.about-in`),{opacity:0,scale:.96},{opacity:1,scale:1,duration:.5},`break+=0.6`)))},N=()=>{if(!n.open)return;let r=()=>{n.close(),al.ticker.remove(O),document.documentElement.classList.remove(`warping`),a.setAttribute(`scale`,`0`),e.start(),A()};if(t||!k)return r();k.kill(),al.timeline({onComplete:r}).to(n.querySelector(`.about-in`),{opacity:0,duration:.2}).to(p,{tube:0,duration:.3},0).to(p,{r:0,jag:.6,duration:.6,ease:`expo.in`},.05).to(p,{appear:0,tint:0,duration:.4},.55)};document.querySelectorAll(`.about-btn`).forEach(e=>e.addEventListener(`click`,M)),n.querySelector(`.about-close`).addEventListener(`click`,N),n.addEventListener(`cancel`,e=>{e.preventDefault(),N()}),n.addEventListener(`click`,e=>{Math.hypot(e.clientX-m/2,e.clientY-h/2)>p.r+50&&N()}),addEventListener(`resize`,()=>{n.open&&(T(),p.r=g,E(0))})}(_O,hO);var vO=function(e,t){let n=e.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`low-power`});if(!n)return document.documentElement.classList.add(`no-gl`),()=>{};let r=(e,t)=>{let r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),n.getShaderParameter(r,n.COMPILE_STATUS)||console.error(n.getShaderInfoLog(r)),r},i=n.createProgram();n.attachShader(i,r(n.VERTEX_SHADER,`#version 300 es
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
  float H = uRes.y;
  for (int j = 0; j < 2; j++) {
    int i = sec + j;            // the boundary at the top of this section, then the one at its bottom
    if (i < 2 || i >= uN) continue;   // boundary 1 (hero→wire) has none
    float y = frag.y - uTop[i], x = frag.x;
    bool isNew;
    if (i == 2) {
      // The leak is made of the frame's own bytes: red hex pairs bead up around the ring, nearest first,
      // stream downward, and swell and thicken until each cell runs solid into Kernel's red.
      float q = (uLeak.z - .3) / .7;
      const vec2 C = vec2(34., 24.);
      float col = floor(frag.x / C.x);
      vec2 f2 = frag - vec2(0., t * (30. + h(vec2(col, 4.)) * 50.) * step(0., q));   // each column of bytes falls at its own speed
      vec2 id = floor(f2 / C), uv = fract(f2 / C);
      vec2 c = (id + .5) * C + (frag - f2);
      float a = (q - (length(c - uLeak.xy) / (length(uRes) * .85) * .72 + h(id) * .14)) / .22;
      float cov = 0.;
      if (a > 0. && a < 1.) {
        vec2 g = (uv - .5) / mix(.62, 1.5, a * a) + .5;   // the byte grows past its cell as it ripens
        float byte = floor(h(id + 13.) * 256.);
        if (all(greaterThan(g, vec2(0.))) && all(lessThan(g, vec2(1.)))) {
          float dg = g.x < .5 ? floor(byte / 16.) : mod(byte, 16.);
          cov = texture(uHex, vec2((dg + fract(g.x * 2.)) / 16., g.y)).r;
        }
      }
      isNew = q >= 1. || a >= 1. || cov > mix(.5, .04, a);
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
  col = mix(col, lineCol, line * .7);
  o = vec4(col, 1.);
}`)),n.linkProgram(i),n.useProgram(i),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let a=e=>n.getUniformLocation(i,e),o=document.createElement(`canvas`),s=()=>{o.width=512,o.height=48;let e=o.getContext(`2d`);e.fillStyle=`#000`,e.fillRect(0,0,o.width,o.height),e.filter=`blur(1.5px)`,e.fillStyle=`#fff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`500 36px "Martian Mono Variable", ui-monospace, monospace`;for(let t=0;t<16;t++)e.fillText(t.toString(16),t*32+16,25);n.bindTexture(n.TEXTURE_2D,n.createTexture()),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,o)};s(),document.fonts.ready.then(s);let c=document.querySelector(`canvas[data-art=voidwalker]`),l={guard:a(`uGuard`),door:a(`uDoor`),leak:a(`uLeak`),foot:a(`uFoot`),board:a(`uBoard`),hero:a(`uHero`),focal:a(`uFocal`),print:a(`uPrint`),acc:a(`uAcc`),pad:a(`uPad`),res:a(`uRes`),mouse:a(`uMouse`),time:a(`uTime`),scroll:a(`uScroll`),vel:a(`uVel`),dpr:a(`uDpr`),n:a(`uN`),top:a(`uTop`),mode:a(`uMode`),bg:a(`uBg`),ink:a(`uInk`)},u=[...document.querySelectorAll(`[data-theme]`)].slice(0,8),d=u.map(e=>sg[e.dataset.theme]);n.uniform1i(l.n,u.length),n.uniform1fv(l.mode,d.map(e=>e.mode)),n.uniform3fv(l.bg,d.flatMap(e=>lg(e.bg))),n.uniform3fv(l.ink,d.flatMap(e=>lg(e.fg))),n.uniform3fv(l.acc,d.flatMap(e=>lg(e.acc)));let f=[...document.querySelectorAll(`[data-pad]`)].indexOf(document.querySelector(`#h-mind`)),p=document.querySelector(`#trace .pads`),m=new Float32Array(8),h=matchMedia(`(pointer: coarse)`).matches||innerWidth<760?1:Math.min(devicePixelRatio,1.25),g=()=>{e.width=innerWidth*h,e.height=innerHeight*h,n.viewport(0,0,e.width,e.height)};g(),addEventListener(`resize`,g);let _={x:-9999,y:-9999,tx:-9999,ty:-9999};return addEventListener(`pointermove`,e=>{_.tx=e.clientX,_.ty=e.clientY}),(e,r,i)=>{_.x+=(_.tx-_.x)*.12,_.y+=(_.ty-_.y)*.12,pg.mx=_.x,pg.my=_.y,n.uniform2f(l.res,innerWidth,innerHeight),n.uniform2f(l.mouse,_.x,_.y),n.uniform1f(l.time,t?12:e),n.uniform1f(l.scroll,r),n.uniform1f(l.vel,t?0:i),n.uniform1f(l.dpr,h),u.forEach((e,t)=>{m[t]=t?e.getBoundingClientRect().top:-1e6}),n.uniform1fv(l.top,m),n.uniform1f(l.hero,pg.dive),n.uniform1f(l.focal,mg());let a=u[2].getBoundingClientRect().top;pg.leak=Math.min(1,Math.max(0,(innerHeight*.95-a)/(innerHeight*.8)));let o=u[3].getBoundingClientRect().top;n.uniform1f(l.door,Math.min(1,Math.max(0,(innerHeight*.9-o)/(innerHeight*.7))));let s=u[4].getBoundingClientRect().top;n.uniform1f(l.guard,Math.min(1,Math.max(0,(innerHeight*.95-s)/(innerHeight*.8))));let d=c.getBoundingClientRect();n.uniform3f(l.leak,d.left+d.width*.62,d.top+d.height*.5,pg.leak),n.uniform1f(l.print,pg.print);let g=(u[u.length-1].querySelector(`.contact-in`)??u[u.length-1]).getBoundingClientRect().top;n.uniform1f(l.board,pg.board),n.uniform1f(l.foot,Math.min(1,Math.max(0,1-g/innerHeight)));let v=p.children[f]?.getBoundingClientRect();if(v){let e=v.left+v.width/2,t=v.top+v.height/2,r=innerHeight;n.uniform3f(l.pad,e,t,Math.min(1,Math.max(0,(.95*r-t)/(.7*r))))}n.drawArrays(n.TRIANGLES,0,3)}}(document.querySelector(`#bg`),hO);al.ticker.add(e=>vO(e,_O.scroll,_O.velocity*40)),function(e){let t=`BANIT`,n=[...t].map(e=>e.charCodeAt(0).toString(2).padStart(8,`0`)).join(``),r=400/n.length,i=e=>e===`1`?4:36;document.querySelector(`.wave path`).setAttribute(`d`,`M0 ${i(n[0])}`+[...n].map((e,t)=>` V${i(e)} H${(t+1)*r}`).join(``)),document.querySelector(`.bytes`).innerHTML=[...t].map((e,t)=>`<span><b>${e}</b><i>${n.slice(t*8,t*8+8)}</i></span>`).join(``),e||al.fromTo(`.wave`,{clipPath:`inset(-10% 100% -10% 0)`},{clipPath:`inset(-10% 0% -10% 0)`,duration:1.6,ease:`power2.inOut`,delay:.9})}(hO);var yO=document.querySelector(`.chrome`),bO=yO.cloneNode(!0);bO.inert=!0,bO.setAttribute(`aria-hidden`,`true`),yO.after(bO),bO.querySelector(`.console`).remove();var xO=bO.firstElementChild,SO=yO.firstElementChild,CO=Array.from({length:4},()=>Math.random()),wO=[...document.querySelectorAll(`[data-theme]`)],TO=``,EO=``;al.ticker.add(()=>{let e=wO.map(e=>e.getBoundingClientRect().top),t=0;e.forEach((e,n)=>{e<=0&&(t=n)});let n=Math.min(t+1,wO.length-1);yO.dataset.pal=wO[t].dataset.theme,bO.dataset.pal=wO[n].dataset.theme;let r=Math.min(1,Math.max(0,(innerHeight*.95-e[n])/(innerHeight*.75))),i=xO.offsetWidth,a=xO.offsetHeight,o=Math.min(1,r/.5)*(i+88),s=`M0 0`;for(let e=0;e<4;e++){let t=Math.max(0,Math.floor((o-CO[e]*22*3)/22)*22);s+=` L${t} ${e*a/4} L${t} ${(e+1)*a/4}`}s+=` L0 ${a} Z`;let c=`path('${s}')`;c!==TO&&(xO.style.clipPath=TO=c);let l=n===t||e[n]>=innerHeight;bO.hidden!==l&&(bO.hidden=l);let u=l?``:`path(evenodd, 'M0 0 H${i} V${a} H0 Z ${s}')`;u!==EO&&(SO.style.clipPath=EO=u)}),document.fonts.ready.then(()=>{gO.progress(.5),function(){let e=0,t=0;al.ticker.add(n=>{let r=Math.min(.1,n-t);t=n;let i=(e-pg.dive)*(1-Math.exp(-r*6)),a=.7*r;pg.dive+=Math.max(-a,Math.min(a,i)),Math.abs(e-pg.dive)<1e-4&&(pg.dive=e)}),al.timeline({scrollTrigger:{trigger:`.hero`,start:`bottom bottom`,end:`+=180%`,pin:!0,scrub:!0,onUpdate:t=>{e=Math.min(1,t.progress/.85)}}}).to(`.hero-in`,{y:()=>-innerHeight*.18,opacity:0,ease:`power1.in`,duration:.45},0).to({},{duration:.55})}(),al.matchMedia().add(`(min-width: 900px)`,()=>{let e=al.utils.toArray(`.panel`),t=[-2.5,1.8,-1.2,2.4];e.forEach((n,r)=>al.set(n,{zIndex:e.length-r,y:r*16,scale:1-r*.035,rotate:t[r%4]}));let n=al.timeline({defaults:{ease:`power2.inOut`},scrollTrigger:{trigger:`.gallery`,pin:!0,start:`top top`,end:()=>`+=`+innerHeight*(e.length-1),scrub:1,invalidateOnRefresh:!0}});e.slice(0,-1).forEach((r,i)=>{n.to(r,{yPercent:-135,rotate:t[i%4]*4-6,duration:1},i),e.slice(i+1).forEach((e,r)=>n.to(e,{y:r*16,scale:1-r*.035,rotate:r?t[(i+1+r)%4]:0,duration:1},i))})});let e=function(e){m1(`[data-pixel]:not([data-count])`).forEach(e=>{e.matches(`.name, h2`)||f1(e)}),m1(`[data-count]`).forEach(t=>{let n=+t.dataset.count,r=!Number.isInteger(n),i=e=>t.dataset.format.replace(`#`,r?e.toLocaleString(`en`,{minimumFractionDigits:2,maximumFractionDigits:2}):String(Math.round(e)));if(f1(t,i(n)),e)return;let a={v:0};f1(t,i(0)),al.to(a,{v:n,duration:2.2,ease:`expo.out`,onUpdate:()=>{f1(t,i(a.v))},scrollTrigger:{trigger:t,start:`top 85%`}})});let t=m1(`.name > span`),n=t.flatMap(e=>f1(e));t.forEach(p1);let r=new Map(m1(`h2[data-pixel]`).map(e=>[e,f1(e)]));if(r.forEach((e,t)=>p1(t)),pg.print=+!!e,e)return;let i=__.create(`.intro`,{type:`lines`,mask:`lines`}),a=al.timeline({paused:!0}).to(pg,{print:1,duration:2.2,ease:`power2.out`},0).from(n.flatMap(e=>[...e.children]),{opacity:0,duration:.01,ease:`steps(1)`,stagger:{each:.0035,from:`random`}},.1).from(i.lines,{yPercent:105,duration:.9,ease:`power3.out`,stagger:.08},.7).from(`.sub`,{opacity:0,duration:1},1.1).from(`.bytes span`,{opacity:0,y:8,stagger:.08,duration:.5},.9),o={scramble:e=>{let t=r.get(e);t.forEach(e=>d1(e,`0`));let n={p:0};al.to(n,{p:1,duration:1.8,ease:`none`,scrollTrigger:{trigger:e,start:`top 85%`},onUpdate:()=>t.forEach((e,r)=>d1(e,n.p>=.3+.7*(r+1)/t.length?e.dataset.ch:Math.random()<.5?`0`:`1`))})},drop:e=>{al.from(r.get(e),{yPercent:-120,duration:1.1,ease:`bounce.out`,stagger:.12,scrollTrigger:{trigger:e,start:`top 82%`}})},queue:e=>{al.from(r.get(e),{x:e=>260+e*70,opacity:0,ease:`power2.out`,stagger:.04,scrollTrigger:{trigger:e,start:`top 98%`,end:`top 45%`,scrub:1}})},alarm:e=>{let t=r.get(e);al.timeline({scrollTrigger:{trigger:e,start:`top 80%`}}).from(t,{opacity:0,duration:.05,stagger:{each:.09,from:`random`},ease:`steps(1)`}).fromTo(t,{color:`var(--acc)`},{color:`var(--fg)`,duration:.9,stagger:.05}).to(e,{keyframes:{x:[0,-10,9,-6,4,0]},duration:.45,ease:`none`},.35)},focus:e=>{al.from(r.get(e),{filter:`blur(18px)`,scale:1.7,opacity:0,duration:1.4,ease:`power3.out`,stagger:{each:.1,from:`random`},scrollTrigger:{trigger:e,start:`top 80%`}})},wave:e=>{let t=__.create(e,{type:`chars`});al.from(t.chars,{rotateX:-100,yPercent:60,opacity:0,transformOrigin:`50% 100%`,stagger:.06,ease:`power2.out`,scrollTrigger:{trigger:e,start:`top 95%`,end:`top 50%`,scrub:1}})},rise:e=>{let t=__.create(e,{type:`words`,mask:`words`});al.from(t.words,{yPercent:110,duration:1,ease:`expo.out`,stagger:.08,scrollTrigger:{trigger:e,start:`top 80%`}})}};m1(`[data-fx]`).forEach(e=>o[e.dataset.fx](e)),m1(`.lede, .what`).forEach(e=>{let t=__.create(e,{type:`lines`,mask:`lines`});al.from(t.lines,{yPercent:105,duration:.9,ease:`power3.out`,stagger:.08,scrollTrigger:{trigger:e,start:`top 88%`}})}),m1(`.tools`).forEach(e=>{let t=e.textContent;e.textContent=t.replace(/\S/g,`·`),al.to(e,{scrambleText:{text:t,chars:`lowerCase`,speed:.8},duration:1.4,ease:`none`,scrollTrigger:{trigger:e,start:`top 90%`}})}),m1(`.copy > p:not(.what):not(.links), .copy .result`).forEach(e=>{al.from(e,{opacity:0,filter:`blur(6px)`,duration:1.2,ease:`power2.out`,scrollTrigger:{trigger:e,start:`top 90%`}})}),m1(`.project .art`).forEach(e=>{let t=e.querySelector(`canvas`);al.fromTo(t,{clipPath:`inset(50% 0 50% 0)`},{clipPath:`inset(0% 0 0% 0)`,duration:1.3,ease:`expo.inOut`,scrollTrigger:{trigger:e,start:`top 80%`}}),al.fromTo(e,{y:70},{y:-70,ease:`none`,scrollTrigger:{trigger:e.closest(`.project`),start:`top bottom`,end:`bottom top`,scrub:!0}})});let s=document.querySelector(`.depth ol`);al.fromTo(s,{"--fill":0},{"--fill":1,ease:`none`,scrollTrigger:{trigger:s,start:`top 75%`,end:`bottom 60%`,scrub:!0}}),m1(`.depth li`).forEach(e=>al.from(e,{x:-50,opacity:0,duration:.8,ease:`power3.out`,scrollTrigger:{trigger:e,start:`top 85%`}}));let c=__.create(`.kitchen p`,{type:`words`});al.from(c.words,{y:()=>20+Math.random()*30,opacity:0,filter:`blur(4px)`,duration:1.4,ease:`power2.out`,stagger:{each:.03,from:`random`},scrollTrigger:{trigger:`.kitchen`,start:`top 85%`}}),m1(`.reach a`).forEach(e=>{let t=al.quickTo(e,`x`,{duration:.5,ease:`power3`}),n=al.quickTo(e,`y`,{duration:.5,ease:`power3`});e.addEventListener(`pointermove`,r=>{let i=e.getBoundingClientRect();t((r.clientX-i.left-i.width/2)*.35),n((r.clientY-i.top-i.height/2)*.5)}),e.addEventListener(`pointerleave`,()=>{t(0),n(0)})});let l=document.querySelector(`.cursor`);if(matchMedia(`(pointer: fine)`).matches){let e=al.quickTo(l,`x`,{duration:.35,ease:`power3`}),t=al.quickTo(l,`y`,{duration:.35,ease:`power3`});addEventListener(`pointermove`,n=>{e(n.clientX),t(n.clientY);let r=n.target;l.classList.toggle(`big`,!!r.closest(`a`)),l.classList.toggle(`art`,!!r.closest(`canvas`))}),document.body.classList.add(`has-cursor`)}return()=>a.play()}(hO),t=function(e){let t=document.querySelectorAll(`.console .path`),n=document.querySelectorAll(`.console pre`),r={n:0},i=``,a=()=>{let e=i.slice(0,Math.round(r.n)).split(`
`).map(e=>{let t=e.search(/((?<!:)\/\/|^\s*#(?!include)|^\s*\/?\*\*?|^\s*\*)/),[n,r]=t>=0?[e.slice(0,t),e.slice(t)]:[e,``];return v1(n).replace(/('[^']*'?|"[^"]*"?|`[^`]*`?)/g,`<i>$1</i>`)+(r?`<em>${v1(r)}</em>`:``)}).map(e=>`<b>${e||` `}</b>`).join(``);n.forEach(t=>{t.innerHTML=e})};return n=>{let o=_1[n];o&&i!==o.code&&(i=o.code,t.forEach(e=>{e.textContent=o.path}),al.killTweensOf(r),r.n=0,e?(r.n=i.length,a()):al.to(r,{n:i.length,duration:Math.min(2.4,i.length/420),ease:`none`,onUpdate:a}))}}(hO);yh.create({trigger:`.contact-in`,start:`top 55%`,end:`bottom top`,onToggle:e=>document.body.toggleAttribute(`data-term`,e.isActive)});let n=document.querySelectorAll(`.tabs a`);document.querySelectorAll(`[data-theme]`).forEach(e=>{let r=e.dataset.theme;yh.create({trigger:e,start:`top 55%`,end:`bottom 55%`,onToggle:e=>{e.isActive&&(function(e){Object.assign(X,sg[e]),fg()}(r),t(r),n.forEach(e=>{let t=e.dataset.for===r;e.toggleAttribute(`aria-current`,t),t&&e.parentElement.scrollTo({left:e.offsetLeft-e.parentElement.offsetLeft-8,behavior:`smooth`})}))}})}),function(e){let t=[...document.querySelectorAll(`canvas[data-art]`)].map(e=>{let t={cv:e,c:e.getContext(`2d`),draw:xg[e.dataset.art](),th:sg[e.closest(`[data-theme]`).dataset.theme],w:0,h:0,dpr:1,p:0,on:!1,m:null};new ResizeObserver(()=>{t.dpr=Math.min(devicePixelRatio,2),t.w=e.clientWidth,t.h=e.clientHeight,e.width=t.w*t.dpr,e.height=t.h*t.dpr}).observe(e);let n=!!e.closest(`.gallery`);return yh.create({trigger:n?`#surface`:e.closest(`figure`),start:`top bottom`,end:`bottom top`,onUpdate:e=>{t.p=e.progress},onToggle:e=>{t.on=e.isActive}}),e.parentElement.addEventListener(`pointermove`,n=>{let r=e.getBoundingClientRect();t.m={x:n.clientX-r.left,y:n.clientY-r.top}}),e.parentElement.addEventListener(`pointerleave`,()=>{t.m=null}),t}),n=t.find(e=>e.cv.dataset.art===`hoistway`);n&&yh.create({trigger:n.cv,start:`top 85%`,end:`bottom 15%`,onUpdate:e=>{n.p=e.progress}}),al.ticker.add(n=>{for(let r of t)r.on&&r.w&&(Object.assign(X,r.th),r.c.setTransform(r.dpr,0,0,r.dpr,0,0),r.c.clearRect(0,0,r.w,r.h),r.draw(r.c,r.w,r.h,e?6:n,r.p,r.m))})}(hO),function(e){let t=document.querySelector(`.build`),n=t?.querySelector(`canvas`);if(!t||!n||e){t?.remove(),pg.board=1;return}let r=[...t.querySelectorAll(`.build-steps li`)],i=t.querySelector(`.build-read`),a,o=matchMedia(`(pointer: coarse)`).matches||innerWidth<760;try{a=new uD({canvas:n,antialias:!1,alpha:!0})}catch{t.remove(),pg.board=1;return}a.setPixelRatio(o?1:Math.min(devicePixelRatio,1.25)),a.toneMapping=4,a.toneMappingExposure=1.05,a.shadowMap.enabled=!0,a.shadowMap.type=o?1:2,a.localClippingEnabled=!0;let s=new tx;s.environment=new CS(a).fromScene(new dD,.04).texture,s.environmentIntensity=.55;let c=new m9(`#fff4e6`,2.6);c.position.set(2,4,1.5),c.castShadow=!0,c.shadow.mapSize.setScalar(o?512:1024),Object.assign(c.shadow.camera,{left:-2.5,right:2.5,top:2.5,bottom:-2.5,near:.5,far:10}),c.shadow.bias=-4e-4;let l=new m9(`#c8692f`,2.2);l.position.set(-3,1.2,-2.5);let u=new d9(`#ff9a4a`,0,.8);s.add(c,l,u);let d=new y8(pO,1,.05,40),f=new T8;f.scale.setScalar(gD),s.add(f);let p=(e,t={})=>new f7({color:e,roughness:.5,...t}),m=(e,t)=>{let n=mO((t,n)=>{let r=t.createImageData(n,n);for(let t=0;t<n;t++)for(let i=0;i<n;i++){let a=e===`speck`?150+(Math.random()-.5)*120:140+(dO(t*3.7)-.5)*70+(Math.random()-.5)*40,o=(t*n+i)*4;r.data[o]=r.data[o+1]=r.data[o+2]=a,r.data[o+3]=255}t.putImageData(r,0,0)},256);return n.colorSpace=``,n.wrapS=n.wrapT=C1,n.repeat.set(t,t),n},h=m(`speck`,6),g=m(`streak`,2),_=(e,t,n={})=>p(e,{metalness:1,roughness:t,roughnessMap:g,...n}),v=_(`#b8602c`,.42),y=new tb(`#8e8a83`),b=new tb(`#b8602c`),x=(e,t,n,r=Math.min(e,t,n)*.3)=>new hD(e,t,n,2,Math.min(r,e/2-1e-4,t/2-1e-4,n/2-1e-4)),S=(e,t,n,r,i=f)=>{let a=new a8(x(e,t,n),r);return a.castShadow=a.receiveShadow=!0,i.add(a),a},C=(e,t)=>{e.opacity=t,e.visible=t>.001,e.depthWrite=t>.5,e.transparent!==t<1&&(e.transparent=t<1,e.needsUpdate=!0)},w=p(`#ffffff`,{map:mO((e,t)=>{let n=t/(oO.x*2),r=oO.z*2*n;e.fillStyle=`#100d0d`,e.fillRect(0,0,t,t);let i=(e,i)=>[(e/gD+oO.x)*n,(i/gD+oO.z)*n/r*t];e.strokeStyle=e.fillStyle=`#d6d1c5`,e.lineWidth=4;let a=(a,o,s,c)=>{let[l,u]=i(a,o),d=(s/gD+.9)*n,f=d/r*t;e.strokeRect(l-d,u-f,d*2,f*2),e.beginPath(),e.moveTo(l-d-14,u-f-14),e.lineTo(l-d+16,u-f-14),e.lineTo(l-d-14,u-f+12),e.fill(),e.font=`600 46px "Martian Mono Variable", monospace`,e.fillText(c,l-d,u-f-26)};a(0,0,.9,`U1`),a(3.4,1.5,.5,`U2`),a(-3.3,2,.55,`U3`),a(2.6,-2.5,.4,`U4`),a(-2.8,-2.2,.32,`U5`);let[o,s]=i(0,-3.75);e.strokeRect(o-2.35/gD*n,s-.27/gD*n/r*t,4.7/gD*n,.54/gD*n/r*t),e.font=`500 40px "Martian Mono Variable", monospace`,e.fillText(`J1`,o-2.35/gD*n,s-.4/gD*n/r*t),e.fillText(`STACK-01  REV B`,i(-5.2,3.6)[0],i(-5.2,3.6)[1]),e.fillText(`BSA 2026`,i(3.6,3.6)[0],i(3.6,3.6)[1]);for(let[a,o]of[[5.35,3.75],[-5.35,3.75],[5.35,-3.75],[-5.35,-3.75]]){let[s,c]=i(a,o);e.fillStyle=`#9c5a2e`,e.beginPath(),e.ellipse(s,c,1.6*n,1.6*n/r*t,0,0,7),e.fill(),e.fillStyle=`#050404`,e.beginPath(),e.ellipse(s,c,.9*n,.9*n/r*t,0,0,7),e.fill()}},2048),roughness:.72,roughnessMap:h,clearcoat:.12,clearcoatRoughness:.5,envMapIntensity:.2,specularIntensity:.35}),T=new a8(x(oO.x*2,oO.t,oO.z*2,.4),w);T.receiveShadow=!0,f.add(T),T.position.y=-oO.t/2;let E=new hx(new Q(-1,0,0),0);w.clippingPlanes=[E];let D=new a8(new s8(.25,.05,oO.z*2),new ab({color:`#ff8a3d`}));D.position.y=.03,f.add(D);let O=new bx({color:`#c8692f`,transparent:!0}),k=new a5(new m5(new s8(oO.x*2,oO.t,oO.z*2)),O);T.add(k);let A=_(`#c0662f`,.3,{emissive:`#ff5a1a`,emissiveIntensity:0}),j=p(`#3b2117`,{metalness:.6,roughness:.4,clearcoat:.8,clearcoatRoughness:.3}),M=p(`#050404`,{roughness:.9}),N=p(`#8d8a85`,{roughness:.95,roughnessMap:h,metalness:.4}),P=[],F=_(`#c0662f`,.4),I=new T8;f.add(I);let L=(.74-wD/2-.3*(1-Math.cos(tO)))/Math.sin(tO),R=[];for(let e=0;e<4;e++)for(let t=0;t<3;t++){let n=(e+t/2)*Math.PI/2,r=Math.cos(n),i=Math.sin(n),a=[e===0||e===3?1:-1,e<2?1:-1],o=.045;R.push([a[0]*(wD/2-o)+r*o,a[1]*(TD/2-o)+i*o,r,i])}let z=new bb,ee=new Float32Array(726),B=new Float32Array(726);z.setAttribute(`position`,new lb(ee,3)),z.setAttribute(`normal`,new lb(B,3));{let e=[];for(let t=0;t<19;t++)for(let n=0;n<12;n++){let r=t*12+n,i=t*12+(n+1)%12,a=r+12,o=i+12;e.push(r,a,i,i,a,o)}for(let t=0;t<12;t++)e.push(240,t,(t+1)%12),e.push(241,228+(t+1)%12,228+t);for(let t=0;t<e.length;t+=3)[e[t+1],e[t+2]]=[e[t+2],e[t+1]];z.setIndex(e)}let V=-1,te=-1;function ne(e,t){if(e===V&&t===te)return;V=e,te=t;let n=[[ED,CD,0],[bD,CD,0]];for(let t=1;t<=8;t++){let r=-e*t/8;n.push([bD-.15*Math.sin(r),.65+.15*Math.cos(r),r])}let r=n[n.length-1],i=[r[0]+L*Math.cos(e),r[1]-L*Math.sin(e),-e];n.push(i);let a=[i[0]+.15*Math.sin(e),i[1]+.15*Math.cos(e)];for(let t=1;t<=8;t++){let r=-e+e*t/8;n.push([a[0]+.15*Math.sin(r),a[1]-.15*Math.cos(r),r])}let o=n[n.length-1];n.push([o[0]+t,o[1],0]),n.forEach(([e,t,n],r)=>{let i=-Math.sin(n),a=Math.cos(n);R.forEach(([n,o,s,c],l)=>{let u=(r*12+l)*3;ee[u]=e+i*n,ee[u+1]=t+a*n,ee[u+2]=o,B[u]=i*s,B[u+1]=a*s,B[u+2]=c})});let s=(e,[t,n,r],i)=>{ee.set([t,n,0],e*3),B.set([Math.cos(r)*i,Math.sin(r)*i,0],e*3)};s(240,n[0],-1),s(241,n[19],1),z.attributes.position.needsUpdate=!0,z.attributes.normal.needsUpdate=!0,z.computeBoundingSphere()}ne(0,1.2);for(let e=0;e<4;e++){let t=e*Math.PI/2,n=new Q(-Math.sin(t),0,Math.cos(t));for(let r=0;r<vD;r++){let i=(r-4)*_D,a=e*vD+r,o=new T8;o.position.copy(n.clone().multiplyScalar(i)),o.rotation.y=-t,f.add(o);let s=S(.95,.035,.45,A,o);s.position.set(4.03,.0175,0);let c=S(.85,.07,.38,N,o);c.position.set(4.05,.07,0);let l=new a8(new c7(1,16,10),N);l.position.set(3.85,.06,0),l.scale.set(.2,.1,.17),o.add(l);let u=2+dO(a*3.1)*7,d=Math.sign(i)||1,p=new a8(new s8(1,.03,.2).translate(.5,.015,0),j);p.position.x=4.5,p.userData.len=u*.45;let m=new a8(new s8(1,.03,.2).translate(.5,.015,0),j);m.position.set(4.5+u*.45,0,0),m.rotation.y=-d*Math.PI/4*(Math.abs(i)>.5),m.userData.len=u*.55;let h=new a8(new l5(.3,.3,.04,24),v);h.position.set(m.position.x+Math.cos(m.rotation.y)*m.userData.len,.02,-Math.sin(m.rotation.y)*m.userData.len);let g=new a8(new l5(.13,.13,.05,16),M);g.position.y=.002,h.add(g),o.add(p,m,h),P.push({m:s,tr:[p,m,h],a:dO(a*7.7),paste:c,heel:l});let _=new T8;_.position.copy(o.position),_.rotation.y=-t,I.add(_);let y=new a8(z,F);y.castShadow=y.receiveShadow=!0,y.frustumCulled=!1,_.add(y)}}let re=_(`#c0662f`,.4),ie=new T8;I.add(ie);for(let e=0;e<4;e++){let t=S(11.2,wD,.5,re,ie),n=e*Math.PI/2;t.position.set(Math.cos(n)*5.35,CD,Math.sin(n)*5.35),t.rotation.y=-n+Math.PI/2}let H=(e,t,n,r,i)=>{let a=S(t-e,wD,.35,n,r),o=(e+t)/2;a.position.set(Math.cos(i)*o,.7250000000000001,Math.sin(i)*o),a.rotation.y=-i};for(let e=0;e<4;e++){let t=Math.PI/4+e*Math.PI/2,n=3.45*Math.SQRT2;H(nO*Math.SQRT2,n,F,I,t),H(n,5.35*Math.SQRT2,re,ie,t)}let ae=S(nO*2,wD,nO*2,F,I);ae.position.y=.7999999999999999-wD/2;let oe=p(`#d9d6cf`,{metalness:.6,roughness:.55,roughnessMap:h}),U=new a8(new l5(1,1,.03,48),oe);U.position.y=.815,f.add(U);let se=p(`#ffffff`,{map:mO((e,t)=>{t/(rO*2),e.fillStyle=`#191c22`,e.fillRect(0,0,t,t);let n=(n,r,i,a,o)=>{let s=n*t,c=r*t,l=i*t,u=a*t;if(o===0){e.fillStyle=`#2a3340`,e.fillRect(s,c,l,u),e.fillStyle=`#56657a`;for(let t=c;t<c+u;t+=5)for(let n=s;n<s+l;n+=7)e.fillRect(n,t,4,2)}else if(o===1)for(let t=0;t<l*u/30;t++)e.fillStyle=`rgb(${50+dO(t*1.3+n)*40},${54+dO(t*2.1+r)*40},${64+dO(t*.7)*40})`,e.fillRect(s+dO(t*9.1+n*7)*l,c+dO(t*3.3+r*5)*u,2+dO(t)*6,2);else{e.strokeStyle=`#6f6a64`,e.lineWidth=3;for(let t=0;t<5;t++)e.strokeRect(s+t*8,c+t*8,l-t*16,u-t*16)}e.strokeStyle=`rgba(160,170,180,.35)`,e.lineWidth=2,e.strokeRect(s,c,l,u)};n(.12,.12,.34,.3,0),n(.12,.46,.34,.16,0),n(.5,.12,.38,.5,1),n(.12,.66,.5,.22,1),n(.66,.66,.22,.22,2),e.strokeStyle=`#8b8781`,e.lineWidth=6,e.strokeRect(10,10,t-20,t-20),e.lineWidth=2,e.strokeRect(24,24,t-48,t-48)},1024),metalness:.5,roughness:.22,iridescence:.6,iridescenceIOR:1.6,iridescenceThicknessRange:[200,600]}),W=new a8(x(rO*2,iO,rO*2,.02),se);W.castShadow=W.receiveShadow=!0,f.add(W),W.position.y=.955;let ce=sO.map((e,t)=>{let n=function(e){return mO((t,n)=>{if(e===0){t.fillStyle=`#2a2d33`,t.fillRect(0,0,n,n),t.strokeStyle=`rgba(255,255,255,.07)`;for(let e=0;e<=16;e++)t.beginPath(),t.moveTo(e*n/16,0),t.lineTo(e*n/16,n),t.moveTo(0,e*n/16),t.lineTo(n,e*n/16),t.stroke();return}if(e===1){t.fillStyle=`#d8d2c4`;for(let e=0;e<64;e++)for(let n=0;n<64;n++)dO(n*7.3+e*91.1)>.35&&t.fillRect(n*8+1,e*8+2,3+dO(n+e*3)*4,3);return}let r=e-2,i=6+r*5,a=2+r*1.6;t.fillStyle=`#fff`;for(let e=0;e*i<n;e++)for(let o=0;o<n;){let n=30+dO(e*13+o+r*7)*200,s=6+dO(e+o*3+r)*30;r%2?t.fillRect(e*i,o,a,n):t.fillRect(o,e*i,n,a),o+=n+s}},512)}(t),r=new f7(t===0?{map:n,roughness:.3,metalness:.4,iridescence:.8,side:2,transparent:!0}:{color:t===1?`#b8746a`:t%2?`#c0662f`:`#d0cdc6`,alphaMap:n,alphaTest:.3,metalness:1,roughness:.35,roughnessMap:g,side:2,transparent:!0}),i=new a8(new s7(rO*2,rO*2),r);i.rotation.x=-Math.PI/2,i.castShadow=!0,f.add(i);let a=new a5(new m5(i.geometry),new bx({color:`#f1eee6`,transparent:!0}));return i.add(a),{pl:i,m:r,ed:a}}),G=_(`#d6d3cc`,.3),le=[],K=_(`#e0a93b`,.22),ue=[],de=new c7(.06,16,10);for(let e=0;e<4;e++){let t=e*Math.PI/2,n=new Q(Math.cos(t),0,Math.sin(t)),r=new Q(-Math.sin(t),0,Math.cos(t));for(let e=0;e<vD;e++){let i=(e-4)*_D,a=(e-4)*.36,o=n.clone().multiplyScalar(aO).add(r.clone().multiplyScalar(a)).setY(1.09),s=n.clone().multiplyScalar(2.68).add(r.clone().multiplyScalar(i)).setY(.875),c=S(.2,.02,.2,G);c.position.copy(o),c.rotation.y=-t,le.push(c);let l=new C5([o,o.clone().setY(1.3900000000000001),o.clone().lerp(s,.55).setY(1.33),s]),u=new l7(l,40,.028,6),d=new a8(u,K);d.castShadow=!0,f.add(d);let p=new a8(de,K);p.position.copy(o).setY(1.12),p.scale.set(1,.7,1),f.add(p);let m=new a8(de,K);m.position.copy(s),m.scale.set(1.5,.35,1.5),f.add(m),ue.push({mesh:d,curve:l,count:u.index.count,ball:p,stitch:m})}}let fe=p(`#141213`,{roughness:.6,roughnessMap:h,bumpMap:h,bumpScale:.4,transparent:!0}),q=new a8(x(bD*2,1.4,bD*2,.14).translate(0,.7,0),fe);q.position.y=xD,q.castShadow=q.receiveShadow=!0,f.add(q);let pe=new a5(new m5(new s8(bD*2,1.4,bD*2).translate(0,.7,0)),new bx({color:`#c8692f`,transparent:!0}));q.add(pe);let me=p(`#0b0a0a`,{roughness:.15,transparent:!0,alphaMap:mO((e,t)=>{e.fillStyle=`#000`,e.fillRect(0,0,t,t),e.fillStyle=`#fff`;let n=(n,r,i)=>{e.beginPath(),e.arc(n*t,r*t,i*t,0,7),e.fill()};n(.13,.87,.05),n(.84,.16,.09),n(.84,.84,.09)},256)}),he=new a8(new s7(bD*2-.3,bD*2-.3),me);he.rotation.x=-Math.PI/2,he.position.y=1.502,f.add(he);let ge=new hx(new Q(-1,0,0),0),_e=new d7({map:mO(e=>{e.fillStyle=`#9a958c`,e.textAlign=`left`,e.textBaseline=`alphabetic`,e.font=`600 120px "Martian Mono Variable", monospace`,e.fillText(`BSA`,70,250),e.font=`500 38px "Martian Mono Variable", monospace`,e.fillText(`STK-36  0.8P`,74,330),e.fillText(`BLR 2629`,74,380)}),transparent:!0,roughness:.85,clippingPlanes:[ge]}),ve=new a8(new s7(bD*1.8,bD*1.8),_e);ve.rotation.x=-Math.PI/2,ve.position.y=1.505,f.add(ve);let ye=new a8(new l5(.025,.025,30,8).translate(0,15,0),new ab({color:`#ffb070`,transparent:!0,opacity:.85}));f.add(ye);let be=new o4(1,1,o?{samples:2}:{type:f0,samples:4});be.depthTexture=new s5(1,1);let xe=new m8({uniforms:{tC:{value:be.texture},tD:{value:be.depthTexture},uFocus:{value:1},uK:{value:0},uNear:{value:.05},uFar:{value:40},uTexel:{value:new Z}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform sampler2D tC, tD; uniform float uFocus, uK, uNear, uFar; uniform vec2 uTexel; varying vec2 vUv;
      float lin(float d){ return uNear * uFar / (uFar - d * (uFar - uNear)); }
      float coc(float d){ return d >= 1. ? 0. : clamp(uK * abs(1. - uFocus / lin(d)), 0., 9.); }
      void main(){
        vec4 c = texture2D(tC, vUv); float d0 = texture2D(tD, vUv).r, cc = coc(d0), z0 = lin(d0), tot = 1., r = .5;
        for (int i = 0; i < 40; i++) {
          if (r >= 9.) break;
          float ang = float(i) * 2.39996;
          vec2 tc = vUv + vec2(cos(ang), sin(ang)) * uTexel * r;
          vec4 s = texture2D(tC, tc); float sd = texture2D(tD, tc).r, sc = coc(sd);
          if (lin(sd) > z0) sc = min(sc, cc * 2.);
          c += mix(c / tot, s, smoothstep(r - .5, r + .5, sc)); tot += 1.; r += 1.4 / r;
        }
        c /= tot;
        float a = c.a;
        gl_FragColor = vec4(c.rgb / max(a, 1e-4), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * a, a);
      }`,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!0}),Se=new tx,Ce=new a8(new s7(2,2),xe);Ce.frustumCulled=!1,Se.add(Ce);let we=new m8({uniforms:{uD:{value:0},uDpr:{value:1},uRes:{value:new Z}},vertexShader:`void main(){ gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform float uD, uDpr; uniform vec2 uRes;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        const vec2 G = vec2(8., 12.);
        vec2 gid = floor(gl_FragCoord.xy / uDpr / G);
        float key = .25 * h(gid + 77.) + .75 * clamp(length((gid + .5) * G - uRes * vec2(.64, .5)) / (.75 * uRes.y), 0., 1.);
        if (key >= uD * 1.001) discard;
        gl_FragColor = vec4(0.);
      }`,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:200,blendDst:200,blendSrcAlpha:200,blendDstAlpha:200}),Te=new tx,Ee=new h8,et=new a8(new s7(2,2),we);et.frustumCulled=!1,Te.add(et);let tt=e=>lO(.91,.995,e),J=f2.lerp,nt=new Q,rt=0,it=()=>{let e=innerWidth,t=innerHeight;a.setSize(e,t,!1);let n=a.getPixelRatio();be.setSize(Math.round(e*n),Math.round(t*n)),xe.uniforms.uTexel.value.set(1/(e*n),1/(t*n)),rt=e>=1280?400:0};it(),addEventListener(`resize`,it);let at=0,ot=0,st=0;yh.create({trigger:t,start:`top top`,end:`bottom bottom`,onUpdate:e=>{ot=e.progress},onRefresh:e=>{ot=at=e.progress}});function ct(e,t){C(O,lO(0,.015,e));let n=lO(.005,.06,e),o=J(-oO.x-1,oO.x+1,n)*gD;E.constant=o,T.visible=n>0,D.visible=n>0&&n<1,D.position.x=o/gD,P.forEach(({m:t,tr:n,a:r,paste:i,heel:a})=>{let o=lO(.04+r*.03,.07+r*.03,e);t.scale.set(1,Math.max(o,.001),1),t.visible=o>0;let s=lO(.06+r*.02,.1,e);n[0].scale.x=Math.max(n[0].userData.len*cO(s*2),.001),n[0].visible=s>0,n[1].scale.x=Math.max(n[1].userData.len*cO(s*2-1),.001),n[1].visible=s>.5,n[2].visible=s>=1;let c=lO(.085+r*.01,.1,e),l=lO(.87,.9,e);i.visible=a.visible=c>0,i.scale.set(J(1,1.06,l),Math.max(c,.001)*J(1,.75,l),J(1,1.12,l)),i.position.y=.035+.035*i.scale.y,a.scale.set(.2,.1,.17).multiplyScalar(Math.max(l,.001)),a.visible=l>0}),N.color.set(`#8d8a85`).lerp(y,lO(.87,.9,e)),N.roughness=J(.95,.18,lO(.87,.9,e)),N.metalness=J(.4,1,lO(.87,.9,e));let s=uO(lO(.1,.18,e));I.position.y=(1-s)*9,I.rotation.y=(1-s)*.5,I.visible=e>.1;let c=uO(lO(.2,.26,e));U.scale.set(Math.max(c*1.7,.001),1,Math.max(c*1.7,.001)),U.visible=c>0;let l=lO(.4,.45,e),f=.62*(1-l),p=cO((e-.31)/.09),m=e>.31&&e<.41?Math.min(7,Math.floor(p*8)):-1;ce.forEach(({pl:t,m:n,ed:r},i)=>{let a=uO(lO(.27+i*.01,.3+i*.01,e));t.position.y=(i===0?1.082:1.09+i*.002)+i*f+(1-a)*6;let o=a*(1-lO(.43,.46,e));C(n,o),t.visible=o>.001,r.material.opacity=(i===m?.9:.18)*a*(1-l),r.material.color.set(i===m?`#c8692f`:`#f1eee6`)}),W.visible=e>.43,le.forEach(t=>{t.visible=e>.44});let h=cO((e-.46)/.11)*yD;ue.forEach((e,t)=>{let n=cO(h-t);e.mesh.visible=n>0,e.mesh.geometry.setDrawRange(0,Math.floor(n*e.count/6)*6),e.ball.visible=n>0,e.stitch.visible=n>=1});let g=lO(.58,.67,e);q.scale.y=Math.max(g,.001),q.visible=g>0,C(fe,g>0?J(.28,1,lO(.65,.7,e)):0),pe.material.opacity=g*(1-lO(.68,.72,e))*.9;let _=lO(.7,.73,e);ie.position.y=-_*3,C(re,1-_),ie.visible=_<1,F.color.copy(b).lerp(y,lO(.7,.74,e)),F.roughness=J(.4,.5,_);let v=lO(.73,.8,e)*tO;ne(v,eO+.6*(1-_)),he.visible=e>.69;let x=lO(.8,.86,e),S=J(-3.15,bD*.9,x);ge.constant=S*gD,ve.visible=e>.8;let w=e>.8&&e<.86;ye.visible=w,ye.position.set(S,SD,Math.sin(t*40)*1.2),u.intensity=w?.6:0,u.position.copy(ye.position).multiplyScalar(gD).setY(1.8*gD);let k=lO(.86,.88,e)*(1-lO(.89,.91,e));A.emissiveIntensity=k*1.4,A.color.copy(b).lerp(y,lO(.88,.9,e));let j=0;for(;j<fO.length-2&&e>fO[j+1][0];)j++;let M=fO[Math.max(j-1,0)],L=fO[j],R=fO[j+1],z=fO[Math.min(j+2,fO.length-1)],ee=cO((e-L[0])/(R[0]-L[0])),B=e=>{let t=M[e],n=L[e],r=R[e],i=z[e];return .5*(2*n+(r-t)*ee+(2*t-5*n+4*r-i)*ee*ee+(3*n-t-3*r+i)*ee*ee*ee)},V=B(1),te=B(2),H=B(3),ae=B(4),oe=innerWidth,se=innerHeight,G=cO(pg.mx/oe)-.5,K=cO(pg.my/se)-.5,de=lO(.86,.91,e),me=Math.sin(t*.11)*.4+G*.35-Math.PI*2,_e=.62+K*.12;V=J(V+G*.3,me,de),te=J(te+K*.1,_e,de),H=J(H,7,uO(de)),ae=J(ae,0,de);let be=nt.set(Math.cos(te)*Math.sin(V),-Math.sin(te),Math.cos(te)*Math.cos(V));d.position.set(-be.x*H,ae-be.y*H,-be.z*H),d.up.set(0,1,0),d.lookAt(0,ae,0),d.rotateZ(Math.PI*lO(.86,.91,e));let Se=J(.54*(oe-rt)/oe,.64,de);d.aspect=2*Se*oe/se,d.setViewOffset(2*Se*oe,se,0,0,oe,se),d.updateProjectionMatrix(),xe.uniforms.uFocus.value=H,xe.uniforms.uK.value=9*(1-de),we.uniforms.uD.value=tt(e),we.uniforms.uDpr.value=a.getPixelRatio(),we.uniforms.uRes.value.set(oe,se);let Ce=[.1,.2,.27,.45,.58,.7,.8,.87,1.01].findIndex(t=>e<t);r.forEach((t,n)=>t.classList.toggle(`on`,n===Ce&&e>.02&&e<.91)),i.style.opacity=e>.02&&e<.91?`1`:`0`,i.textContent=[`pads ${Math.round(lO(.04,.1,e)*yD)}/${yD}`,`${yD} leads, ${_D} mm pitch`,`epoxy ${(c*3.4).toFixed(1)} mm`,m>=0?`layer ${m+1}/8: ${sO[m]}`:l>0?`stack ${(iO*1e3+12*(1-l)).toFixed(0)} µm`:`layers 8`,`wires ${Math.min(yD,Math.floor(h))}/${yD}`,`fill ${Math.round(g*100)}%`,`bend ${Math.round(v*180/Math.PI)}°`,`laser ${Math.round(x*100)}%`,`${Math.round(J(25,245,lO(.86,.88,e))-220*lO(.89,.92,e))} °C`][Math.max(Ce,0)]??``}let lt={x:-1.2,z:3.2},ut=new a8(new s7(30,30),new u7({opacity:.6}));ut.rotation.x=-Math.PI/2,ut.position.y=.01,ut.receiveShadow=!0,ut.visible=!1,f.add(ut);let dt=new Set([I,q,he,ve,ut,W,U,...le,...ue.flatMap(e=>[e.mesh,e.ball,e.stitch])]),ft=n.parentElement,pt=!1,mt=e=>{e!==pt&&(pt=e,e?document.getElementById(`bg`).after(n):ft.prepend(n),n.classList.toggle(`hero3d`,e),n.style.opacity=``)};al.ticker.add(e=>{let r=Math.min(.1,e-st);st=e,at+=(ot-at)*(1-Math.exp(-r*9)),Math.abs(ot-at)<1e-5&&(at=ot),pg.board=tt(at);let i=t.getBoundingClientRect();if(i.top>innerHeight||i.bottom<0){let t=lO(0,1,pg.dive),r=pg.print*(1-lO(.72,.97,t));if(r<=.001){pt&&(n.style.opacity=`0`);return}mt(!0),n.style.opacity=String(r),function(e,t){ct(.905,e);let n=innerWidth,r=innerHeight,i=pg.mx<-1e3?0:cO(pg.mx/n)-.5,o=pg.my<-1e3?0:cO(pg.my/r)-.5,l=1-t,u=(i*.35+Math.sin(e*.13)*.06)*l,p=J(1.7,.55,t),m=J(0,lt.z,t),h=Math.atan2(p,Math.max(lt.z-m,1e-4))+o*.1*l;f.scale.set(-.252,gD*1.12,gD*1.12),f.rotation.y=Math.PI,a.toneMappingExposure=.75,c.intensity=1.5,s.environmentIntensity=.18,d.position.set(0,p,m-lt.z);let g=nt.set(Math.cos(h)*Math.sin(u),-Math.sin(h),Math.cos(h)*Math.cos(u));d.up.set(0,1,0),d.lookAt(d.position.x+g.x,d.position.y+g.y,d.position.z+g.z);let _=1-J(.64,.5,t);d.fov=2*Math.atan(.52/mg())*180/Math.PI,d.aspect=_*n/(.52*r),d.setViewOffset(2*_*n,1.04*r,0,0,n,r),d.updateProjectionMatrix();let v=1-lO(.08,.66,t),y=1-lO(.06,.32,t);C(fe,v),fe.depthWrite=v>=1,_e.opacity=y,me.opacity=y,pe.material.opacity=.8*lO(.06,.3,t)*(1-lO(.5,.74,t));let b=.955*gD*1.12;xe.uniforms.uFocus.value=Math.max(p-J(b,SD*gD*1.12,v**6),.05),xe.uniforms.uK.value=3*lO(.1,.4,t)*(1-lO(.7,.95,t)),we.uniforms.uD.value=0}(e,t),f.children.forEach(e=>{e.userData.v=e.visible,e.visible=e.visible&&dt.has(e)}),ut.visible=!0,a.autoClear=!0,a.setRenderTarget(be),a.render(s,d),a.setRenderTarget(null),a.render(Se,Ee),f.children.forEach(e=>{e.visible=e.userData.v}),ut.visible=!1}else mt(!1),f.scale.setScalar(gD),f.rotation.y=0,d.fov=pO,a.toneMappingExposure=1.05,c.intensity=2.6,s.environmentIntensity=.55,_e.opacity=1,me.opacity=1,ct(at,e),a.autoClear=!0,a.setRenderTarget(be),a.render(s,d),a.setRenderTarget(null),a.render(Se,Ee),a.autoClear=!1,a.render(Te,Ee)})}(hO),function(e){let t=document.documentElement,n=document.querySelector(`.board`),r=document.querySelector(`#trace`),i=r.querySelector(`.ghost`),a=r.querySelector(`.live`),o=r.querySelector(`.head`),s=r.querySelector(`.pads`),c=[],l=[],u=[];function d(){let e=n.getBoundingClientRect().top+scrollY,t=n.offsetHeight,o=innerWidth<760?[14,30]:[44,76],d=[...document.querySelectorAll(`[data-pad]`)].map(t=>{let n=t.getBoundingClientRect();return n.top+scrollY-e+Math.min(n.height/2,24)});c=[[o[0],innerHeight*.35]],d.forEach((e,t)=>{let n=o[t%2],[r,i]=c[c.length-1];if(n!==r){let t=Math.abs(n-r),a=Math.max(i+8,e-70-t);c.push([r,a],[n,a+t])}c.push([n,Math.max(e,c[c.length-1][1])])}),c.push([c[c.length-1][0],t-40]),l=[0];for(let e=1;e<c.length;e++)l.push(l[e-1]+Math.hypot(c[e][0]-c[e-1][0],c[e][1]-c[e-1][1]));let p=`M`+c.map(e=>e.join(` `)).join(` L`);r.setAttribute(`height`,String(t)),i.setAttribute(`d`,p),a.setAttribute(`d`,p),a.style.strokeDasharray=`${l[l.length-1]}`,s.replaceChildren(),u=d.map((e,t)=>{let n=document.createElementNS(`http://www.w3.org/2000/svg`,`circle`);return n.setAttribute(`cx`,String(o[t%2])),n.setAttribute(`cy`,String(Math.max(e,0))),n.setAttribute(`r`,`5.5`),s.append(n),{y:e,el:n}}),f()}function f(){if(!c.length)return;let e=scrollY+innerHeight>=t.scrollHeight-2?1/0:scrollY+innerHeight*.6-(n.getBoundingClientRect().top+scrollY),r=l[l.length-1],i=c[c.length-1];for(let t=1;t<c.length;t++){let[n,a]=c[t-1],[o,s]=c[t];if(e<=s){let c=s===a?1:Math.max(0,(e-a)/(s-a));r=l[t-1]+(l[t]-l[t-1])*c,i=[n+(o-n)*c,a+(s-a)*c];break}}a.style.strokeDashoffset=String(l[l.length-1]-r),o.setAttribute(`cx`,String(i[0])),o.setAttribute(`cy`,String(i[1])),u.forEach(t=>t.el.classList.toggle(`lit`,t.y<=e))}e.on(`scroll`,f),yh.addEventListener(`refresh`,d),d()}(_O),yh.refresh(),_O.stop(),gO.progress(.85),gO.finish(()=>{_O.start(),e?.()})});