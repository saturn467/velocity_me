
import LearningPath, {
    type LearningPathItem,
} from "@/components/learning-path";

// Placeholder data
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

export default function HomePage() {
    return (
        <main>
            <h1>Home</h1>
            <LearningPath items={slots} />
        </main>
    );
}

