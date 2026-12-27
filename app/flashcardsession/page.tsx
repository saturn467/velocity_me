import { flashcards } from "@/lib/data";
import { FlashcardSessionClient } from "./FlashcardSessionClient";

export default function FlashcardSessionPage() {
    return <FlashcardSessionClient cards={flashcards} />;
}