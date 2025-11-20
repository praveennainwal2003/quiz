import React, { useState } from 'react';
import Question from './Question';
import './Quez.css';

export default function Quez() {
    const questions = [
        {
            question: "What is React JS?",
            solution: ["A JavaScript library", "A Backend Framework", "A Database", "A CSS Tool"],
            answer: "A JavaScript library"
        },
        {
            question: "What is Node.js used for?",
            solution: ["Frontend UI", "Database", "Server-side JavaScript", "CSS Rendering"],
            answer: "Server-side JavaScript"
        },
        {
            question: "MongoDB stores data in?",
            solution: ["Tables", "Documents (JSON)", "Folders", "Arrays"],
            answer: "Documents (JSON)"
        },
        {
            question: "Express.js is used for?",
            solution: ["Styling", "Backend Routing", "Database Connection", "Hosting"],
            answer: "Backend Routing"
        },
        {
            question: "Which hook manages state in React?",
            solution: ["useEffect", "useState", "useRef", "useMemo"],
            answer: "useState"
        },
        {
            question: "Which tool sends HTTP requests in MERN?",
            solution: ["Axios", "Tailwind", "React", "Socket.io"],
            answer: "Axios"
        },
        {
            question: "Which command creates a React app?",
            solution: ["npm start", "npx create-react-app app", "npm install", "node app.js"],
            answer: "npx create-react-app app"
        },
        {
            question: "React components return?",
            solution: ["CSS", "HTML", "JSX", "XML"],
            answer: "JSX"
        },
        {
            question: "Which part of MERN handles UI?",
            solution: ["Node", "Express", "MongoDB", "React"],
            answer: "React"
        },
        {
            question: "Which keyword creates a schema in MongoDB?",
            solution: ["Schema.create", "new Schema", "mongoose.model", "Mongo.create"],
            answer: "new Schema"
        }
    ];

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [currentAction, setCurrentAction] = useState(null);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    const handleClick = (selectedOption) => {
        setCurrentAction(selectedOption);
    };

    const handleNextQuestion = () => {
        const correctAnswer = questions[currentQuestionIndex].answer;

        if (currentAction === correctAnswer) setScore(score + 1);

        if (currentQuestionIndex === questions.length - 1) setShowResult(true);
        else {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setCurrentAction(null);
        }
    };

    if (showResult) return (
        <div className="App" style={{ textAlign: 'center', marginTop: '100px' }}>
            <h1>Quiz Complete!</h1>
            <h2>Your Score: {score} / {questions.length}</h2>
            <p>{score === questions.length ? "Perfect!" : "Good!"}</p>
            <button className="button" onClick={() => window.location.reload()}>Play Again</button>
        </div>
    );

    const currentQ = questions[currentQuestionIndex];

    return (
        <div className="App">
            <h1>Quiz App</h1>
            <p>Question {currentQuestionIndex + 1} of {questions.length}</p>
    

            <Question
                question={currentQ.question}
                solution={currentQ.solution}
                handleClick={handleClick}
                currentAction={currentAction}
            />

            <p><strong>Selected:</strong> {currentAction || "Answer the question"}</p>

            <button
                disabled={currentAction === null}
                className={currentAction === null ? 'button-disable' : 'button'}
                onClick={handleNextQuestion}
            >
                {currentQuestionIndex === questions.length - 1 ? 'Submit Quiz' : 'Next Question'}
            </button>
        </div>
    );
}