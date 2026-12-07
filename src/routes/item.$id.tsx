import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowLeft, BadgeCheck, Clock, MapPin, Palette, User } from "lucide-react";
import { itemQuery, matchesQuery } from "@/lib/queries";
import { ago } from "@/lib/format";
import { TypeBadge } from "@/components/ui/Badge";
import { PillButton, pillClass } from "@/components/ui/PillButton";
import { ClaimModal } from "@/components/item/ClaimModal";
import { LogoMarquee } from "@/components/ui/LogoMarquee";

export const Route = createFileRoute("/item/$id")({
  validateSearch: (s: Record<string, unknown>): { claim?: boolean } => (s["claim"] === true || s["claim"] === "true" ? { claim: true } : {}),
  head: () => ({
    meta: [
      { title: "Item details — FOUND." },
      { name: "description", content: "See where and when this item was found, and claim it if it's yours." },
      { property: "og:title", content: "Item details — FOUND." },
      { property: "og:description", content: "Claim it if it's yours." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ItemPage,
});

function ItemPage() {
  const { id } = Route.useParams();
  const { claim } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [open, setOpen] = useState(!!claim);
  const { data: item, isPending } = useQuery(itemQuery(id));
  const { data: matches = [] } = useQuery(matchesQuery(id));

  if (isPending) return <main className="min-h-screen bg-void p-6"><div className="glass mx-auto mt-20 h-[70vh] max-w-3xl animate-pulse rounded-[32px]" /></main>;
  if (!item) return (
    <main className="grid min-h-screen place-items-center bg-void p-6 text-center">
      <div className="glass rounded-[32px] p-10"><h1 className="text-3xl font-bold">This item isn't here</h1><p className="mt-2 text-sm text-white/60">It may have been archived.</p><Link to="/" className={pillClass("cyber", "mt-6")}>Back to feed</Link></div>
    </main>
  );

  const closeClaim = () => { setOpen(false); void navigate({ to: ".", search: {}, replace: true }); };
  const closed = item.status === "reunited" || item.status === "archived";

  return (
    <main className="min-h-screen bg-void pb-28 md:pb-0">
      <div className="relative">
        <img src={item.photoUrl} alt={item.title} className="h-[70vh] w-full rounded-b-[120px] rounded-bl-[40px] object-cover md:h-[80vh]" />
        <Link to="/" aria-label="Back to feed" className="glass absolute left-6 top-6 grid size-11 place-items-center rounded-full text-white hover:scale-105 active:scale-95"><ArrowLeft className="size-5" /></Link>
        <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="glass relative mx-4 -mt-40 rounded-[32px] bg-void/40 p-7 md:mx-auto md:max-w-3xl md:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <TypeBadge type={item.type} />
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] uppercase tracking-widest">
              {item.reporterTag === "verified-finder" ? <><BadgeCheck className="size-3 text-cyber" />Verified finder</> : <><User className="size-3" />Student</>}
            </span>
            {item.status !== "open" && <span className="rounded-full bg-cyber/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-black">{item.status}</span>}
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">{item.title}</h1>
          <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Meta icon={<MapPin className="size-4 text-cyber" />} label="Location" value={item.location} />
            <Meta icon={<Clock className="size-4 text-cyber" />} label="Reported" value={`${ago(item.date)} · ${new Date(item.date).toLocaleDateString()}`} />
            <Meta icon={<Palette className="size-4 text-cyber" />} label="Color" value={item.color} />
          </dl>
          <PillButton className="mt-8 w-full text-base sm:w-auto" disabled={closed} onClick={() => setOpen(true)}>
            {closed ? "Already reunited" : item.status === "pending" ? "Continue my claim" : "This is mine"}
          </PillButton>
        </motion.div>
      </div>
      {matches.length > 0 && (
        <section className="mx-auto max-w-3xl px-6 py-16">
          <span className="text-[10px] uppercase tracking-widest text-white/50">Possible matches</span>
          <div className="no-scrollbar mt-4 flex gap-4 overflow-x-auto">
            {matches.map((m) => (
              <Link key={m.id} to="/item/$id" params={{ id: m.id }} className="glass w-48 shrink-0 overflow-hidden rounded-[32px] transition-transform hover:scale-105">
                <img src={m.photoUrl} alt={m.title} loading="lazy" className="aspect-square w-full object-cover" />
                <p className="truncate p-4 text-sm font-medium">{m.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <div className="mt-8"><LogoMarquee /></div>
      <ClaimModal item={item} open={open} onClose={closeClaim} />
    </main>
  );
}

function Meta({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return <div className="rounded-[24px] bg-white/5 p-4">{icon}<dt className="mt-2 text-[10px] uppercase tracking-widest text-white/50">{label}</dt><dd className="mt-0.5 text-sm font-medium">{value}</dd></div>;
}
