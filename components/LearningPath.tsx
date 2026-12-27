import LearningPathPopover from "./LearningPathPopover";
import type { LearningPathItem } from "@/public/data";

type LearningPathProps = {
    items: LearningPathItem[];
};

export default function LearningPath({ items }: LearningPathProps) {
    return (
        <div className="learning-path">
            {items.map((slot) => {
                const nextLesson = slot.lessonsCompleted + 1;
                const allLessonsCompleted = nextLesson > 6;
                const href = allLessonsCompleted
                    ? undefined
                    : `/lesson?deckId=${slot.deckId}&lesson=${nextLesson}`;

                return (
                    <LearningPathPopover
                        key={slot.id}
                        name={slot.name}
                        deckName={slot.deckName}
                        unlocked={slot.unlocked}
                        nextLesson={nextLesson}
                        href={href}
                    />
                );
            })}
        </div>
    );
}