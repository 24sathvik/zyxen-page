
import { useRef } from 'react';

export default function Card({children, className}) {
  const r = useRef();
  function handleMove(e){
    const rect = r.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width/2;
    const cy = rect.height/2;
    const dx = (x - cx) / cx;
    const dy = (y - cy) / cy;
    const tiltX = (dy * 7).toFixed(2);
    const tiltY = (dx * -7).toFixed(2);
    r.current.querySelector('.tilt-inner').style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(8px)`;
  }
  function handleLeave(){
    r.current.querySelector('.tilt-inner').style.transform = `rotateX(0deg) rotateY(0deg) translateZ(0px)`;
  }
  return (
    <div ref={r} className={"tilt " + (className||"") } onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <div className="tilt-inner card panel">
        {children}
      </div>
    </div>
  )
}
