import { getCatalog } from "@/lib/catalog/get-catalog";
//what goes in here depends on the rest of the placeholder data for everything else
import { db } from "@/lib/db";
import { decks } from "@/lib/db/schema";
import { CatalogClient } from "./CatalogClient";

type Props = {
    searchParams: Promise<{
        search?: string;
        tag?: string;
        page?: string;
    }>;
};

export default async function CatalogPage({ searchParams }: Props) {
    const params = await searchParams;

    const search = params.search ?? "";
    const tag = params.tag ?? "";

    const parsedPage = Number(params.page ?? 1);
    const page = Number.isInteger(parsedPage) && parsedPage > 0
        ? parsedPage
        : 1;

    const [catalog, tags] = await Promise.all([
        getCatalog({ search, tag, page }),
        db.selectDistinct({ tag: decks.tag }).from(decks),
    ]);

    return (
        <CatalogClient
            decks={catalog.decks}
            tags={tags.map((item) => item.tag).filter(Boolean)}
            search={search}
            selectedTag={tag}
            currentPage={catalog.currentPage}
            totalPages={catalog.totalPages}
            total={catalog.total}
        />
    );
}