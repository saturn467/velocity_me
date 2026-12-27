import { questions } from "@/public/data";
import LessonClient from "./lesson_client";

type Props = {
    searchParams: Promise<{
        deckId?: string;
        lesson?: string;
    }>;
};

export default async function LessonPage({ searchParams }: Props) {
    const { deckId, lesson } = await searchParams;

    return (
        <LessonClient
            questions={questions}
            deckId={deckId}
            lessonNumber={Number(lesson ?? 1)}
        />
    );
}