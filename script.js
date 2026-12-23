const c=document.getElementById('art'),x=c.getContext('2d');let pts=[],paused=false,mouse={x:-999,y:-999};
const THEMES={silver:['#e8eef4','147,165,184'],gold:['#f0c75e','240,199,94'],cyan:['#57c8dc','87,200,220'],violet:['#b79ced','183,156,237']};
function seed(){const n=+document.getElementById('count').value;pts=Array.from({length:n},()=>({x:Math.random()*900,y:Math.random()*520,vx:(Math.random()-.5),vy:(Math.random()-.5),r:1+Math.random()*2.2}))}
function frame(){const link=+document.getElementById('link').value,sp=+document.getElementById('speed').value/5;
const[dot,line]=THEMES[document.getElementById('theme').value];
x.fillStyle='#05070a';x.fillRect(0,0,900,520);
if(!paused)pts.forEach(p=>{p.x+=p.vx*sp;p.y+=p.vy*sp;const dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.hypot(dx,dy);
if(d<160&&d>1){p.x+=dx/d*0.6;p.y+=dy/d*0.6}
if(p.x<0||p.x>900)p.vx*=-1;if(p.y<0||p.y>520)p.vy*=-1;p.x=Math.max(0,Math.min(900,p.x));p.y=Math.max(0,Math.min(520,p.y))});
for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
if(d<link){x.strokeStyle='rgba('+line+','+(1-d/link)*0.55+')';x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
pts.forEach(p=>{x.fillStyle=dot;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});
requestAnimationFrame(frame)}
['count','link','speed'].forEach(id=>document.getElementById(id).oninput=e=>{document.getElementById(id+'v').textContent=e.target.value;if(id==='count')seed()});
document.getElementById('shuffle').onclick=seed;
document.getElementById('pause').onclick=e=>{paused=!paused;e.target.textContent=paused?'Resume':'Pause'};
document.getElementById('download').onclick=()=>{const a=document.createElement('a');a.download='era-constellation.png';a.href=c.toDataURL('image/png');a.click()};
c.onpointermove=e=>{const r=c.getBoundingClientRect();mouse.x=(e.clientX-r.left)/r.width*900;mouse.y=(e.clientY-r.top)/r.height*520};
c.onpointerleave=()=>{mouse.x=-999;mouse.y=-999};seed();frame();
