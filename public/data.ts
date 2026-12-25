// 5 kinds of data one for slots one for lesson one for flashcard session one for flashcard route one for decks one for deckwords
import {useState} from "react";

const slots: LearningPathItem[] = [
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

// keep in mind this is produced from a function of cards and lesson number
const questions = [
    {id: 1, question: "cat", options: ["chat", "chien", "oiseau", "cochon"], answer: "cat"},
    {id: 2, front: "dog", back: "chien"},
]

const decks = [
    {
        name: "ggg",
        id: 1,
        themes: ["love","death","robots"]
    }
]

const deckWords = [
    {english: "cat", french: "chat"}
]