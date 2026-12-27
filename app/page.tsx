import LearningPath from "@/components/LearningPath";
import { slots } from "@/lib/data";

export default function HomePage() {
    return (
        <main>
            <h1>Home</h1>
            <LearningPath items={slots} />
        </main>
    );
}