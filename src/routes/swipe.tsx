import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { itemsQuery } from "@/lib/queries";
import { SwipeDeck } from "@/components/swipe/SwipeDeck";

export const Route = createFileRoute("/swipe")({
  head: () => ({
    meta: [
      { title: "Is this yours? — FOUND." },
      { name: "description", content: "Swipe through items found near you and claim yours." },
      { property: "og:title", content: "Is this yours? — FOUND." },
      { property: "og:description", content: "Swipe through items found near you and claim yours." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Swipe,
});

function Swipe() {
  const { data, isPending } = useQuery(itemsQuery({ type: "found" }));
  return (
    <main className="flex min-h-screen flex-col items-center justify-center overflow-hidden bg-void px-6 pb-32 pt-16">
      <span className="text-[10px] uppercase tracking-widest text-white/50">Swipe right if it's yours</span>
      <h1 className="mb-8 mt-2 text-5xl font-bold tracking-tight md:text-7xl">Is this yours?</h1>
      {isPending || !data ? <div className="glass aspect-[3/4] w-full max-w-sm animate-pulse rounded-[32px]" /> : <SwipeDeck items={data.slice(0, 12)} />}
    </main>
  );
}
