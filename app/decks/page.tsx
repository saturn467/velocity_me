import { decks } from "@/lib/data";
import { DecksClient } from "./DecksClient";

type Props = {
    searchParams: Promise<{
        slotId?: string;
    }>;
};

export default async function DecksPage({ searchParams }: Props) {
    const { slotId } = await searchParams;

    return <DecksClient decks={decks} slotId={slotId} />;
}