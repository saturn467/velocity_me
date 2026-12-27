import { flashcards } from "@/public/data";
import { FlashcardSessionClient } from "./flashcard_session_client";

export default function FlashcardSessionPage() {
    return <FlashcardSessionClient cards={flashcards} />;
}