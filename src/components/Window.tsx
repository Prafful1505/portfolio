import React, { useState, useRef, useEffect } from 'react';
import { WindowData } from '../types/Window';
import '../styles/Window.css';

interface WindowProps extends WindowData {
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  onMove: (position: { x: number; y: number }) => void;
}

const Window: React.FC<WindowProps> = ({
  id,
  title,
  content,
  isMinimized,
  position,
  size,
  zIndex,
  onClose,
  onMinimize,
  onFocus,
  onMove
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newPosition = {
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y
        };
        
        // Keep window within bounds
        newPosition.x = Math.max(0, Math.min(newPosition.x, window.innerWidth - size.width));
        newPosition.y = Math.max(0, Math.min(newPosition.y, window.innerHeight - size.height - 40)); // Account for taskbar
        
        onMove(newPosition);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, onMove, size]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget || (e.target as HTMLElement).className === 'window-title') {
      const rect = windowRef.current?.getBoundingClientRect();
      if (rect) {
        setDragOffset({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
        setIsDragging(true);
        onFocus();
      }
    }
  };

  if (isMinimized) {
    return null;
  }

  return (
    <div
      ref={windowRef}
      className="window"
      style={{
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height,
        zIndex: zIndex
      }}
      onMouseDown={onFocus}
    >
      <div 
        className="window-titlebar"
        onMouseDown={handleMouseDown}
      >
        <div className="window-title">{title}</div>
        <div className="window-controls">
          <button className="window-control minimize" onClick={onMinimize}>
            _
          </button>
          <button className="window-control maximize">
            □
          </button>
          <button className="window-control close" onClick={onClose}>
            ×
          </button>
        </div>
      </div>
      
      <div className="window-content-container">
        {content}
      </div>
    </div>
  );
};

export default Window;