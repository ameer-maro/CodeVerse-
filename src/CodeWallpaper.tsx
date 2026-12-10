import { useEffect, useRef } from 'react';

type Fragment={x:number;y:number;layer:number;text:string;phase:number};
type Pulse={x:number;y:number;born:number;power:number};
type Spark={x:number;y:number;vx:number;vy:number;born:number;life:number};
type Trace={x:number;y:number;born:number};
const lines=[
 'const universe = build(repository);','function createDistrict(files) {','return files.map(createBuilding);','<RepositoryUniverse />',
 "import { Canvas } from '@react-three/fiber';",'const city = await generateUniverse(repo);','type District = { files: SourceFile[] };',
 'export const skyline = mapFiles(tree);','const height = Math.log1p(file.size);','await fetchRepository(owner, name);',
 'interface Building { path: string; height: number }','const links = resolveImports(source);','repository.tree.filter(isSourceFile)',
 'useFrame(() => updateEnergy(delta));','<CityScene districts={districts} />','const commit = history[index];',
 'def create_building(source_file):','    return district.add(source_file)','from pathlib import Path',
 'const config = { glow: true, depth: 3 };','{"files": 128, "districts": 12}',
 '.tower-window { color: #00d9ff; }','grid-template-columns: repeat(4, 1fr);',
 'export function traceDependency(a, b) {','  return graph.connect(a, b);','}',
];
const rand=(n:number)=>{const x=Math.sin(n*127.1+91.7)*43758.5453;return x-Math.floor(x)};
const fragments:Fragment[]=Array.from({length:168},(_,i)=>({x:.025+rand(i*3)*.95,y:.035+rand(i*3+1)*.93,layer:i%3,text:lines[i%lines.length],phase:rand(i*3+2)*Math.PI*2}));

export default function CodeWallpaper({day=false}:{day?:boolean}){
 const canvasRef=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=canvasRef.current;if(!canvas)return;const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse=matchMedia('(pointer: coarse)').matches;
  const count=motion?42:coarse?68:innerWidth<1000?94:168;
  const radius=coarse?170:220;
  const pointer={x:-1000,y:-1000,active:false};const pulses:Pulse[]=[],sparks:Spark[]=[],traces:Trace[]=[];
  let width=innerWidth,height=innerHeight,dpr=1,last=0,raf=0,hidden=document.hidden,heroAwake=0,action='';
  const resize=()=>{width=innerWidth;height=innerHeight;dpr=Math.min(devicePixelRatio||1,coarse?1.4:1.8);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.width=`${width}px`;canvas.style.height=`${height}px`;ctx.setTransform(dpr,0,0,dpr,0,0)};
  const eventPoint=(e:PointerEvent)=>{pointer.x=e.clientX;pointer.y=e.clientY;pointer.active=true;const target=e.target instanceof Element?e.target:null;action=target?.closest('.brand')?'logo':target?.closest('.hero-actions .primary-btn')?'enter':target?.closest('.hero-actions .text-btn')?'watch':'';traces.push({x:pointer.x,y:pointer.y,born:performance.now()});if(traces.length>16)traces.shift();if(heroAwake===0&&scrollY<height*.8)heroAwake=performance.now()};
  const burst=(e:PointerEvent)=>{eventPoint(e);const now=performance.now();pulses.push({x:e.clientX,y:e.clientY,born:now,power:e.pointerType==='touch'?1:1.15});const amount=motion?0:coarse?9:16;for(let i=0;i<amount;i++){const a=i*2.39996+rand(i+now)*.4,v=18+rand(i*7+now)*55;sparks.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*v,vy:Math.sin(a)*v,born:now,life:650+rand(i+3)*320})}};
  const move=(e:PointerEvent)=>{eventPoint(e);if(e.pointerType==='touch'&&e.buttons) {const now=performance.now();if(now-last>110){pulses.push({x:e.clientX,y:e.clientY,born:now,power:.45});last=now}}};
  const leave=()=>{pointer.active=false;action=''};const release=(e:PointerEvent)=>{if(e.pointerType==='touch'){pointer.active=false;action=''}};const visibility=()=>{hidden=document.hidden;if(!hidden)raf=requestAnimationFrame(draw)};
  function draw(now:number){if(hidden)return;ctx!.clearRect(0,0,width,height);const scroll=scrollY/Math.max(1,document.documentElement.scrollHeight-height),hero=scrollY<height*.95,footer=scroll>.85;
   const tint=day?['23,77,113','16,99,145','0,110,160']:['120,155,190','55,146,209','0,217,255'];
   const visible=motion?count:count;const active: Array<{x:number;y:number;power:number}>=[];
   for(let i=0;i<visible;i++){const f=fragments[i];const depth=f.layer;let x=f.x*width,y=f.y*height;
    if(!motion){x+=Math.sin(now*.00012+f.phase)*(depth+1)*2;y+=Math.cos(now*.0001+f.phase)*(depth+1)*2;if(pointer.active){x+=(pointer.x-width/2)/width*(depth+1)*3;y+=(pointer.y-height/2)/height*(depth+1)*2}}
   if(scroll>.12&&scroll<.38){const organize=Math.sin((scroll-.12)/.26*Math.PI)*.25;x=x*(1-organize)+Math.round(x/100)*100*organize;y=y*(1-organize)+Math.round(y/42)*42*organize}
   const distance=Math.hypot(x-pointer.x,y-pointer.y);let light=pointer.active?Math.pow(Math.max(0,1-distance/radius),1.7):0;
    for(const t of traces){const age=Math.max(0,now-t.born);if(age<850)light=Math.max(light,Math.max(0,1-Math.hypot(x-t.x,y-t.y)/(radius*.63))*(1-age/850)*.65)}
    for(const p of pulses){const age=Math.max(0,now-p.born);if(age<900){const edge=age/900*300,d=Math.hypot(x-p.x,y-p.y);light=Math.max(light,Math.max(0,1-Math.abs(d-edge)/68)*(1-age/900)*p.power)}}
    const contentMask=hero&&x<width*.44&&y>height*.15&&y<height*.72?(action==='enter'||action==='watch'?.48:.22):1;
    const navMask=y<78?.22:1;const base=(depth===0?.035:depth===1?.055:.075)*(day?1.45:1);
    const opacity=Math.min(.82,(base+light*(depth===2?.7:.5))*contentMask*navMask);
    if(opacity<.008)continue;
    ctx!.font=`${depth===0?9:depth===1?11:13}px "JetBrains Mono", monospace`;
    ctx!.fillStyle=`rgba(${light>.58?(day?'10,75,111':'232,251,255'):light>.12?tint[2]:tint[depth]},${opacity})`;
    ctx!.fillText(f.text,x,y);
    if(light>.18)active.push({x,y,power:light});
   }
   if(!motion){for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length&&j<i+5;j++){const a=active[i],b=active[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<270){ctx!.strokeStyle=`rgba(0,193,255,${Math.min(a.power,b.power)*(scroll>.35&&scroll<.6?.22:.14)*(1-d/270)})`;ctx!.lineWidth=.7;ctx!.beginPath();ctx!.moveTo(a.x,a.y);ctx!.lineTo(b.x,b.y);ctx!.stroke()}}}
   for(let i=pulses.length-1;i>=0;i--){const p=pulses[i],age=Math.max(0,now-p.born);if(age>900){pulses.splice(i,1);continue}const r=age/900*300;ctx!.strokeStyle=`rgba(34,205,255,${(1-age/900)*.17})`;ctx!.lineWidth=1.1;ctx!.beginPath();ctx!.arc(p.x,p.y,r,0,Math.PI*2);ctx!.stroke()}
   for(let i=sparks.length-1;i>=0;i--){const s=sparks[i],age=now-s.born;if(age>s.life){sparks.splice(i,1);continue}const t=age/1000;ctx!.fillStyle=`rgba(77,218,255,${(1-age/s.life)*.65})`;ctx!.fillRect(s.x+s.vx*t,s.y+s.vy*t,1.4,1.4)}
   for(let i=traces.length-1;i>=0;i--)if(now-traces[i].born>900)traces.splice(i,1);
   if(hero&&heroAwake&&now-heroAwake<4800){const fade=Math.min(1,(now-heroAwake)/500, (4800-now+heroAwake)/1000);const sx=width*.45,sy=height*.19,tx=width*.73,ty=height*.38;ctx!.font='12px "JetBrains Mono", monospace';ctx!.fillStyle=`rgba(85,221,255,${fade*.23})`;ctx!.fillText('const universe = build(code);',sx,sy);for(let i=0;i<8;i++){const t=((now-heroAwake)*.00022+i/8)%1;ctx!.fillStyle=`rgba(76,226,255,${fade*(1-t)*.55})`;ctx!.fillRect(sx+(tx-sx)*t,sy+(ty-sy)*t,1.8,1.8)}}
   if(action&&pointer.active&&!motion){if(action==='watch'){ctx!.strokeStyle='rgba(79,210,255,.28)';ctx!.lineWidth=.8;ctx!.beginPath();ctx!.moveTo(pointer.x+26,pointer.y-10);ctx!.lineTo(pointer.x+40,pointer.y);ctx!.lineTo(pointer.x+26,pointer.y+10);ctx!.closePath();ctx!.stroke()}else{const targetX=action==='logo'?width*.065:pointer.x,targetY=action==='logo'?27:pointer.y;for(let i=0;i<5;i++){const angle=i*2.39996+now*.0002,r=15+i*11,t=(now*.00035+i/5)%1;ctx!.fillStyle=`rgba(71,217,255,${(1-t)*.26})`;ctx!.fillRect(targetX+Math.cos(angle)*r*(1-t),targetY+Math.sin(angle)*r*(1-t),1.3,1.3)}}}
   if(footer&&!motion){for(let i=0;i<24;i++){const x=rand(i*7+2)*width,y=height*.35+rand(i*5+4)*height*.6,t=(now*.00008+i/24)%1;ctx!.fillStyle=`rgba(16,160,255,${.08*(1-t)})`;ctx!.fillRect(x+(width*.5-x)*t,y+(height*.25-y)*t,1,1)}}
   if(!motion)raf=requestAnimationFrame(draw);
  }
  resize();window.addEventListener('resize',resize);window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerdown',burst,{passive:true});window.addEventListener('pointerup',release);window.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',visibility);raf=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);window.removeEventListener('pointermove',move);window.removeEventListener('pointerdown',burst);window.removeEventListener('pointerup',release);window.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',visibility)};
 },[day]);
 return <canvas ref={canvasRef} className="live-code-wallpaper" aria-hidden="true"/>;
}
