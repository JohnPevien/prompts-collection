import { PromptCategory } from "./types/prompt";

export const PROMPT_CATEGORIES: PromptCategory[] = [
    "All",
    "Blog Writing",
    "Coding",
    "Cold DM Ideas",
    "Cold Email Ideas",
    "Content Creation Frameworks",
    "Copywriting Frameworks",
    "Copywriting",
    "Email Marketing",
    "Facebook Ad Copy",
    "Growth Hacking Frameworks",
    "Influencer Marketing",
    "Instagram",
    "Psychological models",
    "Twitter",
    "Youtube",
];

export function categoryToSlug(category: PromptCategory): string {
    return category.toLowerCase().replace(/\s+/g, "-");
}

const categoryBySlug = new Map(
    PROMPT_CATEGORIES.map((category) => [categoryToSlug(category), category]),
);

export function categoryFromSlug(
    slug: string | undefined,
): PromptCategory | undefined {
    if (!slug) return undefined;
    return categoryBySlug.get(slug.toLowerCase().replace(/\s+/g, "-"));
}
