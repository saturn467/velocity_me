"use client";

import { useState } from "react";

const flashcards = [
    {
        id: 1,
        front: "Bonjour",
        back: "Hello",
    },
    {
        id: 2,
        front: "Merci",
        back: "Thank you",
    },
    {
        id: 3,
        front: "Au revoir",
        back: "Goodbye",
    },
    {
        id: 4,
        front: "Cependant",
        back: "However",
    },
    {
        id: 5,
        front: "Pourtant",
        back: "Nevertheless",
    },
];

export default function FlashcardReview() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isRevealed, setIsRevealed] = useState(false);
    const [completedCards, setCompletedCards] = useState(0);

    const currentCard = flashcards[currentIndex];

    function handleReview() {
        setCompletedCards((prev) => prev + 1);
        setIsRevealed(false);
        setCurrentIndex((prev) => prev + 1);
    }

    // Completion screen
    if (currentIndex >= flashcards.length) {
        return (
            <main>
                <h1>Review completed!</h1>
                <p>You reviewed {completedCards} cards.</p>

                <button
                    onClick={() => {
                        setCurrentIndex(0);
                        setCompletedCards(0);
                        setIsRevealed(false);
                    }}
                >
                    Review again
                </button>
            </main>
        );
    }

    return (
        <main>
            <h1>Flashcard Review</h1>

            <p>
                Card {currentIndex + 1} of {flashcards.length}
            </p>

            <div>
                <h2>
                    {isRevealed
                        ? currentCard.back
                        : currentCard.front}
                </h2>
            </div>

            {!isRevealed ? (
                <button onClick={() => setIsRevealed(true)}>
                    Reveal answer
                </button>
            ) : (
                <div>
                    <button onClick={handleReview}>
                        Again
                    </button>

                    <button onClick={handleReview}>
                        Hard
                    </button>

                    <button onClick={handleReview}>
                        Good
                    </button>
                </div>
            )}
        </main>
    );
}