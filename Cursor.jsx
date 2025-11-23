
import { useEffect, useState } from 'react';

export default function Cursor() {
  const [pos, setPos] = useState({x: -100, y: -100});
  const [big, setBig] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({x: e.clientX, y: e.clientY});
    };
    const down = () => setBig(true);
    const up = () => setBig(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);

    const hov = (e) => {
      if (e.target && (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('button') )) {
        setBig(true);
      }
    };
    const out = (e) => setBig(false);
    window.addEventListener('mouseover', hov);
    window.addEventListener('mouseout', out);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('mouseover', hov);
      window.removeEventListener('mouseout', out);
    }
  }, []);

  return (
    <div className={"cursor " + (big ? 'cursor--big' : '')} style={{left: pos.x + 'px', top: pos.y + 'px'}} />
  )
}
