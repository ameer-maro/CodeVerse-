import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { Stars, Text } from '@react-three/drei';
import { ACESFilmicToneMapping, Color, GridHelper, Group, InstancedMesh, Mesh, MeshBasicMaterial, Object3D, Vector3 } from 'three';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SkipForward, Volume2, VolumeX } from 'lucide-react';

type Props={onFinish:()=>void;day?:boolean};
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const ease=(v:number)=>{const n=clamp(v);return n*n*(3-2*n)};
const dummy=new Object3D();
function Construction({progress,day=false}:{progress:React.MutableRefObject<number>;day?:boolean}){
 const floors=useRef<InstancedMesh>(null),beams=useRef<InstancedMesh>(null),glass=useRef<InstancedMesh>(null),windows=useRef<InstancedMesh>(null),district=useRef<InstancedMesh>(null),districtWindows=useRef<InstancedMesh>(null),districtRoofs=useRef<InstancedMesh>(null);
 const shock=useRef<Mesh>(null),spark=useRef<Mesh>(null),ring=useRef<Mesh>(null),beam=useRef<Mesh>(null),grid=useRef<GridHelper>(null),bracket=useRef<Group>(null);
 const {camera}=useThree();
 const floorCount=30,beamCount=120,glassCount=120,windowCount=192,cityCount=48;
 useFrame((state)=>{const p=progress.current,t=p*8;
  const construction=ease((t-1.5)/2),ascend=ease((t-3.5)/1.5),awake=ease((t-5)/1.5);
  for(let i=0;i<floorCount;i++){const local=ease((construction*floorCount-i)/2.7),y=.12+i*.145;dummy.position.set((1-local)*(i%2?2.8:-2.8),y+(1-local)*1.5,0);dummy.scale.set(.9*local,.035*local,.9*local);dummy.rotation.set(0,0,0);dummy.updateMatrix();floors.current?.setMatrixAt(i,dummy.matrix)}
  for(let i=0;i<beamCount;i++){const floor=Math.floor(i/4),corner=i%4,local=ease((construction*floorCount-floor)/2);dummy.position.set((corner%2?1:-1)*.42,(floor+.5)*.145,(corner>1?1:-1)*.42);dummy.scale.set(.025*local,.14*local,.025*local);dummy.updateMatrix();beams.current?.setMatrixAt(i,dummy.matrix)}
  for(let i=0;i<glassCount;i++){const floor=Math.floor(i/4),side=i%4,local=ease((construction*floorCount-floor-1)/2);dummy.position.set(side<2?(side?-.455:.455):0,(floor+.5)*.145,side>1?(side===2?.455:-.455):0);dummy.rotation.set(0,side<2?Math.PI/2:0,0);dummy.scale.set(.83*local,.13*local,.009*local);dummy.updateMatrix();glass.current?.setMatrixAt(i,dummy.matrix)}
  for(let i=0;i<windowCount;i++){const floor=Math.floor(i/8),slot=i%8,local=ease((construction*24-floor-2)/2);dummy.position.set((slot%4-1.5)*.19,(floor+.5)*.18,slot<4?.47:-.47);dummy.rotation.set(0,slot<4?0:Math.PI,0);dummy.scale.set(.09*local,.035*local,.01);dummy.updateMatrix();windows.current?.setMatrixAt(i,dummy.matrix);windows.current?.setColorAt(i,new Color(local>.5?'#5ce8ff':'#072238'))}
  for(let i=0;i<cityCount;i++){const angle=i*2.39996,r=1.8+Math.sqrt(i)*.49,h=.5+((i*37)%19)/7,local=ease((ascend*cityCount-i)/12),x=Math.cos(angle)*r,z=Math.sin(angle)*r,w=.35+((i*11)%5)*.08;dummy.position.set(x,h*local/2,z);dummy.rotation.set(0,0,0);dummy.scale.set(w,h*local,w);dummy.updateMatrix();district.current?.setMatrixAt(i,dummy.matrix);dummy.position.set(x,h*local+.055,z);dummy.scale.set(w*.62*local,.11*local,w*.62*local);dummy.updateMatrix();districtRoofs.current?.setMatrixAt(i,dummy.matrix);for(let j=0;j<24;j++){const row=Math.floor(j/3),col=j%3,reveal=ease((local*8-row)/1.8);dummy.position.set(x+(col-1)*w*.25,(row+.65)*h/9*local,z+w*.51);dummy.scale.set(w*.13*reveal,.035*reveal,.008);dummy.updateMatrix();districtWindows.current?.setMatrixAt(i*24+j,dummy.matrix);districtWindows.current?.setColorAt(i*24+j,new Color((i*31+j*7)%9<2?'#08263e':'#41beff'))}}
  if(floors.current)floors.current.visible=t>1.45;if(beams.current)beams.current.visible=t>1.55;if(glass.current)glass.current.visible=t>2.05;if(windows.current)windows.current.visible=t>2.35;if(district.current)district.current.visible=t>3.45;if(districtWindows.current)districtWindows.current.visible=t>3.6;if(districtRoofs.current)districtRoofs.current.visible=t>3.6;
  for(const mesh of [floors,beams,glass,windows,district,districtWindows,districtRoofs])if(mesh.current){mesh.current.instanceMatrix.needsUpdate=true;if((mesh===windows||mesh===districtWindows)&&mesh.current.instanceColor)mesh.current.instanceColor.needsUpdate=true}
  if(grid.current){grid.current.scale.setScalar(Math.max(.001,ease((t-.55)/.8)));grid.current.visible=t>.5}
  if(bracket.current)bracket.current.scale.setScalar(awake);
  if(shock.current){const s=1+ease((t-.48)/.9)*14;shock.current.scale.setScalar(s);(shock.current.material as MeshBasicMaterial).opacity=.65*(1-ease((t-.5)/1.2))}
  if(spark.current){spark.current.position.y=t<.5?7-ease(t/.5)*6.9:.07;spark.current.scale.setScalar(t<.5?.09:.09*(1-ease((t-.5)/.5)))}
  if(ring.current){ring.current.scale.setScalar(ease((t-4.2)/1.6));ring.current.rotation.z+=.002}
  if(beam.current){beam.current.scale.y=awake;beam.current.position.y=4.55+awake*3;(beam.current.material as MeshBasicMaterial).opacity=.75*(1-ease((t-6.2)/.8))}
  const y=4.5+ascend*4-awake*4.7;const z=11-ascend*2+awake*5;camera.position.lerp(new Vector3(0,y,z),.09);camera.lookAt(0,1.8+ascend*1.2-awake*1.2,0);state.scene.fog!.color.set('#030917');
 });
 return <>
  <color attach="background" args={[day?'#b9daf1':'#020711']}/><fog attach="fog" args={[day?'#a6cce8':'#030917',12,39]}/><ambientLight intensity={day?1.3:.34}/><hemisphereLight args={[day?'#f4fbff':'#224466',day?'#83a8c3':'#071324',day?2:.3]}/><pointLight position={[1,7,5]} color="#30bfff" intensity={15} distance={25}/><pointLight position={[-5,3,-5]} color="#0a5aff" intensity={8} distance={20}/><spotLight position={[0,11,2]} color="#d6f6ff" intensity={15} angle={.4} penumbra={.85}/>
  {!day&&<Stars radius={45} depth={30} count={850} factor={2} saturation={.2} fade speed={.25}/>}
  <mesh position={[0,-.04,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[45,45]}/><meshStandardMaterial color={day?"#6287a3":"#020812"} metalness={.85} roughness={.28}/></mesh>
  <gridHelper ref={grid} visible={false} args={[24,48,'#0a8acf','#082039']} position={[0,.005,0]}/>
  <mesh ref={shock} position={[0,.025,0]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[.18,.195,96]}/><meshBasicMaterial color="#30d7ff" transparent opacity={0} toneMapped={false}/></mesh>
  <mesh ref={spark} position={[0,7,0]}><sphereGeometry args={[1,12,12]}/><meshBasicMaterial color="#b9faff" toneMapped={false}/></mesh>
  <instancedMesh ref={floors} visible={false} args={[undefined,undefined,floorCount]}><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="#1f3546" metalness={.9} roughness={.2} emissive="#0c73ae" emissiveIntensity={.28}/></instancedMesh>
  <instancedMesh ref={beams} visible={false} args={[undefined,undefined,beamCount]}><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="#9cb9c9" metalness={.95} roughness={.17} emissive="#00a6fa" emissiveIntensity={.22}/></instancedMesh>
  <instancedMesh ref={glass} visible={false} args={[undefined,undefined,glassCount]}><boxGeometry args={[1,1,1]}/><meshPhysicalMaterial color="#082e4d" metalness={.72} roughness={.12} transmission={.22} transparent opacity={.8}/></instancedMesh>
  <instancedMesh ref={windows} visible={false} args={[undefined,undefined,windowCount]}><boxGeometry args={[1,1,1]}/><meshBasicMaterial color="#72e5ff" toneMapped={false}/></instancedMesh>
  <instancedMesh ref={district} visible={false} args={[undefined,undefined,cityCount]}><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="#081a2b" metalness={.82} roughness={.25} emissive="#035282" emissiveIntensity={.12}/></instancedMesh>
  <instancedMesh ref={districtWindows} visible={false} args={[undefined,undefined,cityCount*24]}><boxGeometry args={[1,1,1]}/><meshBasicMaterial vertexColors toneMapped={false}/></instancedMesh>
  <instancedMesh ref={districtRoofs} visible={false} args={[undefined,undefined,cityCount]}><boxGeometry args={[1,1,1]}/><meshBasicMaterial color="#29bfff" toneMapped={false}/></instancedMesh>
  <mesh ref={ring} position={[0,6.6,0]} rotation={[1.46,0,0]} scale={0}><torusGeometry args={[3.2,.018,7,128]}/><meshBasicMaterial color="#19afff" toneMapped={false}/></mesh>
  <group ref={bracket} scale={0}><Text position={[0,2.35,.53]} fontSize={.55} color="#51e5ff" anchorX="center" anchorY="middle" material-toneMapped={false}>{"</>"}</Text></group>
  <mesh ref={beam} position={[0,5,0]}><cylinderGeometry args={[.025,.13,7,12]}/><meshBasicMaterial color="#86eaff" transparent opacity={0} toneMapped={false}/></mesh>
  <EffectComposer multisampling={0}><Bloom intensity={1.15} luminanceThreshold={.45} mipmapBlur/></EffectComposer>
 </>
}
export default function CinematicIntro({onFinish,day=false}:Props){
 const progress=useRef(0),[ready,setReady]=useState(false),[stage,setStage]=useState(0),[muted,setMuted]=useState(true);
 useEffect(()=>{if(!ready)return;const state={value:0};const animation=gsap.to(state,{value:1,duration:8,ease:'none',onUpdate:()=>{progress.current=state.value;setStage(Math.min(4,Math.floor(state.value*5)))},onComplete:onFinish});return()=>{animation.kill()}},[ready,onFinish]);
 const playTone=()=>{setMuted(v=>!v);if(!muted)return;try{const ctx=new AudioContext();const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.setValueAtTime(70,ctx.currentTime);osc.frequency.exponentialRampToValueAtTime(240,ctx.currentTime+.22);gain.gain.setValueAtTime(.0001,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.035,ctx.currentTime+.06);gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.4);osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.42);osc.onended=()=>void ctx.close()}catch{setMuted(true)}};
 return <div className="cinematic-intro" aria-label="CodeVerse tower construction introduction"><Canvas dpr={[1,Math.min(1.5,window.devicePixelRatio||1)]} camera={{position:[0,6.2,19],fov:45}} gl={{antialias:false,toneMapping:ACESFilmicToneMapping,powerPreference:'high-performance'}} onCreated={()=>setReady(true)}><Construction progress={progress} day={day}/></Canvas><div className="intro-vignette"/><div className="intro-hud"><span>CODEVERSE / ORIGIN SEQUENCE</span><span>0{stage+1} / 05</span></div><div className="intro-caption"><span>{['THE FOUNDATION','THE CONSTRUCTION','THE ASCENSION','THE AWAKENING','A UNIVERSE IS BORN'][stage]}</span><strong>{stage===4?'Every Line Builds a Universe.':'An entire universe begins with one line.'}</strong></div><div className="intro-actions"><button onClick={playTone} aria-label={muted?'Enable intro sound':'Mute intro sound'}>{muted?<VolumeX size={16}/>:<Volume2 size={16}/>}</button><button onClick={onFinish}>Skip Intro <SkipForward size={16}/></button></div><div className="intro-progress"><i style={{animationPlayState:ready?'running':'paused'}}/></div></div>
}
