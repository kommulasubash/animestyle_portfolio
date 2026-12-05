'use client';

import { useEffect, useRef } from 'react';

interface OrbitDelta {
  yaw: number;
  pitch: number;
  zoom: number;
}

export function useOrbitInput(): React.MutableRefObject<OrbitDelta> {
  const delta = useRef<OrbitDelta>({ yaw: 0, pitch: 0, zoom: 0 });

  useEffect(() => {
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onMouseDown = (e: MouseEvent) => {
      // Left (0) or Right (2) click
      if (e.button === 0 || e.button === 2) { 
        isDragging = true; 
        lastX = e.clientX; 
        lastY = e.clientY; 
      }
    };
    
    // Prevent default context menu from appearing on right click
    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };
    
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      delta.current.yaw -= (e.clientX - lastX) * 0.005;
      delta.current.pitch -= (e.clientY - lastY) * 0.005;
      lastX = e.clientX; 
      lastY = e.clientY;
    };
    
    const onMouseUp = () => { isDragging = false; };
    const onWheel = (e: WheelEvent) => { delta.current.zoom += e.deltaY * 0.01; };

    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('wheel', onWheel, { passive: true });

    return () => {
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('wheel', onWheel);
    };
  }, []);

  return delta;
}
