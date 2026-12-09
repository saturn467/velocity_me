import LearningPathItem from "./learning-path-item-button";

export type LearningPathItem = {
    id: number;
    name: string;
    deckId: number;
    lessonsCompleted: number;
    unlocked: boolean;
};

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
                    <LearningPathItem
                        key={slot.id}
                        name={slot.name}
                        unlocked={slot.unlocked}
                        nextLesson={nextLesson}
                        href={href}
                    />
                );
            })}
        </div>
    );
}
