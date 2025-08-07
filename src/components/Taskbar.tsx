import React from 'react';
import { WindowData } from '../types/Window';
import '../styles/Taskbar.css';

interface TaskbarProps {
  windows: WindowData[];
  onStartClick: () => void;
  onWindowClick: (id: string) => void;
  isStartMenuOpen: boolean;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

const Taskbar: React.FC<TaskbarProps> = ({ 
  windows, 
  onStartClick, 
  onWindowClick, 
  isStartMenuOpen,
  isDarkMode,
  onToggleDarkMode
}) => {
  const currentTime = new Date().toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div className={`taskbar ${isDarkMode ? 'dark' : ''}`}>
      <button 
        className={`start-button ${isStartMenuOpen ? 'active' : ''}`}
        onClick={onStartClick}
      >
        <span className="start-button-icon">🪟</span>
        <span className="start-button-text">Start</span>
      </button>
      
      <div className="taskbar-separator"></div>
      
      <div className="window-buttons">
        {windows.map(window => (
          <button
            key={window.id}
            className={`window-button ${window.isMinimized ? 'minimized' : 'active'}`}
            onClick={() => onWindowClick(window.id)}
            title={window.title}
          >
            <span className="window-button-icon">📁</span>
            <span className="window-button-text">{window.title}</span>
          </button>
        ))}
      </div>
      
      <div className="system-tray">
        <button 
          className="dark-mode-toggle"
          onClick={onToggleDarkMode}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
        <div className="notification-area">
          <span className="system-icon">🔊</span>
          <span className="system-icon">🌐</span>
        </div>
        <div className="clock">
          {currentTime}
        </div>
      </div>
    </div>
  );
};

export default Taskbar;