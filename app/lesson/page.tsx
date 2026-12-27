import { Suspense } from "react";
import { questions } from "@/lib/data";
import LessonClient from "./LessonClient";

type Props = {
    searchParams: Promise<{
        deckId?: string;
        lesson?: string;
    }>;
};

async function LessonPageContent({ searchParams }: Props) {
    const { deckId, lesson } = await searchParams;

    return (
        <LessonClient
            questions={questions}
            deckId={deckId}
            lessonNumber={Number(lesson ?? 1)}
        />
    );
}

export default function LessonPage(props: Props) {
    return (
        <Suspense fallback={<p>Loading lesson...</p>}>
            <LessonPageContent searchParams={props.searchParams} />
        </Suspense>
    );
}
