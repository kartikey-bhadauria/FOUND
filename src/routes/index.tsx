import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/hero/Hero";
import { FeedGrid } from "@/components/feed/FeedGrid";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FOUND. — Campus Lost & Found" },
      { name: "description", content: "Report a lost or found item on campus in 15 seconds and get it back in days." },
      { property: "og:title", content: "FOUND. — Campus Lost & Found" },
      { property: "og:description", content: "Report it in 15 seconds. Get it back in days." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <FeedGrid />
    </main>
  );
}
