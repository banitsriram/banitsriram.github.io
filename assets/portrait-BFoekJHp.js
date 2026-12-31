import{D as e,F as t,P,a,j,m,n}from"./three.module-C8VQNckx.js";import{i}from"./index-BNKAvbnI.js";var c=`
attribute vec3 color;
attribute float seed;
uniform float uT, uA, uSize;
varying vec3 vC;
varying float vA;
void main(){
  // assembling: the points gather out of a loose cloud far behind the figure, the head first
  float k = clamp(uA * 1.7 - fract(seed) * .35 - (.5 - position.y) * .35, 0., 1.);
  float e = 1. - pow(1. - k, 3.);
  vec3 far = vec3(position.xy * 1.4 + vec2(sin(seed * 91.), cos(seed * 57.)) * .25, -1.5 - fract(seed * 13.) * 2.);
  vec3 p = mix(far, position, e);
  // hovering: every point drifts on its own, less than the gap to its neighbour
  vec3 w = vec3(sin(uT * .9 + seed * 40.), sin(uT * .7 + seed * 63.), sin(uT * .8 + seed * 27.));
  p += .0004 * w;
  // dust: copies of a few points in every hundred float further out round the figure (seed >= 1 marks them)
  float loose = step(1., seed);
  p += loose * (.012 + .02 * fract(seed * 3.7)) * vec3(w.x, w.y * .6, abs(w.z) + .4);
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = ceil(uSize / -mv.z);   // a point under 2px rounds down to 1 and leaves a hole; round up instead
  // the black shirt would vanish on the dark ground: lift the shadows a little, keep the colours
  vC = mix(vec3(.07), vec3(1.), pow(color, vec3(.82)));
  vA = e * smoothstep(-.5, -.4, position.y);   // the photo ends at his hips: fade out rather than cut
}`,l=`
varying vec3 vC;
varying float vA;
void main(){ gl_FragColor = vec4(vC, vA); }`;async function u(u,d,f){let p=e=>new Promise((t,P)=>{let a=new Image;a.onerror=P,a.onload=()=>{let e=document.createElement(`canvas`);e.width=a.width,e.height=a.height;let P=e.getContext(`2d`,{willReadFrequently:!0});P.drawImage(a,0,0),t(P.getImageData(0,0,a.width,a.height))},a.src=`/portrait/`+e}),[r,h]=await Promise.all([p(`color.jpg`),p(`depth.png`)]),g=r.width,_=r.height,v=matchMedia(`(pointer: coarse)`).matches||innerWidth<760?2:1,y=[],b=[],x=[];for(let e=0;e<_;e+=v)for(let t=0;t<g;t+=v){let P=(e*g+t)*4,a=h.data[P];if(!a)continue;let j=r.data[P]/255,m=r.data[P+1]/255,n=r.data[P+2]/255,i=.3*j+.59*m+.11*n;y.push((t-g/2)/_,.5-e/_,(a/255-.55)*.3+(i-.3)*.012),b.push(j,m,n),x.push(Math.random()),Math.random()<.03&&(y.push(...y.slice(-3)),b.push(j,m,n),x.push(1+Math.random()))}let S=new a;S.setAttribute(`position`,new m(y,3)),S.setAttribute(`color`,new m(b,3)),S.setAttribute(`seed`,new m(x,1));let C={uT:{value:0},uA:{value:+!!f},uSize:{value:1}},w=new j(S,new t({vertexShader:c,fragmentShader:l,uniforms:C,transparent:!0,depthWrite:!1})),T=new P;T.add(w);let E=new e(24,1,.1,20);E.position.z=2.5;let D=new n({alpha:!0,antialias:!1,powerPreference:`high-performance`});D.setPixelRatio(Math.min(devicePixelRatio,2)),u.append(D.domElement);let O=()=>{let e=u.clientWidth,t=u.clientHeight;if(!e||!t)return;D.setSize(e,t,!1),E.aspect=e/t,E.updateProjectionMatrix();let P=t*D.getPixelRatio()/(2*Math.tan(E.fov*Math.PI/360));C.uSize.value=v/_*P*1.15};new ResizeObserver(O).observe(u),O();let k=0,A=0,s=0,M=0,N=i.ticker.time,o=!1;return addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(o=!0,k=e.clientX/innerWidth*2-1,A=e.clientY/innerHeight*2-1)}),i.ticker.add(e=>{let t=Math.min(.1,e-N);if(N=e,!d.open)return;let P=f?0:o?k*.42:Math.sin(e*.4)*.18,a=f||!o?0:A*.16,j=1-Math.exp(-t*4);s+=(P-s)*j,M+=(a-M)*j,w.rotation.set(M,s,0),C.uT.value=f?0:e,D.render(T,E)}),{play(){f||i.fromTo(C.uA,{value:0},{value:1,duration:2.2,ease:`none`})}}}export{u as mountPortrait};