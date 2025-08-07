import React from 'react';
import '../styles/StartMenu.css';

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWindow: (id: string, title: string, content: React.ReactNode) => void;
  isDarkMode: boolean;
}

const StartMenu: React.FC<StartMenuProps> = ({ isOpen, onClose, onOpenWindow, isDarkMode }) => {
  if (!isOpen) return null;

  const menuItems = [
    { id: 'about', label: 'About Me', icon: '👤' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'skills', label: 'Skills', icon: '🛠️' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'projects', label: 'Projects', icon: '📁' },
    { id: 'contact', label: 'Contact', icon: '📧' },
  ];

  const handleMenuClick = (item: typeof menuItems[0]) => {
    // This would open the corresponding window
    onClose();
  };

  return (
    <div className="start-menu-overlay" onClick={onClose}>
      <div className={`start-menu ${isDarkMode ? 'dark' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="start-menu-header">
          <div className="user-info">
            <div className="user-avatar">PA</div>
            <div className="user-details">
              <div className="user-name">Prafful Agrawal</div>
              <div className="user-status">AI/ML Engineer</div>
            </div>
          </div>
        </div>
        
        <div className="start-menu-separator"></div>
        
        <div className="start-menu-items">
          {menuItems.map(item => (
            <button
              key={item.id}
              className="start-menu-item"
              onClick={() => handleMenuClick(item)}
            >
              <span className="menu-item-icon">{item.icon}</span>
              <span className="menu-item-label">{item.label}</span>
            </button>
          ))}
        </div>
        
        <div className="start-menu-separator"></div>
        
        <div className="start-menu-system">
          <button className="start-menu-item">
            <span className="menu-item-icon">⚙️</span>
            <span className="menu-item-label">Settings</span>
          </button>
          <button className="start-menu-item">
            <span className="menu-item-icon">🔍</span>
            <span className="menu-item-label">Search</span>
          </button>
          <button className="start-menu-item">
            <span className="menu-item-icon">❓</span>
            <span className="menu-item-label">Help</span>
          </button>
        </div>
        
        <div className="start-menu-footer">
          <button className="start-menu-item power-button">
            <span className="menu-item-icon">🔌</span>
            <span className="menu-item-label">Log Off</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StartMenu;