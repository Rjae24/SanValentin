import React, { useEffect, useState } from 'react';

export const CursorCat: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener('mousemove', updatePosition);
    return () => window.removeEventListener('mousemove', updatePosition);
  }, [isVisible]);

  // Hide on touch devices to prevent weird floating elements
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouchDevice) return null;

  return (
    <div
      className="fixed pointer-events-none z-50 transition-transform duration-100 ease-out"
      style={{
        left: 0,
        top: 0,
        transform: `translate(${position.x + 10}px, ${position.y + 10}px)`
      }}
    >
      <div className="text-4xl animate-bounce">🐈‍⬛</div>
    </div>
  );
};