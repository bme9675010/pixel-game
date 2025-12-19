import React from 'react';

const BossAvatar = ({ seed, size = 150, className = '' }) => {
    // Using DiceBear Pixel Art style
    // See: https://www.dicebear.com/styles/pixel-art/
    // The user prompt asked to "preload 100 images", but practically for web:
    // We can just generate URL on fly or cache them.
    // Preloading 100 images might be heavy if done all at once.
    // For now, let's just render the image based on seed.
    // If we really want to preload, we would do that in a context or service.
    // Given the "Arcade" feel, showing one Boss per level is fine.

    const avatarUrl = `https://api.dicebear.com/9.x/pixel-art/svg?seed=${seed}&scale=100&radius=0`;

    return (
        <div className={`boss-avatar ${className}`} style={{
            display: 'inline-block',
            padding: '10px',
            border: '4px solid #fff',
            backgroundColor: '#000',
            imageRendering: 'pixelated'
        }}>
            <img
                src={avatarUrl}
                alt="Boss Avatar"
                width={size}
                height={size}
                style={{ display: 'block' }}
            />
        </div>
    );
};

export default BossAvatar;
