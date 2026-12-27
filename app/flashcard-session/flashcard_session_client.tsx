"use client";

import { useState } from "react";
import type { Flashcard } from "@/public/data";

type Props = {
    cards: Flashcard[];
};

export function FlashcardSessionClient({ cards }: Props) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isRevealed, setIsRevealed] = useState(false);
    const [completedCards, setCompletedCards] = useState(0);
    const currentCard = cards[currentIndex];

    function handleReview() {
        setCompletedCards((previous) => previous + 1);
        setIsRevealed(false);
        setCurrentIndex((previous) => previous + 1);
        // TODO: Replace this dummy handler with the flashcard review DAL action.
        // No review schedule or persistent progress is modified in this MVP.
    }

    if (!currentCard) {
        return (
            <main>
                <h1>Review completed!</h1>
                <p>You reviewed {completedCards} cards.</p>
                <button type="button" onClick={() => {
                    setCurrentIndex(0);
                    setCompletedCards(0);
                    setIsRevealed(false);
                }}>
                    Review again
                </button>
            </main>
        );
    }

    return (
        <main>
            <h1>Flashcard Review</h1>
            <p>Card {currentIndex + 1} of {cards.length}</p>
            <div><h2>{isRevealed ? currentCard.back : currentCard.front}</h2></div>
            {!isRevealed ? (
                <button type="button" onClick={() => setIsRevealed(true)}>Reveal answer</button>
            ) : (
                <div>
                    <button type="button" onClick={handleReview}>Again</button>
                    <button type="button" onClick={handleReview}>Hard</button>
                    <button type="button" onClick={handleReview}>Good</button>
                </div>
            )}
        </main>
    );
}