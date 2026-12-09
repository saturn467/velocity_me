
"use client";

import { useState } from "react";
import Link from "next/link";

type Props = {
    name: string;
    unlocked: boolean;
    nextLesson: number;
    href?: string;
};

export default function LearningPathItem({
                                                   name,
                                                   unlocked,
                                                   nextLesson,
                                                   href,
                                               }: Props) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="learning-path-item">
            <button
                type="button"
                disabled={!unlocked}
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
            >
                {name}
            </button>

            {isOpen && (
                <div className="learning-path-popover">
                    {href ? (
                        <>
                            <h3>{name}</h3>
                            <p>Lesson {nextLesson} of 6</p>

                            <Link href={href}>
                                Start lesson
                            </Link>
                        </>
                    ) : (
                        <p>You have completed all 6 lessons!</p>
                    )}

                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                    >
                        Close
                    </button>
                </div>
            )}
        </div>
    );
}
