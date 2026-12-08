type Props = {
    params: Promise<{
        deckId: string;
    }>;
    searchParams: Promise<{
        slotId?: string;
    }>;
};

const async Page = ({
                        params,
                        searchParams,
                    }: Props) => {
    const {deckId} = await params;
    const {slotId} = await searchParams;
    const words = [{front: "chat", back: "cat"}]; //will be query
    return (
        <div>
            <h1>words table goes here</h1>
            {slotId && (
                <form action={assignDeckToSlot}>
                    <input type="hidden" name="deckId" value={deckid} />
                    <input type="hidden" name="slotId" value={slotId} />

                    <button type="submit">
                        Add deck
                    </button>
                </form>
            )}
        </div>
    );
}