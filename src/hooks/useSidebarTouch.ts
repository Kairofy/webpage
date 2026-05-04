import { useState } from 'react';

interface UseSidebarTouchProps {
  onClose?: () => void;
}

export const useSidebarTouch = ({ onClose }: UseSidebarTouchProps) => {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchOffset, setTouchOffset] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const currentTouch = e.targetTouches[0].clientX;
    const diff = currentTouch - touchStart;
    if (diff < 0) {
      setTouchOffset(diff);
    }
  };

  const handleTouchEnd = () => {
    if (touchOffset < -100) {
      onClose?.();
    }
    setTouchStart(null);
    setTouchOffset(0);
  };

  return {
    touchOffset,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
};
