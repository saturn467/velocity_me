"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { PlaceholderDeck } from "@/public/data";

type Props = {
    decks: PlaceholderDeck[];
    slotId?: string;
};

export function DecksClient({ decks, slotId }: Props) {
    const [search, setSearch] = useState("");
    const [selectedTheme, setSelectedTheme] = useState("");

    const themes = useMemo(
        () => Array.from(new Set(decks.flatMap((deck) => deck.themes))),
        [decks],
    );

    const filteredDecks = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return decks.filter((deck) => {
            const matchesSearch =
                !normalizedSearch ||
                deck.name.toLowerCase().includes(normalizedSearch) ||
                deck.themes.some((theme) =>
                    theme.toLowerCase().includes(normalizedSearch),
                );

            const matchesTheme =
                !selectedTheme || deck.themes.includes(selectedTheme);

            return matchesSearch && matchesTheme;
        });
    }, [decks, search, selectedTheme]);

    return (
        <main>
            <h1>Vocabulary catalogue</h1>

            <label>
                Search decks
                <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search decks or themes..."
                />
            </label>

            <label>
                Theme
                <select
                    value={selectedTheme}
                    onChange={(event) => setSelectedTheme(event.target.value)}
                >
                    <option value="">All themes</option>
                    {themes.map((theme) => (
                        <option key={theme} value={theme}>
                            {theme}
                        </option>
                    ))}
                </select>
            </label>

            <p>{filteredDecks.length} decks found</p>

            <ul>
                {filteredDecks.map((deck) => {
                    const href = slotId
                        ? `/deck/${deck.id}?slotId=${encodeURIComponent(slotId)}`
                        : `/deck/${deck.id}`;

                    return (
                        <li key={deck.id}>
                            <Link href={href}>{deck.name}</Link>
                            <p>{deck.themes.join(", ")}</p>
                        </li>
                    );
                })}
            </ul>
        </main>
    );
}