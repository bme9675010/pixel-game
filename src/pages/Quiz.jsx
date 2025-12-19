import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchQuestions, submitResult } from '../api/gas';
import QuestionCard from '../components/QuestionCard';
import PixelCard from '../components/PixelCard';

const Quiz = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [bossSeed, setBossSeed] = useState(Math.random().toString());

    useEffect(() => {
        // Load Game Data
        const loadGame = async () => {
            try {
                // Get question count from env or default
                const count = import.meta.env.VITE_QUESTION_COUNT || 5;
                const data = await fetchQuestions(count);

                if (data && data.length > 0) {
                    setQuestions(data);
                    // Generate new boss seed for first level
                    setBossSeed(Math.random().toString());
                } else {
                    setError("No questions found. Please check configuration.");
                }
            } catch (err) {
                console.error(err);
                setError("Failed to load questions. " + err.message);
            } finally {
                setLoading(false);
            }
        };

        loadGame();
    }, []);

    const handleAnswer = (selectedOption) => {
        const currentQ = questions[currentIndex];

        // Record Answer
        const newAnswers = [
            ...answers,
            { id: currentQ.id, answer: selectedOption }
        ];
        setAnswers(newAnswers);

        // Next Question or Finish
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setBossSeed(Math.random().toString()); // New Boss for new level
        } else {
            finishGame(newAnswers);
        }
    };

    const finishGame = async (finalAnswers) => {
        setLoading(true); // Re-use loading state for submitting
        const userId = localStorage.getItem('pixel_game_user_id') || 'GUEST';

        try {
            const result = await submitResult({
                id: userId,
                answers: finalAnswers
            });

            // Navigate to result with state
            navigate('/result', { state: { result, stats: finalAnswers } });
        } catch (err) {
            console.error(err);
            // Even if submit fails, show local completion?
            // For now show error
            setError("Failed to submit results. " + err.message);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="pixel-container">
                <PixelCard>
                    <h2>LOADING...</h2>
                    <div className="loader" style={{ marginTop: '20px' }}>
                        {/* Simple pixel loader animation can be CSS, but text is fine */}
                        [ ■ ■ ■ ■ ]
                    </div>
                </PixelCard>
            </div>
        );
    }

    if (error) {
        return (
            <div className="pixel-container">
                <PixelCard>
                    <h2 style={{ color: 'red' }}>ERROR</h2>
                    <p>{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        style={{
                            marginTop: '20px',
                            background: 'transparent',
                            border: '2px solid white',
                            color: 'white',
                            padding: '10px',
                            cursor: 'pointer'
                        }}
                    >
                        RETRY
                    </button>
                    <br />
                    <button
                        onClick={() => navigate('/')}
                        style={{
                            marginTop: '10px',
                            background: 'transparent',
                            border: 'none',
                            color: '#888',
                            cursor: 'pointer',
                            textDecoration: 'underline'
                        }}
                    >
                        BACK TO HOME
                    </button>
                </PixelCard>
            </div>
        );
    }

    if (questions.length === 0) return null;

    return (
        <div className="pixel-container">
            <QuestionCard
                question={questions[currentIndex]}
                currentQuestionIndex={currentIndex}
                totalQuestions={questions.length}
                onAnswer={handleAnswer}
                bossSeed={bossSeed}
            />
        </div>
    );
};

export default Quiz;
