import { useState } from "react";
import "./Quiz.css";

const questions = [
    {
        question: "What matters most to you?",
        answers: [
            { text: "Protecting the people I love", character: "deku" },
            { text: "Becoming the strongest", character: "bakugo" },
            { text: "Finding my own identity", character: "todoroki" },
            { text: "Making everyone happy", character: "uraraka" }
        ]
    },
    {
        question: "How do you handle challenges?",
        answers: [
            { text: "I think carefully before acting", character: "deku" },
            { text: "I face them head-on", character: "bakugo" },
            { text: "I stay calm and focused", character: "todoroki" },
            { text: "I keep trying no matter what", character: "kirishima" }
        ]
    },
    {
        question: "Choose your ideal weekend.",
        answers: [
            { text: "Training and improving myself", character: "bakugo" },
            { text: "Spending time with friends", character: "uraraka" },
            { text: "Reading and researching", character: "deku" },
            { text: "Peace and quiet", character: "todoroki" }
        ]
    },
    {
        question: "What is your biggest strength?",
        answers: [
            { text: "Determination", character: "bakugo" },
            { text: "Kindness", character: "uraraka" },
            { text: "Intelligence", character: "deku" },
            { text: "Resilience", character: "kirishima" }
        ]
    },
    {
        question: "What would your friends call you?",
        answers: [
            { text: "The responsible one", character: "deku" },
            { text: "The fearless one", character: "bakugo" },
            { text: "The quiet one", character: "todoroki" },
            { text: "The cheerful one", character: "uraraka" }
        ]
    },
    {
        question: "What would you do during a crisis?",
        answers: [
            { text: "Find a way to save everyone", character: "deku" },
            { text: "Take charge immediately", character: "bakugo" },
            { text: "Stay composed and analyse", character: "todoroki" },
            { text: "Support everyone around me", character: "kirishima" }
        ]
    },
    {
        question: "Choose a hero motto.",
        answers: [
            { text: "Never give up on helping others", character: "deku" },
            { text: "I will always be number one", character: "bakugo" },
            { text: "My future is mine to decide", character: "todoroki" },
            { text: "True strength means standing together", character: "kirishima" }
        ]
    }
];

const results = {
    deku: {
        name: "Izuku Midoriya",
        hero: "Deku",
        description: "You are compassionate, determined and always willing to help others. Your courage grows even when you feel afraid.",
        emoji: "💚"
    },
    bakugo: {
        name: "Katsuki Bakugo",
        hero: "Great Explosion Murder God Dynamight",
        description: "You are ambitious, competitive and incredibly determined. You never settle for less than your best.",
        emoji: "💥"
    },
    todoroki: {
        name: "Shoto Todoroki",
        hero: "Shoto",
        description: "You are calm, thoughtful and independent. You believe in discovering your own path.",
        emoji: "❄️"
    },
    uraraka: {
        name: "Ochaco Uraraka",
        hero: "Uravity",
        description: "You are warm-hearted, optimistic and supportive. You find strength in caring for others.",
        emoji: "💗"
    },
    kirishima: {
        name: "Eijiro Kirishima",
        hero: "Red Riot",
        description: "You are loyal, brave and dependable. You believe in standing strong for the people around you.",
        emoji: "❤️"
    }
};

function Quiz({ onBack }) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [result, setResult] = useState(null);

    const selectAnswer = (character) => {
        const updatedAnswers = [...answers];
        updatedAnswers[currentQuestion] = character;
        setAnswers(updatedAnswers);
    };

    const nextQuestion = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            const scores = {};

            answers.forEach((character) => {
                scores[character] = (scores[character] || 0) + 1;
            });

            const winner = Object.keys(scores).reduce((a, b) =>
                scores[a] >= scores[b] ? a : b
            );

            setResult(results[winner]);
        }
    };

    const restartQuiz = () => {
        setCurrentQuestion(0);
        setAnswers([]);
        setResult(null);
    };

    return (
        <div className="quiz-page">

            <nav className="quiz-navbar">
                <h2>HERO ARCHIVE</h2>
                <button onClick={onBack}>← Back Home</button>
            </nav>

            <div className="quiz-container">

                {!result ? (
                    <>
                        <span className="quiz-label">U.A. PERSONALITY TEST</span>

                        <h1>WHICH HERO <span>ARE YOU?</span></h1>

                        <p className="quiz-subtitle">
                            Discover your true hero personality.
                        </p>

                        <div className="quiz-progress">
                            <div
                                style={{
                                    width: `${((currentQuestion + 1) / questions.length) * 100}%`
                                }}
                            ></div>
                        </div>

                        <p className="question-count">
                            QUESTION {currentQuestion + 1} / {questions.length}
                        </p>

                        <div className="question-card">
                            <h2>{questions[currentQuestion].question}</h2>

                            <div className="answer-list">
                                {questions[currentQuestion].answers.map((answer, index) => (
                                    <button
                                        key={index}
                                        className={
                                            answers[currentQuestion] === answer.character
                                                ? "answer-option selected"
                                                : "answer-option"
                                        }
                                        onClick={() => selectAnswer(answer.character)}
                                    >
                                        {answer.text}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="quiz-buttons">

                            <button
                                onClick={() => setCurrentQuestion(currentQuestion - 1)}
                                disabled={currentQuestion === 0}
                            >
                                ← Previous
                            </button>

                            <button
                                onClick={nextQuestion}
                                disabled={!answers[currentQuestion]}
                            >
                                {currentQuestion === questions.length - 1
                                    ? "Reveal My Hero →"
                                    : "Next Question →"}
                            </button>

                        </div>
                    </>
                ) : (
                    <div className="quiz-result">

                        <span className="quiz-label">YOUR HERO IDENTITY</span>

                        <h1>YOU ARE...</h1>

                        <div className="result-emoji">{result.emoji}</div>

                        <h2>{result.name}</h2>

                        <h3>{result.hero}</h3>

                        <p>{result.description}</p>

                        <button onClick={restartQuiz}>
                            ↻ Take Quiz Again
                        </button>

                    </div>
                )}

            </div>
        </div>
    );
}

export default Quiz;