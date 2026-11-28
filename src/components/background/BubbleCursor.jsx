import { useEffect, useRef, useState } from 'react';

// Spawns small gold bubbles wherever the mouse moves.
const BubbleCursor = () => {
  const [bubbles, setBubbles] = useState([]);
  const idRef = useRef(0);
  const lastRef = useRef(0);

  useEffect(() => {
    const handleMove = (e) => {
      const now = Date.now();
      if (now - lastRef.current < 55) return;
      lastRef.current = now;

      const id = idRef.current++;
      const bubble = {
        id,
        x: e.clientX,
        y: e.clientY,
        size: 8 + Math.random() * 16,
        drift: (Math.random() - 0.5) * 44,
      };

      setBubbles((prev) => [...prev.slice(-18), bubble]);
      setTimeout(() => {
        setBubbles((prev) => prev.filter((b) => b.id !== id));
      }, 900);
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {bubbles.map((b) => (
        <span
          key={b.id}
          className="bubble"
          style={{
            left: `${b.x}px`,
            top: `${b.y}px`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            '--drift': `${b.drift}px`,
          }}
        />
      ))}
    </div>
  );
};

export default BubbleCursor;
