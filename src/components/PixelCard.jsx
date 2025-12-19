import React from 'react';

const PixelCard = ({ children, className = '' }) => {
    const style = {
        border: '4px solid #fff',
        boxShadow: '8px 8px 0px #000',
        padding: '2rem',
        backgroundColor: '#333',
        maxWidth: '100%',
        width: '100%',
    };

    return (
        <div className={`pixel-card ${className}`} style={style}>
            {children}
        </div>
    );
};

export default PixelCard;
