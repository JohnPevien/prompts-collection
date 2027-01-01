export type PromptCategory = "Coding" | "Design" | "Testing" | "Other";

export type Prompt = {
  signs: string[];
  prompt: string;
  footNote: string;
  codeSelection: boolean;
  codebase: boolean;
  category: PromptCategory;
  tags: string[];
  inspiration?: {
    url: string;
    credit: string;
    note: string;
  };
};