import React from 'react';
import PixelButton from './PixelButton';
import PixelCard from './PixelCard';
import BossAvatar from './BossAvatar';

const QuestionCard = ({
    question,
    currentQuestionIndex,
    totalQuestions,
    onAnswer,
    bossSeed
}) => {
    // question format: { id, q, options: ["A", "B", "C", "D"] }

    return (
        <div style={{ width: '100%', maxWidth: '800px' }}>
            <div style={{ marginBottom: '20px' }}>
                <BossAvatar seed={bossSeed} size={120} />
                <div style={{ marginTop: '10px', fontSize: '0.8rem', color: '#888' }}>
                    BOSS #{currentQuestionIndex + 1}
                </div>
            </div>

            <PixelCard>
                <div style={{
                    marginBottom: '2rem',
                    fontSize: '1.2rem',
                    lineHeight: '1.6',
                    minHeight: '80px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    {question.q}
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '15px'
                }}>
                    {question.options.map((opt, idx) => (
                        <PixelButton
                            key={idx}
                            onClick={() => onAnswer(opt)}
                            className="option-btn"
                        >
                            {opt}
                        </PixelButton>
                    ))}
                </div>

                <div style={{ marginTop: '20px', textAlign: 'right', fontSize: '0.8rem' }}>
                    LEVEL {currentQuestionIndex + 1} / {totalQuestions}
                </div>
            </PixelCard>
        </div>
    );
};

export default QuestionCard;
