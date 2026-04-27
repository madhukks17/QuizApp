import React, { useState, useEffect } from 'react';
import { getAllQuestions } from '../services/QuizService';

function Quiz() {
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        getAllQuestions().then(res => setQuestions(res.data));
    }, []);

    const handleAnswer = (option) => {
        setSelected(option);
        if (option === questions[currentIndex].rightAnswer) {
            setScore(score + 1);
        }
        setTimeout(() => {
            setSelected(null);
            if (currentIndex + 1 < questions.length) {
                setCurrentIndex(currentIndex + 1);
            } else {
                setFinished(true);
            }
        }, 1000);
    };

    if (!questions.length) return <p>Loading questions...</p>;

    if (finished) return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Quiz Completed! 🎉</h2>
            <h3>Your Score: {score} / {questions.length}</h3>
            <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
    );

    const q = questions[currentIndex];

    return (
        <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px' }}>
            <h4>Question {currentIndex + 1} of {questions.length}</h4>
            <h3>{q.questionTitle}</h3>
            <div>
                {[q.option1, q.option2, q.option3, q.option4].map((opt) => (
                    <button
                        key={opt}
                        onClick={() => handleAnswer(opt)}
                        disabled={selected !== null}
                        style={{
                            display: 'block',
                            width: '100%',
                            padding: '12px',
                            marginBottom: '10px',
                            cursor: selected ? 'not-allowed' : 'pointer',
                            backgroundColor: selected === opt
                                ? opt === q.rightAnswer ? '#90EE90' : '#FF6B6B'
                                : '#f0f0f0',
                            border: '1px solid #ccc',
                            borderRadius: '8px',
                            fontSize: '16px'
                        }}
                    >
                        {opt}
                    </button>
                ))}
            </div>
            <p>Score: {score}</p>
        </div>
    );
}

export default Quiz;