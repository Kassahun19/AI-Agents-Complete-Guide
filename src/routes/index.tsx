import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "የAI Agents የተሟላ መመሪያ — eBook | Ezana Shop" },
      {
        name: "description",
        content: "AI Agents ከጀማሪ እስከ ከፍተኛ ደረጃ — 14 ምዕራፎች፣ 10 ተግባራዊ ፕሮጀክቶች። ETB 499።",
      },
      { property: "og:title", content: "የAI Agents የተሟላ መመሪያ | Ezana Shop" },
      { property: "og:description", content: "AI Agents ከጀማሪ እስከ ከፍተኛ ደረጃ — በአማርኛ። ETB 499።" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/ai-agents-ebook.html"
      title="የAI Agents የተሟላ መመሪያ"
      className="fixed inset-0 h-screen w-screen border-0"
    />
  );
}
