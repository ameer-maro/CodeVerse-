import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import { useEffect, useRef } from 'react';
import { Group } from 'three';
import { Tower } from './HeroCity';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
function Stages({progress}:{progress:React.MutableRefObject<number>}) {
 const assembly=useRef<Group>(null);const {camera,size}=useThree();
 useEffect(()=>{camera.lookAt(0,1.6,0);if('zoom' in camera){camera.zoom=Math.min(32,size.width/21);camera.updateProjectionMatrix()}},[camera,size.width]);
 useFrame(()=>{if(!assembly.current)return;assembly.current.children.forEach((floor,i)=>{const t=Math.max(0,Math.min(1,progress.current*1.7-i*.055));floor.position.x=(1-t)*(i%2?1:-1);floor.position.y=i*.19+(1-t)*.65;floor.visible=t>0;});});
 return <>
 <ambientLight intensity={.8}/><directionalLight position={[4,10,8]} intensity={2.4} color="#b2e8ff"/>
 <gridHelper args={[24,48,'#10527a','#081a2b']} position={[0,-.08,0]}/>
 {[-7,-3.5,0,3.5,7].map(x=><mesh key={x} position={[x,0,0]}><boxGeometry args={[2.1,.06,2.1]}/><meshStandardMaterial color="#071b30" metalness={.8} roughness={.3}/><Edges color="#16baff"/></mesh>)}
 <mesh position={[-7,.08,0]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[.35,.39,4]}/><meshBasicMaterial color="#40ddff"/></mesh>
 <mesh position={[-3.5,.65,0]}><boxGeometry args={[1.15,1.2,1.15]}/><meshBasicMaterial color="#0c7cb5" transparent opacity={.12}/><Edges color="#43dfff"/></mesh>
 <group ref={assembly}>{Array.from({length:12},(_,i)=><group key={i}><mesh><boxGeometry args={[1.3,.045,1.3]}/><meshStandardMaterial color="#0c3550" metalness={.8} roughness={.2}/><Edges color="#30bfff"/></mesh>{[-1,1].flatMap(x=>[-1,1].map(z=><mesh key={`${x}-${z}`} position={[x*.61,.09,z*.61]}><boxGeometry args={[.025,.19,.025]}/><meshBasicMaterial color="#3cd8ff"/></mesh>))}</group>)}</group>
 <group position={[3.5,0,0]}><Tower spec={{x:0,z:0,h:3.4,w:.8,kind:1,light:'#20bfff'}} index={3}/><Tower spec={{x:-.8,z:.5,h:1.6,w:.5,kind:4,light:'#188aff'}} index={4}/><Tower spec={{x:.8,z:.3,h:2,w:.5,kind:2,light:'#21caff'}} index={5}/></group>
 <Tower spec={{x:7,z:0,h:5.6,w:1.05,kind:0,light:'#30cfff'}} index={0}/>
 {[-5.25,-1.75,1.75,5.25].map(x=><group key={x} position={[x,.4,.7]}><mesh rotation={[0,0,-Math.PI/2]}><coneGeometry args={[.1,.25,3]}/><meshBasicMaterial color="#5edcff"/></mesh></group>)}
 </>;
}
export default function ConstructionChapter(){
 const host=useRef<HTMLDivElement>(null),progress=useRef(0);
 useEffect(()=>{const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced){progress.current=1;return;}const trigger=ScrollTrigger.create({trigger:host.current,start:'top 90%',end:'bottom 45%',scrub:true,onUpdate:self=>{progress.current=self.progress}});return()=>trigger.kill()},[]);
 return <div ref={host} className="construction-world" aria-label="Five architectural stages: foundation, wireframe, assembling floors, district, completed tower"><Canvas dpr={[1,1.4]} orthographic camera={{position:[10,9,22],zoom:32}} gl={{antialias:true,alpha:true}}><Stages progress={progress}/></Canvas><div className="construction-labels">{['Foundation','Wireframe','Structure','District','Universe'].map((label,i)=><span key={label}>0{i+1} / {label}</span>)}</div></div>
}
