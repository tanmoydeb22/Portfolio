import { useRef, useState } from 'react';

/**
 * Refined magnetic wrapper — pulls slightly toward pointer on fine-pointer desktops
 * and returns cleanly with cubic-bezier(0.16, 1, 0.3, 1). Zero bounce/overshoot.
 */
export default function MagneticButton({
  as: Tag = 'button',
  strength = 0.24,
  className = '',
  children,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    if (!ref.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <Tag
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
}
