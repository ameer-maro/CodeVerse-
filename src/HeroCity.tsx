import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, Text } from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { ACESFilmicToneMapping, Color, Group, InstancedMesh, Object3D } from 'three';
import { useLayoutEffect, useRef } from 'react';

type TowerSpec={x:number,z:number,h:number,w:number,kind:number,light:string};
const specifications:TowerSpec[]=[
 {x:3.3,z:0,h:8.2,w:1.7,kind:0,light:'#20cfff'},
 {x:1.7,z:-.7,h:5.2,w:.82,kind:1,light:'#148bff'},
 {x:5.15,z:-1.3,h:5.7,w:.82,kind:2,light:'#20baff'},
 {x:.25,z:-1.8,h:4.1,w:.62,kind:3,light:'#176dff'},
 {x:6.45,z:-2.7,h:4.5,w:.78,kind:4,light:'#00bfe8'},
 {x:2.15,z:-3.8,h:3.2,w:.65,kind:5,light:'#2ca5ff'},
 {x:4.5,z:-4.3,h:3.8,w:.62,kind:1,light:'#1588f7'},
 {x:-1.1,z:-3.3,h:3.5,w:.56,kind:2,light:'#1485ef'},
 {x:7.7,z:-4.5,h:3.1,w:.59,kind:3,light:'#196cf0'},
 {x:-2.1,z:-5.3,h:2.7,w:.53,kind:5,light:'#107ad0'},
 {x:8.8,z:-5.7,h:2.9,w:.57,kind:5,light:'#0d78e0'},
 {x:1,z:2.4,h:2.55,w:.61,kind:4,light:'#128ce9'},
 {x:5.7,z:2.6,h:2.65,w:.62,kind:5,light:'#0b9fd8'},
 {x:-.75,z:1.8,h:2.4,w:.57,kind:5,light:'#087bd7'},
 {x:7.35,z:1.4,h:2.3,w:.55,kind:4,light:'#078fc4'},
 {x:-3.1,z:-7.2,h:2.9,w:.65,kind:3,light:'#1878dd'},
 {x:-1.85,z:-2.2,h:2.45,w:.62,kind:4,light:'#188be3'},
 {x:-.15,z:3.7,h:2.1,w:.62,kind:5,light:'#0d83df'},
 {x:.95,z:-5.8,h:3.2,w:.62,kind:2,light:'#158de5'},
 {x:2.05,z:3.4,h:2.8,w:.66,kind:3,light:'#128bdc'},
 {x:4.15,z:3.1,h:2.7,w:.67,kind:4,light:'#168cdb'},
 {x:5.6,z:-6.3,h:3.7,w:.72,kind:2,light:'#1598f4'},
 {x:6.65,z:3.9,h:2.8,w:.67,kind:3,light:'#1196ea'},
 {x:8.4,z:-2.2,h:2.9,w:.68,kind:4,light:'#117ad3'},
 {x:9.8,z:-6.2,h:2.5,w:.59,kind:5,light:'#086bca'},
 {x:10.1,z:1.3,h:2.2,w:.62,kind:5,light:'#0f82d0'},
];
const dummy=new Object3D();
export function WindowGrid({h,w,color,seed}:{h:number,w:number,color:string,seed:number}){
 const front=useRef<InstancedMesh>(null),side=useRef<InstancedMesh>(null);
 const rows=Math.max(7,Math.floor(h*7)),cols=5,count=rows*cols;
 useLayoutEffect(()=>{for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){const i=row*cols+col;dummy.rotation.set(0,0,0);dummy.position.set((col-(cols-1)/2)*w*.17,.22+row*(h-.4)/rows,w*.515);dummy.scale.set(w*.125,.055,.003);dummy.updateMatrix();front.current?.setMatrixAt(i,dummy.matrix);dummy.position.set(w*.515,.22+row*(h-.4)/rows,(col-(cols-1)/2)*w*.17);dummy.rotation.y=Math.PI/2;dummy.updateMatrix();side.current?.setMatrixAt(i,dummy.matrix);const lit=((row*17+col*13+seed*23)%11)>1;const c=new Color(lit?((row+col+seed)%18===0?'#d8f4ff':color):'#061527');front.current?.setColorAt(i,c);side.current?.setColorAt(i,c)}for(const mesh of [front,side])if(mesh.current){mesh.current.instanceMatrix.needsUpdate=true;if(mesh.current.instanceColor)mesh.current.instanceColor.needsUpdate=true}},[rows,cols,count,w,h,color,seed]);
 return <><instancedMesh ref={front} args={[undefined,undefined,count]}><planeGeometry args={[1,1]}/><meshBasicMaterial vertexColors toneMapped={false} side={2}/></instancedMesh><instancedMesh ref={side} args={[undefined,undefined,count]}><planeGeometry args={[1,1]}/><meshBasicMaterial vertexColors toneMapped={false} side={2}/></instancedMesh></>
}
export function Tower({spec,index}:{spec:TowerSpec,index:number}){
 const {x,z,h,w,kind,light}=spec,central=kind===0;
 const tiers=central?3:kind===1?2:1;
 const bodyH=h*(central?.69:kind===1?.73:.82);
 return <group position={[x,0,z]}>
  <mesh position={[0,.09,0]} castShadow><boxGeometry args={[w*1.5,.18,w*1.5]}/><meshStandardMaterial color="#101e2b" metalness={.9} roughness={.26} emissive={light} emissiveIntensity={.09}/></mesh>
  <mesh position={[0,.28,0]} castShadow><boxGeometry args={[w*1.28,.28,w*1.28]}/><meshStandardMaterial color="#0b1825" metalness={.88} roughness={.2}/></mesh>
  <mesh position={[0,.41,0]}><boxGeometry args={[w*1.34,.022,w*1.34]}/><meshBasicMaterial color={light} toneMapped={false}/></mesh>
  <mesh position={[0,.48+bodyH/2,0]} castShadow><boxGeometry args={[w,bodyH,w]}/><meshPhysicalMaterial color="#0a1b2c" metalness={.67} roughness={.25} clearcoat={.7} clearcoatRoughness={.17}/></mesh>
  {central&&[-1,1].map((side)=><group key={side} position={[side*w*.64,0,-.16]}><mesh position={[0,1.35,0]}><boxGeometry args={[w*.46,2.6,w*.68]}/><meshStandardMaterial color="#0b2137" metalness={.84} roughness={.23} emissive="#07538b" emissiveIntensity={.13}/></mesh>{Array.from({length:12},(_,i)=><mesh key={i} position={[0,.23+i*.2,w*.35]}><boxGeometry args={[w*.32,.043,.014]}/><meshBasicMaterial color={i%3===0?'#46dfff':'#1269a7'} transparent opacity={i%3===0?.9:.45} toneMapped={false}/></mesh>)}<mesh position={[0,2.67,0]}><boxGeometry args={[w*.52,.03,w*.75]}/><meshBasicMaterial color="#25b8ff" toneMapped={false}/></mesh></group>)}
  <mesh position={[0,.48+bodyH/2,w*.502]}><planeGeometry args={[w*.89,bodyH*.96]}/><meshBasicMaterial color="#071a31" transparent opacity={.74}/></mesh>
  <WindowGrid h={bodyH} w={w} color={light} seed={index}/>
  {[-1,1].map(side=><group key={side}><mesh position={[side*w*.46,.48+bodyH/2,w*.525]}><boxGeometry args={[w*.055,bodyH,w*.06]}/><meshStandardMaterial color="#174463" metalness={.9} roughness={.17} emissive={light} emissiveIntensity={.6}/></mesh><mesh position={[side*w*.46,.48+bodyH/2,-w*.5]}><boxGeometry args={[w*.055,bodyH,w*.06]}/><meshBasicMaterial color={light} transparent opacity={.65} toneMapped={false}/></mesh></group>)}
  {Array.from({length:Math.floor(bodyH/.43)},(_,i)=><mesh key={i} position={[0,.49+i*.43,w*.505]}><boxGeometry args={[w*1.03,.012,.012]}/><meshBasicMaterial color={light} transparent opacity={i%3===0?.52:.2} toneMapped={false}/></mesh>)}
  {Array.from({length:tiers},(_,i)=>{const top=.48+bodyH+i*(h-bodyH-.48)/tiers;const tw=w*(1-i*.13);return <group key={i}><mesh position={[0,top+(h-bodyH-.48)/tiers/2,0]} castShadow><boxGeometry args={[tw,(h-bodyH-.48)/tiers,tw]}/><meshStandardMaterial color="#071827" metalness={.8} roughness={.2} emissive={light} emissiveIntensity={.08}/></mesh><mesh position={[0,top,0]}><boxGeometry args={[tw*1.1,.025,tw*1.1]}/><meshBasicMaterial color={light} toneMapped={false}/></mesh></group>})}
  <mesh position={[0,h+.045,0]}><boxGeometry args={[w*.72,.09,w*.72]}/><meshStandardMaterial color="#113f5d" metalness={.86} roughness={.14} emissive={light} emissiveIntensity={.42}/></mesh>
  <mesh position={[0,h+.32,0]}><cylinderGeometry args={[.012,.035,.55,6]}/><meshBasicMaterial color={light} toneMapped={false}/></mesh>
  {central&&<><mesh position={[0,bodyH*.68,w*.52]}><planeGeometry args={[w*.68,w*.67]}/><meshBasicMaterial color="#031324" transparent opacity={.86}/></mesh><Text position={[0,bodyH*.68,w*.53]} fontSize={w*.35} color="#4ce5ff" anchorX="center" anchorY="middle" material-toneMapped={false}>{'</>'}</Text></>}
 </group>
}
function Planet({day=false}:{day?:boolean}){return <group position={[20.5,5,-14]}><pointLight position={[5,2,6]} intensity={35} color="#b2d9ff" distance={15}/><mesh><sphereGeometry args={[3.7,48,32]}/><meshStandardMaterial color={day?"#638faf":"#102946"} metalness={.04} roughness={.94} emissive={day?"#567f9e":"#06152f"} emissiveIntensity={day?.25:.13}/></mesh><mesh><sphereGeometry args={[3.82,48,32]}/><meshBasicMaterial color="#198dff" transparent opacity={.06} side={1}/></mesh><mesh rotation={[0,.25,-.3]}><torusGeometry args={[3.72,.022,8,120,Math.PI*1.3]}/><meshBasicMaterial color="#5bbdff" transparent opacity={.8} toneMapped={false}/></mesh></group>}
function Roads(){const travel=useRef<Group>(null);useFrame((_,dt)=>{if(travel.current)travel.current.position.z=(travel.current.position.z+dt*3)%3});return <group><mesh position={[3.3,-.025,5.5]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[2.35,13]}/><meshStandardMaterial color="#050d18" metalness={.78} roughness={.32}/></mesh>{[-1.18,1.18].map((x,i)=><mesh key={i} position={[3.3+x,.009,5.5]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[.027,13]}/><meshBasicMaterial color="#1daeff" toneMapped={false}/></mesh>)}<group ref={travel}>{Array.from({length:12},(_,i)=><mesh key={i} position={[3.3+(i%2?.42:-.42),.013,i*1.1]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[.018,.62]}/><meshBasicMaterial color="#4cdbff" toneMapped={false}/></mesh>)}</group>{[-2,2].map((x,i)=><mesh key={i} position={[3.3+x,.005,2.6]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[.022,18]}/><meshBasicMaterial color="#0b6caa" transparent opacity={.5} toneMapped={false}/></mesh>)}</group>}
function OrbitRing(){const ring=useRef<Group>(null);useFrame((_,dt)=>{if(ring.current)ring.current.rotation.z+=dt*.035});return <group position={[3.3,8.9,0]} rotation={[1.46,0,0]} scale={[1.3,.72,1]}><group ref={ring}>{[2.25,2.7].map((r,i)=><mesh key={i}><torusGeometry args={[r,.012,5,160]}/><meshBasicMaterial color={i?'#1378f6':'#38bfff'} transparent opacity={i?.48:.95} toneMapped={false}/></mesh>)}{Array.from({length:8},(_,i)=><mesh key={i} position={[2.7*Math.cos(i*Math.PI/4),2.7*Math.sin(i*Math.PI/4),0]}><sphereGeometry args={[.035,5,5]}/><meshBasicMaterial color="#a4ecff" toneMapped={false}/></mesh>)}</group></group>}
function HeroWorld({day=false}:{day?:boolean}){const {camera}=useThree();const root=useRef<Group>(null);useFrame((state)=>{camera.position.x=Math.sin(state.clock.elapsedTime*.17)*.06;camera.lookAt(1.35,3.15,0);if(root.current)root.current.position.y=Math.sin(state.clock.elapsedTime*.23)*.016});return <><color attach="background" args={[day?'#bfdcf2':'#020409']}/><fog attach="fog" args={[day?'#adcfe7':'#061124',18,46]}/><ambientLight intensity={day?1.35:.55}/><hemisphereLight args={[day?'#e9f8ff':'#2b5b88',day?'#688ca7':'#081421',day?2.2:.45]}/><directionalLight position={[5,11,7]} intensity={day?3.1:2.2} color={day?"#fff7e4":"#badbff"}/><pointLight position={[3.3,5,2]} intensity={15} color="#007bff" distance={15}/><pointLight position={[7,2,-5]} intensity={8} color="#09c8ff" distance={13}/>{!day&&<Stars radius={55} depth={30} count={1200} factor={2} fade speed={.15}/>}<Planet day={day}/><mesh position={[0,-.08,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[60,60]}/><meshStandardMaterial color={day?"#779bb2":"#030813"} metalness={.55} roughness={.55}/></mesh><gridHelper args={[38,52,'#10395f','#081729']} position={[3.3,-.075,0]}/><Roads/><group ref={root}>{specifications.map((s,i)=><Tower spec={s} index={i} key={i}/>)}</group><Float speed={.3} rotationIntensity={.03} floatIntensity={.06}><OrbitRing/></Float><EffectComposer multisampling={0}><Bloom intensity={.7} luminanceThreshold={.55} mipmapBlur/></EffectComposer></>}
export default function HeroCity({day=false}:{day?:boolean}){return <Canvas dpr={[1,1.65]} camera={{position:[0,4.2,17],fov:50}} gl={{antialias:true,toneMapping:ACESFilmicToneMapping,powerPreference:'high-performance'}}><HeroWorld day={day}/></Canvas>}
