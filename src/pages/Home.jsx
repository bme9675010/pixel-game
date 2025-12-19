import React, { useState } from 'react';
import PixelButton from '../components/PixelButton';
import PixelCard from '../components/PixelCard';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [userId, setUserId] = useState('');
    const navigate = useNavigate();

    const handleStart = () => {
        if (userId.trim()) {
            localStorage.setItem('pixel_game_user_id', userId);
            navigate('/quiz');
        }
    };

    return (
        <div className="pixel-container">
            <h1 style={{ color: 'var(--pixel-primary)', textShadow: '4px 4px #000', fontSize: '3rem', marginBottom: '2rem' }}>
                RETRO QUIZ
            </h1>
            <PixelCard>
                <p style={{ marginBottom: '20px' }}>ENTER YOUR ID TO START</p>
                <input
                    type="text"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    style={{
                        border: '4px solid #fff',
                        backgroundColor: '#000',
                        color: '#fff',
                        padding: '10px',
                        fontSize: '1.5rem',
                        width: '100%',
                        marginBottom: '20px',
                        textAlign: 'center'
                    }}
                    placeholder="PLAYER 1"
                />
                <PixelButton onClick={handleStart} disabled={!userId.trim()}>
                    INSERT COIN
                </PixelButton>
            </PixelCard>
        </div>
    );
};

export default Home;
