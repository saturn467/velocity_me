import { deckWords } from "@/public/data";

type Props = {
    params: Promise<{
        deckid: string;
    }>;
    searchParams: Promise<{
        slotId?: string;
    }>;
};

export default async function DeckPage({ params, searchParams }: Props) {
    const { deckid } = await params;
    const { slotId } = await searchParams;

    // Placeholder replacement for the future database mutation.
    async function assignDeckToSlot(formData: FormData) {
        "use server";

        const submittedDeckId = formData.get("deckId");
        const submittedSlotId = formData.get("slotId");

        // TODO: Replace this log with the DAL operation that assigns the deck.
        console.info("Dummy assign deck action", {
            deckId: submittedDeckId,
            slotId: submittedSlotId,
        });
    }

    return (
        <main>
            <h1>Deck {deckid}</h1>
            <h2>Vocabulary</h2>

            <ul>
                {deckWords.map((word) => (
                    <li key={`${word.english}-${word.french}`}>
                        {word.french} — {word.english}
                    </li>
                ))}
            </ul>

            {slotId && (
                <form action={assignDeckToSlot}>
                    <input type="hidden" name="deckId" value={deckid} />
                    <input type="hidden" name="slotId" value={slotId} />
                    <button type="submit">Add deck</button>
                </form>
            )}
        </main>
    );
}