import { Canvas, useFrame } from '@react-three/fiber';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { AdditiveBlending, BufferAttribute, BufferGeometry, Group } from 'three';
import { useMemo, useRef } from 'react';

function CubeParticles(){
 const group=useRef<Group>(null);
 const geometry=useMemo(()=>{
  const edges:[number,number,number][][]=[];
  const v=(x:number,y:number,z:number):[number,number,number]=>[x,y,z];
  for(const a of [-1,1])for(const b of [-1,1]){
   edges.push([v(-1.05,a,b),v(1.05,a,b)]);
   edges.push([v(a,-1.05,b),v(a,1.05,b)]);
   edges.push([v(a,b,-1.05),v(a,b,1.05)]);
  }
  const points:number[]=[];
  edges.forEach(([start,end],edge)=>{for(let i=0;i<88;i++){
   const t=i/87,jitter=Math.sin(i*47+edge*89)*.023;
   points.push(start[0]+(end[0]-start[0])*t+jitter,start[1]+(end[1]-start[1])*t+jitter,start[2]+(end[2]-start[2])*t+jitter);
  }});
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(points),3));return g;
 },[]);
 useFrame(({clock})=>{if(group.current){group.current.rotation.y=.58+Math.sin(clock.elapsedTime*.21)*.14;group.current.rotation.x=-.32+Math.sin(clock.elapsedTime*.17)*.035}});
 return <group ref={group} position={[0,2.25,0]}><points geometry={geometry}><pointsMaterial color="#52dfff" size={.048} sizeAttenuation transparent opacity={.93} depthWrite={false} blending={AdditiveBlending}/></points></group>
}
function EnergyWave(){const geometry=useMemo(()=>{const points:number[]=[];for(let i=0;i<1900;i++){const a=i*2.399963,r=Math.sqrt(i/1900)*13,x=Math.cos(a)*r,z=Math.sin(a)*r;const y=-2.6+Math.sin(x*.42+z*.28)*.28;points.push(x,y,z)}const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(points),3));return g},[]);return <points geometry={geometry} rotation={[-.12,0,0]}><pointsMaterial color="#087bff" size={.034} sizeAttenuation transparent opacity={.5} depthWrite={false} blending={AdditiveBlending}/></points>}
export default function ParticleLogo(){return <Canvas dpr={[1,1.5]} camera={{position:[0,1,12],fov:42}} gl={{antialias:false,powerPreference:'high-performance'}}><color attach="background" args={['#020409']}/><CubeParticles/><EnergyWave/><EffectComposer multisampling={0}><Bloom intensity={.7} luminanceThreshold={.5} mipmapBlur/></EffectComposer></Canvas>}
