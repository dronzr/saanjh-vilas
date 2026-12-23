import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, ChevronRight, Clock, MessageCircle, Sparkles, Users, Utensils } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { menuCategories } from "@/data/menu";
import StickyNav from "@/components/hotel/StickyNav";
import { SAMPLE_SITE, SITE_NAME, contact, isValidPhone, maker, todayISO, whatsappLink as buildWhatsappLink } from "@/config/site";
import { usePageTitle } from "@/hooks/use-page-title";
import diningImage from "@/assets/palace-hero.jpg";
import DeveloperCredit from "@/components/hotel/DeveloperCredit";

const reserveSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(30).refine(isValidPhone, "Please enter a valid phone number."),
  reservation_date: z.string().min(1).refine((d) => d >= todayISO(), "Date can't be in the past"),
  reservation_time: z.string().min(1),
  guests: z.coerce.number().int().min(1).max(40),
  special_request: z.string().trim().max(1000).optional().or(z.literal("")),
});

const fadeUp = { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0 } };
const slow = { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const };

function RestaurantHero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden bg-background pt-28">
      <img src={diningImage} alt="Palace courtyard with lantern-lit dining tables" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      <div className="royal-container relative z-10 flex min-h-[80vh] flex-col items-center justify-center pb-20 text-center">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={slow} className="text-xs font-bold uppercase tracking-[0.42em] text-gold">
          Heritage Dining
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ ...slow, delay: 0.1 }} className="mt-5 text-[clamp(3rem,9vw,7rem)] font-semibold uppercase leading-[0.86] text-foreground">
          The Restaurant
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...slow, delay: 0.2 }} className="mt-7 max-w-2xl text-base leading-8 text-foreground/80 sm:text-lg">
          Slow-cooked Indian classics, fresh tandoor and quiet candlelit evenings under carved arches.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...slow, delay: 0.3 }} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#menu" className="inline-flex items-center gap-2 rounded-sm border border-primary bg-primary px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-gold-muted hover:text-foreground">
            Explore Menu <ChevronRight className="h-4 w-4" />
          </a>
          <a href="#reserve" className="inline-flex items-center gap-2 rounded-sm border border-foreground/20 bg-foreground/10 px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-foreground backdrop-blur-md transition hover:border-primary hover:text-gold">
            Reserve a Table
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function MenuSystem() {
  const [active, setActive] = useState(menuCategories[0].id);
  const current = menuCategories.find((c) => c.id === active)!;

  return (
    <section id="menu" className="bg-palace py-24 sm:py-32">
      <div className="royal-container">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={slow} className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-gold">À La Carte</p>
            <h2 className="text-4xl font-semibold leading-tight text-foreground sm:text-5xl">A menu of regional restraint.</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">From slow-cooked Lucknowi biryani to fresh tandoor — explore by category.</p>
          </div>
        </motion.div>

        <div className="mt-12 flex flex-wrap gap-2">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={`rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition duration-300 ${
                active === cat.id
                  ? "border-primary bg-primary text-primary-foreground shadow-glow"
                  : "border-border bg-card/60 text-foreground/75 hover:border-primary hover:text-gold"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {current.timing ? (
          <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-gold">
            <Clock className="h-4 w-4" /> {current.timing}
          </p>
        ) : null}

        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {current.items.map((item, i) => (
            <motion.article
              key={`${current.id}-${item.name}-${i}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.025, 0.4) }}
              className="group flex flex-col rounded-sm border border-border bg-card p-6 shadow-card transition duration-500 hover:-translate-y-1 hover:border-primary hover:shadow-royal"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-card-foreground">{item.name}</h3>
                {item.price ? (
                  <span className="shrink-0 rounded-sm bg-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-gold">{item.price}</span>
                ) : null}
              </div>
              {item.description ? <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p> : null}
            </motion.article>
          ))}
        </motion.div>

        <p className="mt-10 text-xs uppercase tracking-[0.22em] text-muted-foreground">5% GST applicable on all items.</p>
      </div>
    </section>
  );
}

function ReserveSection() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", reservation_date: "", reservation_time: "", guests: "2", special_request: "" });

  const onChange = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = reserveSchema.safeParse(form);
    if (!parsed.success) {
      const issue = parsed.error.issues.find((i) => i.path[0] === "phone" || i.path[0] === "reservation_date");
      return toast.error(issue?.message ?? "Please fill out the reservation details correctly.");
    }
    if (SAMPLE_SITE) {
      setForm({ name: "", phone: "", reservation_date: "", reservation_time: "", guests: "2", special_request: "" });
      return toast.success("This is a sample site, so no table was booked.", {
        description: `Like this website? ${maker.name} can build one for your restaurant or hotel.`,
      });
    }
    setLoading(true);
    const d = parsed.data;
    const payload = {
      name: d.name,
      phone: d.phone,
      reservation_date: d.reservation_date,
      reservation_time: d.reservation_time,
      guests: d.guests,
      special_request: d.special_request && d.special_request.length > 0 ? d.special_request : null,
    };
    const { error } = await supabase.from("table_reservations").insert(payload);
    setLoading(false);
    if (error) return toast.error("Could not send reservation. Please try again.");
    setSuccess(true);
    toast.success("Reservation request received. We will confirm shortly.");
    setForm({ name: "", phone: "", reservation_date: "", reservation_time: "", guests: "2", special_request: "" });
    setTimeout(() => setSuccess(false), 4000);
  }

  function whatsappLink() {
    if (SAMPLE_SITE) return buildWhatsappLink("Hi Deepak, I saw the table booking on your sample hotel website.");
    return buildWhatsappLink(
      `Hi, I want to reserve a table at ${SITE_NAME}.\nDate: ${form.reservation_date || "-"}\nTime: ${form.reservation_time || "-"}\nGuests: ${form.guests || "-"}\nName: ${form.name || "-"}`,
    );
  }

  return (
    <section id="reserve" className="bg-background py-24 sm:py-32">
      <div className="royal-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={slow}>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-gold">Reservations</p>
          <h2 className="text-4xl font-semibold leading-tight text-foreground sm:text-5xl">Reserve your evening table.</h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">
            Tell us when you'd like to dine and our team will hold a quiet table by the courtyard. Same-day requests welcome on call.
          </p>
          <div className="mt-8 space-y-4 text-sm text-muted-foreground">
            <p className="flex items-center gap-3"><Utensils className="h-4 w-4 text-gold" /> Dinner: 7:00 PM – 11:00 PM</p>
            <p className="flex items-center gap-3"><Clock className="h-4 w-4 text-gold" /> Lunch: 12:30 PM – 3:00 PM</p>
            <p className="flex items-center gap-3"><Sparkles className="h-4 w-4 text-gold" /> Private dining on request</p>
          </div>
        </motion.div>

        <motion.form
          onSubmit={submit}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ ...slow, delay: 0.12 }}
          className="grid gap-4 rounded-sm border border-border bg-card p-6 shadow-card sm:grid-cols-2 sm:p-8"
        >
          <input value={form.name} onChange={onChange("name")} aria-label="Name" autoComplete="name" className="field-royal sm:col-span-2" placeholder="Name" required maxLength={120} />
          <input value={form.phone} onChange={onChange("phone")} aria-label="Phone" type="tel" inputMode="tel" autoComplete="tel" className="field-royal" placeholder="Phone" required maxLength={30} />
          <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">
            <span className="inline-flex items-center gap-2"><Users className="h-3.5 w-3.5" /> Guests</span>
            <input value={form.guests} onChange={onChange("guests")} className="field-royal" type="number" min={1} max={40} required />
          </label>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">
            <span className="inline-flex items-center gap-2"><CalendarDays className="h-3.5 w-3.5" /> Date</span>
            <input value={form.reservation_date} onChange={onChange("reservation_date")} className="field-royal" type="date" min={todayISO()} required />
          </label>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">
            <span className="inline-flex items-center gap-2"><Clock className="h-3.5 w-3.5" /> Time</span>
            <input value={form.reservation_time} onChange={onChange("reservation_time")} className="field-royal" type="time" required />
          </label>
          <textarea value={form.special_request} onChange={onChange("special_request")} aria-label="Special request" className="field-royal min-h-28 resize-none sm:col-span-2" placeholder="Special request (optional)" maxLength={1000} />

          <button
            type="submit"
            disabled={loading}
            className="group relative overflow-hidden rounded-sm bg-primary px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground transition duration-300 hover:bg-gold-muted hover:text-foreground hover:shadow-glow hover:scale-[1.01] disabled:opacity-60 sm:col-span-1"
          >
            {loading ? "Reserving..." : "Reserve Table"}
          </button>
          {contact.whatsappNumber ? (
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-primary/40 bg-secondary/40 px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-foreground transition duration-300 hover:border-primary hover:text-gold hover:shadow-glow sm:col-span-1"
          >
            <MessageCircle className="h-4 w-4" /> {SAMPLE_SITE ? "Ask the designer" : "Reserve via WhatsApp"}
          </a>
          ) : null}

          {success ? (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-sm border border-primary/40 bg-primary/10 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold sm:col-span-2"
            >
              ✓ Reservation received — our team will call to confirm.
            </motion.p>
          ) : null}
        </motion.form>
      </div>
    </section>
  );
}

function RestaurantFooter() {
  return (
    <footer className="border-t border-border bg-palace py-14">
      <div className="royal-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-2xl font-semibold text-foreground">{SITE_NAME}</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {SAMPLE_SITE ? "Sample hotel website. " : null}
            {contact.phoneDisplay ? <>{contact.label}: <a className="hover:text-gold" href={contact.phoneHref}>{contact.phoneDisplay}</a></> : null}
            {contact.email ? <> · <a className="hover:text-gold" href={`mailto:${contact.email}`}>{contact.email}</a></> : null}
          </p>
        </div>
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold transition hover:text-foreground">
          ← Back to estate
        </Link>
      </div>
      <div className="royal-container">
        <DeveloperCredit className="mt-8 border-t border-border pt-6" />
      </div>
    </footer>
  );
}

export default function RestaurantPage() {
  usePageTitle("Restaurant", `Menu, timings and table reservations at the ${SITE_NAME} restaurant.`);
  return (
    <main className="min-h-screen bg-background text-foreground">
      <StickyNav />
      <RestaurantHero />
      <MenuSystem />
      <ReserveSection />
      <RestaurantFooter />
    </main>
  );
}
