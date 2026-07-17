import { useState, useEffect, useRef, useCallback } from 'react';

const ITEMS = [
  'E-commerce',
  'Web Application',
  'UI / UX Designs',
  'Scalable Websites',
  'Portfolio',
  'Digital Platforms',
];

export default function RotatingSpinner() {
  const [topIndex, setTopIndex] = useState(0);
  const [userSpin, setUserSpin] = useState(false);
  const spinDirection = useRef(1);
  const autoRotateRef = useRef(null);
  const wrapperRef = useRef(null);
  const touchStartY = useRef(0);
  const dragStartY = useRef(0);
  const isDragging = useRef(false);
  const count = ITEMS.length;

  const spinNext = useCallback(() => {
    setTopIndex((prev) => (prev + 1) % count);
  }, [count]);

  const spinPrev = useCallback(() => {
    setTopIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const startAutoRotate = useCallback(() => {
    clearInterval(autoRotateRef.current);
    autoRotateRef.current = setInterval(() => {
      if (spinDirection.current > 0) {
        setTopIndex((prev) => (prev + 1) % count);
      } else {
        setTopIndex((prev) => (prev - 1 + count) % count);
      }
    }, 1500);
  }, [count]);

  useEffect(() => {
    startAutoRotate();
    return () => clearInterval(autoRotateRef.current);
  }, [startAutoRotate]);

  const triggerUserSpin = useCallback(() => {
    setUserSpin(true);
    startAutoRotate();
    setTimeout(() => setUserSpin(false), 200);
  }, [startAutoRotate]);

  // Mouse wheel
  const handleWheel = useCallback(
    (e) => {
      e.preventDefault();
      if (e.deltaY > 0) {
        spinNext();
        spinDirection.current = 1;
      } else {
        spinPrev();
        spinDirection.current = -1;
      }
      triggerUserSpin();
    },
    [spinNext, spinPrev, triggerUserSpin]
  );

  // Touch
  const handleTouchStart = useCallback((e) => {
    touchStartY.current = e.touches[0].clientY;
    setUserSpin(true);
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      const diff = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 20) {
        if (diff > 0) {
          spinNext();
          spinDirection.current = 1;
        } else {
          spinPrev();
          spinDirection.current = -1;
        }
        startAutoRotate();
      }
      setTimeout(() => setUserSpin(false), 200);
    },
    [spinNext, spinPrev, startAutoRotate]
  );

  // Drag
  const handleMouseDown = useCallback((e) => {
    dragStartY.current = e.clientY;
    isDragging.current = true;
    setUserSpin(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging.current) return;
      const diff = dragStartY.current - e.clientY;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          setTopIndex((prev) => (prev + 1) % count);
          spinDirection.current = 1;
        } else {
          setTopIndex((prev) => (prev - 1 + count) % count);
          spinDirection.current = -1;
        }
        dragStartY.current = e.clientY;
        startAutoRotate();
      }
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      setTimeout(() => setUserSpin(false), 200);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [count, startAutoRotate]);

  const getPosition = (i) => {
    if (i === topIndex) return 'pos-top';
    if (i === (topIndex + 1) % count) return 'pos-mid';
    if (i === (topIndex + 2) % count) return 'pos-bot';
    return 'pos-hidden';
  };

  return (
    <div className="build-section">
      <span className="build-text">WE Build</span>
      <span className="polygon" />
      <div
        ref={wrapperRef}
        className={`rotating-wrapper ${userSpin ? 'user-spin' : ''}`}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
      >
        {ITEMS.map((text, i) => (
          <div key={text} className={`rotating-item ${getPosition(i)}`}>
            {text}
          </div>
        ))}
      </div>
    </div>
  );
}
