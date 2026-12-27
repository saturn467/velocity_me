import { decks } from "@/public/data";
import { DecksClient } from "./decksClient";

type Props = {
    searchParams: Promise<{
        slotId?: string;
    }>;
};

export default async function DecksPage({ searchParams }: Props) {
    const { slotId } = await searchParams;

    return <DecksClient decks={decks} slotId={slotId} />;
}