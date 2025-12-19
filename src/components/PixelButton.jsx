import React from 'react';

const PixelButton = ({ children, onClick, disabled = false, className = '' }) => {
  const baseStyle = {
    backgroundColor: 'var(--pixel-primary)',
    color: '#000',
    border: '4px solid #fff',
    borderBottom: '8px solid #bbb', // 3D effect
    borderRight: '8px solid #bbb', // 3D effect
    padding: '10px 20px',
    fontSize: '1.2rem',
    textTransform: 'uppercase',
    marginTop: '10px',
    position: 'relative',
    transition: 'all 0.1s',
  };

  const activeStyle = {
    transform: 'translate(4px, 4px)',
    borderBottom: '4px solid #bbb',
    borderRight: '4px solid #bbb',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`pixel-btn ${className}`}
      style={baseStyle}
      onMouseDown={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = activeStyle.transform;
          e.currentTarget.style.borderBottom = activeStyle.borderBottom;
          e.currentTarget.style.borderRight = activeStyle.borderRight;
        }
      }}
      onMouseUp={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'none';
          e.currentTarget.style.borderBottom = baseStyle.borderBottom;
          e.currentTarget.style.borderRight = baseStyle.borderRight;
        }
      }}
      onMouseLeave={(e) => {
         e.currentTarget.style.transform = 'none';
         e.currentTarget.style.borderBottom = baseStyle.borderBottom;
         e.currentTarget.style.borderRight = baseStyle.borderRight;
      }}
    >
      {children}
    </button>
  );
};

export default PixelButton;
