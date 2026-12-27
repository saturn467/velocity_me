import { Suspense } from "react";
import { decks } from "@/lib/data";
import { DecksClient } from "./DecksClient";

type Props = {
    searchParams: Promise<{
        slotId?: string;
    }>;
};

async function DecksPageContent({ searchParams }: Props) {
    const { slotId } = await searchParams;

    return <DecksClient decks={decks} slotId={slotId} />;
}

export default function DecksPage(props: Props) {
    return (
        <Suspense fallback={<p>Loading decks...</p>}>
            <DecksPageContent searchParams={props.searchParams} />
        </Suspense>
    );
}
