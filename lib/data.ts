// Shared placeholder data used by the application routes.

export type LearningPathItem = {
    id: number;
    name: string;
    deckId: number;
    deckName: string;
    lessonsCompleted: number;
    unlocked: boolean;
};

export type Flashcard = {
    id: number;
    front: string;
    back: string;
};

export type MultipleChoiceQuestion = {
    type: "multiple-choice";
    id: number;
    question: string;
    options: string[];
    answer: string;
};

export type FlashcardQuestion = {
    type: "flashcard";
    id: number;
    front: string;
    back: string;
};

export type LessonQuestion = MultipleChoiceQuestion | FlashcardQuestion;

export type PlaceholderDeck = {
    id: number;
    name: string;
    themes: string[];
};

export type DeckWord = {
    english: string;
    french: string;
};

export const slots: LearningPathItem[] = [
    {
        id: 1,
        name: "Slot 1",
        deckId: 101,
        deckName: "French Food Vocabulary",
        lessonsCompleted: 2,
        unlocked: true,
    },
    {
        id: 2,
        name: "Slot 2",
        deckId: 102,
        deckName: "French Travel Vocabulary",
        lessonsCompleted: 4,
        unlocked: true,
    },
    {
        id: 3,
        name: "Slot 3",
        deckId: 103,
        deckName: "French Business Vocabulary",
        lessonsCompleted: 0,
        unlocked: false,
    },
];

export const flashcards: Flashcard[] = [
    { id: 1, front: "Bonjour", back: "Hello" },
    { id: 2, front: "Merci", back: "Thank you" },
    { id: 3, front: "Au revoir", back: "Goodbye" },
    { id: 4, front: "Cependant", back: "However" },
    { id: 5, front: "Pourtant", back: "Nevertheless" },
];

// These question types are illustrative; lesson generation will replace them later.
export const questions: LessonQuestion[] = [
    {
        type: "multiple-choice",
        id: 1,
        question: "cat",
        options: ["chat", "chien", "oiseau", "cochon"],
        answer: "chat",
    },
    {
        type: "flashcard",
        id: 2,
        front: "dog",
        back: "chien",
    },
];

export const decks: PlaceholderDeck[] = [
    {
        name: "ggg",
        id: 1,
        themes: ["love", "death", "robots"],
    },
];

export const deckWords: DeckWord[] = [
    { english: "cat", french: "chat" },
];