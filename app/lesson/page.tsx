"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// in real thing query params deckId and lessons completed and server actions will bring this
const questions = [
    {id: 1, question: "cat", options: ["chat", "chien", "oiseau", "cochon"], answer: "cat"},
    {id: 2, front: "dog", back: "chien"},
]


export default function QuizPage() {
    const router = useRouter();

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

    // Questions that need to be repeated
    const [incorrectQuestions, setIncorrectQuestions] = useState<typeof questions>([]);

    // Current question queue
    const [questionQueue, setQuestionQueue] = useState(questions);

    const question = questionQueue[currentQuestion];

    function checkAnswer() {
        if (!selectedAnswer) return;

        const correct = selectedAnswer === question.answer;

        setIsCorrect(correct);

        if (!correct) {
            setIncorrectQuestions((previous) => [...previous, question]);
        }
    }

    function nextQuestion() {
        // If there are more questions in the current queue
        if (currentQuestion < questionQueue.length - 1) {
            setCurrentQuestion((previous) => previous + 1);
            setSelectedAnswer(null);
            setIsCorrect(null);
            return;
        }

        // All questions have been answered.
        // Repeat incorrect questions if there are any.
        if (incorrectQuestions.length > 0) {
            setQuestionQueue(incorrectQuestions);
            setIncorrectQuestions([]);
            setCurrentQuestion(0);
            setSelectedAnswer(null);
            setIsCorrect(null);
            return;
        }

        // Everything has been answered correctly
        router.push("/");
    }

    return (
        <main>
            <h1>
                Question {currentQuestion + 1} / {questionQueue.length}
            </h1>

            <h2>{question.question}</h2>

            <div>
                {question.options.map((option) => (
                    <button
                        key={option}
                        onClick={() => {
                            if (isCorrect === null) {
                                setSelectedAnswer(option);
                            }
                        }}
                        disabled={isCorrect !== null}
                        style={{
                            backgroundColor:
                                isCorrect !== null && option === selectedAnswer
                                    ? isCorrect
                                        ? "green"
                                        : "red"
                                    : selectedAnswer === option
                                        ? "lightblue"
                                        : "white",
                        }}
                    >
                        {option}
                    </button>
                ))}
            </div>

            {isCorrect === null ? (
                <button
                    onClick={checkAnswer}
                    disabled={!selectedAnswer}
                >
                    Check answer
                </button>
            ) : (
                <button onClick={nextQuestion}>
                    Continue
                </button>
            )}
        </main>
    );
}