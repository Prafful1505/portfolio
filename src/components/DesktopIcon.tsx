import React, { useState } from 'react';
import '../styles/DesktopIcon.css';

interface DesktopIconProps {
  id: string;
  label: string;
  icon: string;
  action: () => void;
  position: { x: number; y: number };
}

const DesktopIcon: React.FC<DesktopIconProps> = ({ 
  id, 
  label, 
  icon, 
  action, 
  position 
}) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleClick = () => {
    setIsSelected(true);
    setTimeout(() => setIsSelected(false), 200);
    action();
  };

  return (
    <div
      className={`desktop-icon ${isSelected ? 'selected' : ''}`}
      style={{ left: position.x, top: position.y }}
      onDoubleClick={handleClick}
    >
      <div className="icon-image">
        {icon}
      </div>
      <div className="icon-label">
        {label}
      </div>
    </div>
  );
};

export default DesktopIcon;