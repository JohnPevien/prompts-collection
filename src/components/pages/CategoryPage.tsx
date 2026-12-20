import { Link, useParams } from "react-router-dom";
import PromptCardList from "@src/components/blocks/PromptCardList";
import { categoryFromSlug } from "@src/constants";

export function CategoryPage() {
    const { category } = useParams();
    const foundCategory = categoryFromSlug(category);

    if (category && !foundCategory) {
        return (
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">Category not found</h1>
                <p>
                    No prompts found for &ldquo;{category}&rdquo;.{" "}
                    <Link to="/" className="underline">
                        View all prompts
                    </Link>
                </p>
            </div>
        );
    }

    const categoryName = foundCategory ?? "All";

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">{categoryName}</h1>
            <PromptCardList
                category={categoryName}
                showSearch={true}
                searchPlaceholder="Search..."
            />
        </div>
    );
}
