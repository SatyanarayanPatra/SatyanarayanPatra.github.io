const c=document.querySelector('canvas').getContext('2d'),button=document.querySelector('button'),{sin,cos,PI}=Math
let angle=.38,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=0
function draw(){
c.clearRect(0,0,1100,1000)
function point(t){
let x=sin(t)+2*sin(2*t),y=cos(t)-2*cos(2*t),z=-1.36*sin(3*t),a=.32*sin(angle),b=.39
let v=y*cos(a)-z*sin(a)
return [550+124*(x*cos(b)-v*sin(b)),510+124*(v*cos(b)+x*sin(b)),137*(y*sin(a)+z*cos(a))]
}
c.strokeStyle='#aaa';c.lineWidth=1.5
for(let x of [65,1035])for(let y of [67,930]){c.beginPath();c.moveTo(x-9,y);c.lineTo(x+9,y);c.moveTo(x,y-9);c.lineTo(x,y+9);c.stroke()}
c.strokeStyle='#ff5823';c.lineWidth=2;c.beginPath();c.ellipse(550,495,545,213,-.54,0,2*PI);c.stroke()
let rings=[]
for(let i=0;i<390;i++){
let t=i*2*PI/390,[x,y,z]=point(t),[u,v,w]=point(t+.0001)
rings.push({x,y,z,r:Math.atan2(v-y,u-x),k:Math.abs(w-z)/Math.hypot(u-x,v-y,w-z)})}
c.strokeStyle='#181816';c.lineWidth=2.3;c.fillStyle='#f9f9f6'
for(let {x,y,r,k} of rings.sort((a,b)=>a.z-b.z)){
c.beginPath();c.ellipse(x,y,104*k,104,r,0,PI*2);c.fill();c.stroke()}
c.fillStyle='#ff5523';c.beginPath();c.arc(550+545*cos(-.54),495+545*sin(-.54),13,0,7);c.fill()
}
function frame(t){if(!playing)return;if(t-last>48){angle+=.012;draw();last=t}requestAnimationFrame(frame)}
function sync(){button.textContent=playing?'II':'>';button.setAttribute('aria-label',playing?'Pause rotation':'Start rotation');if(playing)requestAnimationFrame(frame)}
button.onclick=()=>{playing=!playing;sync()};draw();sync()
