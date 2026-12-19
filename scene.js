const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
const pauseButton=document.querySelector('#pause');
let running=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let yaw=.22, pitch=.42, drag=null, visible=true;
const {sin,cos,PI}=Math;
// Extrusion du symbole pi, avec projection orthographique.
function draw(){
 const w=canvas.width, k=w/800;
 ctx.setTransform(k,0,0,k,w/2,w*.46);
 ctx.clearRect(-410,-410,820,860);
 const a=yaw+.36*sin(phase), b=.22+.09*cos(phase);
 const c=cos(a), t=sin(a);
 ctx.rotate(-.085);
 for(let i=0;i<=64;i++){
   const z=(i-32)*1.6*Math.sign(c||1);
   ctx.save();
   ctx.transform(c,-t*sin(b),0,cos(b),z*t,-z*c*sin(b));
   ctx.beginPath();
   ctx.moveTo(-291,-100);
   ctx.bezierCurveTo(-270,-203,-210,-244,-115,-244);
   ctx.lineTo(284,-244);
   ctx.lineTo(263,-140);
   ctx.lineTo(168,-140);
   ctx.bezierCurveTo(133,114,137,193,279,105);
   ctx.bezierCurveTo(267,268,63,308,46,149);
   ctx.bezierCurveTo(38,70,62,-55,74,-140);
   ctx.lineTo(-56,-140);
   ctx.bezierCurveTo(-70,24,-95,259,-201,250);
   ctx.bezierCurveTo(-271,244,-262,170,-222,121);
   ctx.bezierCurveTo(-173,61,-158,-38,-147,-140);
   ctx.bezierCurveTo(-211,-144,-233,-115,-267,-83);
   ctx.closePath();
   const g=ctx.createLinearGradient(-190,-260,180,255);
   const colors=i===64?['#ffffff','#d4c2ff','#956aff','#6333d6','#d8bcff']:['#432091','#9062fa','#31146f','#190d48','#7550d6'];
   colors.forEach((v,j)=>g.addColorStop(j/4,v));
   ctx.fillStyle=g;ctx.fill();
   ctx.lineWidth=i===64?3:2;
   ctx.strokeStyle=i===64?'#e4d7ff':i%5===0?'#ab88ff':g;
   ctx.stroke();ctx.restore();
 }
}
let phase=0;
function resize(){
 canvas.width=canvas.height=Math.min(1350,Math.round(canvas.clientWidth*devicePixelRatio));
 draw();
}
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(canvas);
function update(){
 pauseButton.innerHTML=icon(running?'pause':'play');
 pauseButton.setAttribute('aria-label',running?'Pause':'Animer');
}
pauseButton.onclick=()=>{running=!running;update()};
canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(drag!==null){yaw+=(e.clientX-drag)*.012;drag=e.clientX;draw()}};
canvas.onlostpointercapture=()=>drag=null;
canvas.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){yaw+=e.key==='ArrowLeft'?-.15:.15;draw()}
};
let last=0;
function frame(now){
 if(running&&visible&&drag===null&&now-last>32){
   phase+=Math.min(now-last,50)*.00085;
   last=now;draw();
 }
 requestAnimationFrame(frame);
}
resize();update();requestAnimationFrame(frame);
