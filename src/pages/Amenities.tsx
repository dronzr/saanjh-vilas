import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import StickyNav from "@/components/hotel/StickyNav";
import { amenityCategories } from "@/data/amenities";
import { usePageTitle } from "@/hooks/use-page-title";
import { SITE_NAME } from "@/config/site";
import DeveloperCredit from "@/components/hotel/DeveloperCredit";

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };
const slow = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

export default function AmenitiesPage() {
  usePageTitle("Amenities", `Rooms, services, safety and family amenities at ${SITE_NAME}.`);
  return (
    <main className="min-h-screen bg-background text-foreground">
      <StickyNav />

      <section className="relative overflow-hidden bg-background pt-32 pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--gold)/0.18),transparent_45%)]" />
        <div className="royal-container relative z-10 text-center">
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={slow} className="text-xs font-bold uppercase tracking-[0.42em] text-gold">
            Estate Amenities
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ...slow, delay: 0.08 }} className="mx-auto mt-5 max-w-4xl text-[clamp(2.6rem,7vw,5.5rem)] font-semibold uppercase leading-[0.9] text-foreground">
            Everything looked after.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ ...slow, delay: 0.18 }} className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            From quiet morning service to celebration-grade infrastructure — a complete view of what's available at {SITE_NAME}.
          </motion.p>
        </div>
      </section>

      <section className="bg-background pb-28">
        <div className="royal-container space-y-20">
          {amenityCategories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              transition={slow}
            >
              <div className="mb-8 flex items-end justify-between gap-6 border-b border-border pb-5">
                <div>
                  {cat.highlight ? (
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.32em] text-gold">Most Loved</p>
                  ) : null}
                  <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">{cat.title}</h2>
                </div>
                <span className="hidden text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground sm:inline">
                  {cat.items.length} {cat.items.length === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {cat.items.map((item, i) => (
                  <motion.div
                    key={`${cat.title}-${item.label}-${i}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: Math.min(i * 0.03, 0.3), ease: [0.22, 1, 0.36, 1] }}
                    className={`group flex items-center gap-4 rounded-sm border p-5 transition duration-500 hover:-translate-y-0.5 ${
                      cat.highlight
                        ? "border-primary/40 bg-gradient-to-br from-card to-palace shadow-glow"
                        : "border-border bg-card hover:border-primary"
                    }`}
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm border border-border bg-background/60 text-gold transition duration-500 group-hover:border-primary group-hover:bg-primary/10">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-card-foreground">{item.label}</p>
                      {item.note ? (
                        <p className="mt-0.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-muted-foreground">{item.note}</p>
                      ) : null}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-palace py-16">
        <div className="royal-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-3xl font-semibold text-foreground">Curating something specific?</h3>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">Our concierge can arrange babysitting, doctor on call, pickup-drop and more — speak to us before arrival.</p>
          </div>
          <Link to="/#booking" className="inline-flex items-center gap-2 rounded-sm border border-primary bg-primary px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-gold-muted hover:text-foreground">
            Plan your stay
          </Link>
        </div>
      </section>

      <footer className="bg-palace pb-10">
        <div className="royal-container">
          <DeveloperCredit className="border-t border-border pt-6" />
        </div>
      </footer>
    </main>
  );
}
