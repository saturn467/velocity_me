"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { decks } from "@/lib/db/schema";
import Link from "next/link";

type Deck = typeof decks.$inferSelect;

type Props = {
    decks: Deck[];
    slotId?: string;
    tags: string[];
    search: string;
    selectedTag: string;
    currentPage: number;
    totalPages: number;
    total: number;
};

export function CatalogClient({
                                  decks,
                                    slotId,
                                  tags,
                                  search,
                                  selectedTag,
                                  currentPage,
                                  totalPages,
                                  total,
                              }: Props) {
    const router = useRouter();
    const pathname = usePathname();

    const [searchInput, setSearchInput] = useState(search);
    const [tagInput, setTagInput] = useState(selectedTag);

    function updateCatalog(page = 1) {
        const params = new URLSearchParams();

        if (searchInput.trim()) {
            params.set("search", searchInput.trim());
        }

        if (tagInput) {
            params.set("tag", tagInput);
        }

        params.set("page", String(page));

        router.push(`${pathname}?${params.toString()}`);
    }



    return (
        <main>
            <h1>Vocabulary catalogue</h1>

            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    updateCatalog();
                }}
            >
                <input
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                    placeholder="Search decks or vocabulary..."
                />

                <select
                    value={tagInput}
                    onChange={(event) => setTagInput(event.target.value)}
                >
                    <option value="">All categories</option>

                    {tags.map((tag) => (
                        <option key={tag} value={tag}>
                            {tag}
                        </option>
                    ))}
                </select>

                <button type="submit">
                    Search
                </button>
            </form>

            <p>{total} decks found</p>

            <div>
                {decks.map((deck) => {
                    const href = slotId
                        ? `/deck/${deck.id}?slotId=${encodeURIComponent(slotId)}`
                        : `/deck/${deck.id}`;

                    return (
                        <Link key={deck.id} href={href}>
                            {deck.name}
                        </Link>
                    );
                })}
            </div>

            <div>
                <button
                    onClick={() => updateCatalog(currentPage - 1)}
                    disabled={currentPage <= 1}
                >
                    Previous
                </button>

                <span>
                    Page {currentPage} of {totalPages}
                </span>

                <button
                    onClick={() => updateCatalog(currentPage + 1)}
                    disabled={currentPage >= totalPages}
                >
                    Next
                </button>
            </div>
        </main>
    );
}