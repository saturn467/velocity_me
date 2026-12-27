"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { LessonQuestion } from "@/public/data";

type Props = {
    questions: LessonQuestion[];
    deckId?: string;
    lessonNumber: number;
};

export default function LessonClient({ questions, deckId, lessonNumber }: Props) {
    const router = useRouter();
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [isRevealed, setIsRevealed] = useState(false);
    const [incorrectQuestions, setIncorrectQuestions] = useState<LessonQuestion[]>([]);
    const [questionQueue, setQuestionQueue] = useState(questions);
    const question = questionQueue[currentQuestion];

    function advanceQuestion() {
        if (currentQuestion < questionQueue.length - 1) {
            setCurrentQuestion((index) => index + 1);
            setSelectedAnswer(null);
            setIsCorrect(null);
            setIsRevealed(false);
            return;
        }

        if (incorrectQuestions.length > 0) {
            setQuestionQueue(incorrectQuestions);
            setIncorrectQuestions([]);
            setCurrentQuestion(0);
            setSelectedAnswer(null);
            setIsCorrect(null);
            setIsRevealed(false);
            return;
        }

        // TODO: Replace with the lesson-completion DAL action.
        router.push("/");
    }

    function checkAnswer() {
        if (!selectedAnswer || question?.type !== "multiple-choice") return;

        const correct = selectedAnswer === question.answer;
        setIsCorrect(correct);
        if (!correct) setIncorrectQuestions((previous) => [...previous, question]);
    }

    if (!question) {
        return (
            <main>
                <h1>Lesson completed</h1>
                <p>All questions completed.</p>
                <button type="button" onClick={() => router.push("/")}>Return home</button>
            </main>
        );
    }

    return (
        <main>
            <h1>Lesson {lessonNumber}</h1>
            {deckId && <p>Deck {deckId}</p>}
            <p>Question {currentQuestion + 1} / {questionQueue.length}</p>

            {question.type === "multiple-choice" ? (
                <>
                    <h2>{question.question}</h2>
                    <div>
                        {question.options.map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => {
                                    if (isCorrect === null) setSelectedAnswer(option);
                                }}
                                disabled={isCorrect !== null}
                                aria-pressed={selectedAnswer === option}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                    {isCorrect === null ? (
                        <button type="button" onClick={checkAnswer} disabled={!selectedAnswer}>
                            Check answer
                        </button>
                    ) : (
                        <button type="button" onClick={advanceQuestion}>Continue</button>
                    )}
                </>
            ) : (
                <>
                    <h2>{question.front}</h2>
                    {isRevealed ? (
                        <>
                            <p>{question.back}</p>
                            <button type="button" onClick={advanceQuestion}>Continue</button>
                        </>
                    ) : (
                        <button type="button" onClick={() => setIsRevealed(true)}>Reveal answer</button>
                    )}
                </>
            )}
        </main>
    );
}