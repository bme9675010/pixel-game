import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import PixelCard from '../components/PixelCard';
import PixelButton from '../components/PixelButton';

const Result = () => {
    const location = useLocation();
    const resultData = location.state?.result;
    const stats = location.state?.stats;
    const threshold = parseInt(import.meta.env.VITE_PASS_THRESHOLD || 3);

    // If no state (direct access), redirect home
    if (!resultData) {
        return (
            <div className="pixel-container">
                <PixelCard>
                    <p>No result data found.</p>
                    <Link to="/" style={{ color: '#fff' }}>Return Home</Link>
                </PixelCard>
            </div>
        );
    }

    const { score, correctCount, total } = resultData;
    const isPass = correctCount >= threshold;

    return (
        <div className="pixel-container">
            <PixelCard>
                <h1 style={{
                    color: isPass ? 'var(--pixel-primary)' : 'red',
                    textShadow: '4px 4px #000',
                    fontSize: '3rem',
                    marginBottom: '20px'
                }}>
                    {isPass ? "MISSION CLEAR" : "GAME OVER"}
                </h1>

                <div style={{ fontSize: '1.5rem', marginBottom: '30px' }}>
                    SCORE: {score}
                </div>

                <div style={{ marginBottom: '30px', lineHeight: '1.8' }}>
                    <p>CORRECT: {correctCount} / {total}</p>
                    <p>THRESHOLD: {threshold}</p>
                    <p style={{ marginTop: '10px', color: isPass ? '#0f0' : '#f00' }}>
                        {isPass ? "YOU ARE A PIXEL MASTER!" : "TRY AGAIN!"}
                    </p>
                </div>

                <Link to="/">
                    <PixelButton>
                        BACK TO TITLE
                    </PixelButton>
                </Link>
            </PixelCard>
        </div>
    );
};

export default Result;
