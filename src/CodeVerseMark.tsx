export default function CodeVerseMark({size=32}:{size?:number}){
 return <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" className="codeverse-mark">
  <path d="M24 3 43 13.5v21L24 45 5 34.5v-21L24 3Z" stroke="#48D9FF" strokeWidth="2" strokeLinejoin="round"/>
  <path d="M5 13.5 24 24l19-10.5M24 24v21" stroke="#45CFFF" strokeWidth="1.8" strokeLinejoin="round"/>
  <path d="m15 18.8 9-5 9 5v10.4l-9 5-9-5V18.8Z" stroke="#208DFF" strokeWidth="1.5" strokeLinejoin="round"/>
  <path d="m15 18.8 9 5.2 9-5.2M24 24v10.2" stroke="#62E8FF" strokeWidth="1.3"/>
 </svg>
}
