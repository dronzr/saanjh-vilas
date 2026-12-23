import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Transition } from "framer-motion";
import { ChevronRight, Gem, HeartHandshake, MoonStar, PartyPopper, Sparkles, Utensils, Waves } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import StickyNav from "@/components/hotel/StickyNav";
import { SAMPLE_SITE, SITE_NAME, contact, isValidPhone, maker, todayISO, whatsappLink } from "@/config/site";
import { usePageTitle } from "@/hooks/use-page-title";
import heroImage from "@/assets/palace-hero.jpg";
import weddingImage from "@/assets/wedding-lawn.jpg";
import suiteImage from "@/assets/suite.jpg";
import DeveloperCredit from "@/components/hotel/DeveloperCredit";

const fadeUp = {
  hidden: { opacity: 0, y: 46 },
  show: { opacity: 1, y: 0 },
};

const slowTransition: Transition = { duration: 1.05, ease: [0.22, 1, 0.36, 1] };

const roomCards = [
  { title: "Deluxe Courtyard", price: "From ₹4,800", image: suiteImage, copy: "Hand-carved details, quiet courtyard views, and warm evening service." },
  { title: "Executive Heritage", price: "From ₹6,200", image: heroImage, copy: "A larger retreat for longer stays, private dining, and slow mornings." },
  { title: "Family Villa", price: "On request", image: weddingImage, copy: "Generous space for families arriving together for celebrations." },
];

const amenities = [
  { icon: Gem, label: "Royal suites" },
  { icon: Utensils, label: "Regional dining" },
  { icon: Waves, label: "Garden lawns" },
  { icon: MoonStar, label: "Lantern evenings" },
  { icon: HeartHandshake, label: "Wedding planning" },
  { icon: Sparkles, label: "Butler service" },
];

const gallery = [
  { src: heroImage, alt: "Palace courtyard with fountain and lanterns at dusk" },
  { src: weddingImage, alt: "Wedding lawn with floral mandap and palace lighting" },
  { src: suiteImage, alt: "Heritage suite with a carved wooden bed and arched window" },
];

const bookingSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(30).refine(isValidPhone),
  check_in: z.string().min(1),
  check_out: z.string().min(1),
  guests: z.coerce.number().int().min(1).max(40),
  room_type: z.string().trim().min(2).max(80),
})
  .refine((data) => data.check_in >= todayISO(), { message: "Check-in can't be in the past", path: ["check_in"] })
  .refine((data) => new Date(data.check_out) > new Date(data.check_in), {
    message: "Check-out must be after check-in",
    path: ["check_out"],
  });

const weddingSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(30).refine(isValidPhone),
  event_date: z.string().min(1).refine((d) => d >= todayISO(), "Event date can't be in the past"),
  guests: z.coerce.number().int().min(1).max(3000),
  notes: z.string().trim().max(1000).optional(),
});

function firstError(error: z.ZodError, fallback: string) {
  const issue = error.issues.find((i) => i.message && !i.message.startsWith("Invalid") && !i.message.startsWith("String") && !i.message.startsWith("Number") && !i.message.startsWith("Expected"));
  if (issue) return issue.message;
  if (error.issues.some((i) => i.path[0] === "phone")) return "Please enter a valid phone number.";
  return fallback;
}

function showSampleNotice() {
  toast.success("This is a sample site, so nothing was booked or sent.", {
    description: `Like this website? ${maker.name} can build one for your hotel.`,
    action: { label: "WhatsApp", onClick: () => window.open(`https://wa.me/${maker.whatsappNumber}`, "_blank", "noreferrer") },
  });
}

function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-120px" }} transition={slowTransition} className="max-w-3xl">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-gold">{eyebrow}</p>
      <h2 className="text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">{title}</h2>
      {copy ? <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{copy}</p> : null}
    </motion.div>
  );
}

function RoyalButton({ children, href, variant = "primary" }: { children: ReactNode; href: string; variant?: "primary" | "ghost" }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-sm border px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] transition duration-500 focus:outline-none focus:ring-2 focus:ring-ring/40 ${
        variant === "primary"
          ? "border-primary bg-primary text-primary-foreground shadow-royal hover:bg-gold-muted hover:text-foreground"
          : "border-border bg-secondary/20 text-foreground hover:border-primary hover:bg-secondary"
      }`}
    >
      {children}
      <ChevronRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
    </a>
  );
}


function HeroSection() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.45], [0, reduce ? 0 : 90]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-background">
      <motion.img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-80"
        style={{ y }}
        initial={{ scale: reduce ? 1 : 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 12, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/35 via-background/10 to-background/70" />
      <div className="absolute inset-0 bg-hero-video-glow" />
      <div className="royal-container relative z-10 flex min-h-screen flex-col items-center justify-center pb-24 pt-28 text-center">
        <motion.div initial="hidden" animate="show" variants={fadeUp} transition={slowTransition} className="mx-auto max-w-7xl">
          <h1 className="text-[clamp(3.2rem,11vw,10rem)] font-semibold uppercase leading-[0.82] tracking-tight text-foreground drop-shadow-[0_18px_70px_hsl(var(--background)/0.86)]">{SITE_NAME.split(" ")[0]}<br />{SITE_NAME.split(" ").slice(1).join(" ")}</h1>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-foreground/82 sm:text-xl">A royal retreat for destination stays, weddings, and slow evenings in the heart of Central India.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ ...slowTransition, delay: 0.35 }} className="absolute inset-x-5 bottom-6 mx-auto grid max-w-5xl gap-px overflow-hidden rounded-sm border border-foreground/15 bg-foreground/15 text-left backdrop-blur-md sm:grid-cols-[1fr_1fr_1fr_auto]">
          {[["Arrival", "Choose dates"], ["Occasion", "Stay or celebration"], ["Guests", "Rooms & events"]].map(([label, value]) => (
            <div key={label} className="hidden bg-background/36 px-5 py-4 sm:block">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.24em] text-gold">{label}</p>
              <p className="mt-2 font-display text-xl text-foreground">{value}</p>
            </div>
          ))}
          <a href="#booking" className="flex items-center justify-center gap-2 bg-primary px-6 py-5 text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground transition duration-300 hover:bg-gold-muted hover:text-foreground">Book Now <ChevronRight className="h-4 w-4" /></a>
        </motion.div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="bg-background py-24 sm:py-32">
      <div className="royal-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <SectionTitle eyebrow="The Experience" title="A palace rhythm, made intimate." copy="Wake to peacocks across the garden, take breakfast beneath carved arches, and let evenings slow down around candlelit courtyards and warm Central Indian hospitality." />
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={slowTransition} className="relative overflow-hidden rounded-sm border border-border shadow-card">
          <img src={suiteImage} alt="Heritage suite with carved wooden furniture" className="h-[520px] w-full object-cover transition duration-700 hover:scale-105" loading="lazy" width={1200} height={900} />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/55 to-transparent p-8">
            <p className="max-w-md font-display text-3xl font-semibold text-foreground">Rooms that feel inherited, not decorated.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function RoomsSection() {
  return (
    <section id="rooms" className="bg-palace py-24 sm:py-32">
      <div className="royal-container">
        <SectionTitle eyebrow="Suites & Villas" title="Choose your private chapter." copy="Three room categories designed for restful stays, family visits, and wedding weekends." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {roomCards.map((room, index) => (
            <motion.article key={room.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ ...slowTransition, delay: index * 0.12 }} className="group overflow-hidden rounded-sm border border-border bg-card shadow-card">
              <div className="overflow-hidden">
                <img src={room.image} alt={`${room.title} at ${SITE_NAME}`} className="h-72 w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" width={900} height={700} />
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold text-gold">{room.price}</p>
                <h3 className="mt-3 text-3xl font-semibold text-card-foreground">{room.title}</h3>
                <p className="mt-4 min-h-20 text-sm leading-7 text-muted-foreground">{room.copy}</p>
                <a href="#booking" className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold transition duration-300 hover:text-foreground">Reserve <ChevronRight className="h-4 w-4" /></a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WeddingSection() {
  const [loading, setLoading] = useState(false);

  async function submitWedding(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget; // React clears currentTarget once we await
    const parsed = weddingSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) return toast.error(firstError(parsed.error, "Please complete the wedding inquiry details."));
    if (SAMPLE_SITE) {
      form.reset();
      return showSampleNotice();
    }
    setLoading(true);
    const { name, phone, event_date, guests, notes } = parsed.data;
    const { error } = await supabase.from("wedding_inquiries").insert({ name, phone, event_date, guests, notes });
    setLoading(false);
    if (error) return toast.error("Inquiry could not be sent. Please try again.");
    form.reset();
    toast.success("Wedding inquiry received. Our team will call you shortly.");
  }

  return (
    <section id="weddings" className="bg-background py-24 sm:py-32">
      <div className="royal-container grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={slowTransition} className="relative min-h-[680px] overflow-hidden rounded-sm border border-border shadow-royal">
          <img src={weddingImage} alt="Royal wedding lawn with floral mandap and palace lighting" className="absolute inset-0 h-full w-full object-cover" loading="lazy" width={1408} height={1024} />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          <div className="absolute bottom-0 left-0 max-w-2xl p-8 sm:p-10">
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.26em] text-gold"><PartyPopper className="h-4 w-4" /> Signature Celebrations</p>
            <h2 className="text-4xl font-semibold leading-tight text-foreground sm:text-6xl">A wedding lawn made for heirloom photographs.</h2>
          </div>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ ...slowTransition, delay: 0.15 }} className="rounded-sm border border-border bg-surface-glow p-6 shadow-card sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold">Event Inquiry</p>
          <h3 className="mt-4 text-4xl font-semibold text-foreground">Plan your royal evening.</h3>
          <form onSubmit={submitWedding} className="mt-8 grid gap-4">
            <input name="name" aria-label="Name" autoComplete="name" className="field-royal" placeholder="Name" required maxLength={120} />
            <input name="phone" aria-label="Phone" type="tel" inputMode="tel" autoComplete="tel" className="field-royal" placeholder="Phone" required maxLength={30} />
            <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">Event date<input name="event_date" className="field-royal" type="date" min={todayISO()} required /></label>
            <input name="guests" aria-label="Guests" className="field-royal" type="number" inputMode="numeric" min="1" max="3000" placeholder="Guests" required />
            <textarea name="notes" aria-label="About the celebration" className="field-royal min-h-28 resize-none" placeholder="Tell us about the celebration" maxLength={1000} />
            <button type="submit" disabled={loading} className="mt-2 rounded-sm bg-primary px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground transition duration-300 hover:bg-gold-muted hover:text-foreground disabled:opacity-60">{loading ? "Sending..." : "Send Wedding Inquiry"}</button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function AmenitiesSection() {
  return (
    <section className="bg-palace py-20">
      <div className="royal-container">
        <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-6">
          {amenities.map((item) => (
            <div key={item.label} className="bg-card p-7 text-center transition duration-300 hover:bg-secondary">
              <item.icon className="mx-auto h-7 w-7 text-gold" />
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-card-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const [selected, setSelected] = useState<string | null>(null);
  const sizes = useMemo(() => ["md:col-span-2 md:row-span-2", "md:col-span-2", "md:col-span-2"], []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section id="gallery" className="bg-background py-24 sm:py-32">
      <div className="royal-container">
        <SectionTitle eyebrow="Gallery" title="A glimpse of the estate after dusk." />
        <div className="mt-14 grid auto-rows-[260px] gap-4 md:grid-cols-4">
          {gallery.map((image, index) => (
            <motion.button key={image.src} type="button" onClick={() => setSelected(image.src)} aria-label={`Open photo: ${image.alt}`} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ ...slowTransition, delay: index * 0.05 }} className={`group overflow-hidden rounded-sm border border-border bg-card ${sizes[index]}`}>
              <img src={image.src} alt={image.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" width={900} height={700} />
            </motion.button>
          ))}
        </div>
      </div>
      {selected ? (
        <button type="button" onClick={() => setSelected(null)} className="fixed inset-0 z-[60] flex items-center justify-center bg-background/92 p-5 backdrop-blur-md" aria-label="Close photo">
          <img src={selected} alt={gallery.find((g) => g.src === selected)?.alt ?? ""} className="max-h-[86vh] max-w-5xl rounded-sm border border-border object-contain shadow-royal" />
        </button>
      ) : null}
    </section>
  );
}

function BookingSection() {
  const [loading, setLoading] = useState(false);

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget; // React clears currentTarget once we await
    const parsed = bookingSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) return toast.error(firstError(parsed.error, "Please complete the booking details correctly."));
    if (SAMPLE_SITE) {
      form.reset();
      return showSampleNotice();
    }
    setLoading(true);
    const { name, phone, check_in, check_out, guests, room_type } = parsed.data;
    const { error } = await supabase.from("booking_inquiries").insert({ name, phone, check_in, check_out, guests, room_type });
    setLoading(false);
    if (error) return toast.error("Availability request could not be sent.");
    form.reset();
    toast.success("Availability request received. We will call you shortly.");
  }

  return (
    <section id="booking" className="bg-palace py-24 sm:py-32">
      <div className="royal-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <SectionTitle eyebrow="Direct Booking" title="Check availability with the estate." copy="Share your preferred dates and our reservations team will confirm the best room for your stay." />
        <motion.form onSubmit={submitBooking} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={slowTransition} className="grid gap-4 rounded-sm border border-border bg-card p-6 shadow-card sm:grid-cols-2 sm:p-8">
          <input name="name" aria-label="Name" autoComplete="name" className="field-royal" placeholder="Name" required maxLength={120} />
          <input name="phone" aria-label="Phone" type="tel" inputMode="tel" autoComplete="tel" className="field-royal" placeholder="Phone" required maxLength={30} />
          <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">Check-in<input name="check_in" className="field-royal" type="date" min={todayISO()} required /></label>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.18em] text-gold">Check-out<input name="check_out" className="field-royal" type="date" min={todayISO()} required /></label>
          <input name="guests" aria-label="Guests" className="field-royal" type="number" inputMode="numeric" min="1" max="40" placeholder="Guests" required />
          <select name="room_type" aria-label="Room type" className="field-royal" required defaultValue="">
            <option value="" disabled>Room type</option>
            <option>Deluxe Courtyard</option>
            <option>Executive Heritage</option>
            <option>Family Villa</option>
          </select>
          <button type="submit" disabled={loading} className="rounded-sm bg-primary px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground transition duration-300 hover:bg-gold-muted hover:text-foreground disabled:opacity-60 sm:col-span-2">{loading ? "Checking..." : "Check Availability"}</button>
        </motion.form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-palace py-16">
      <div className="royal-container">
        <div>
          <h2 className="text-4xl font-semibold text-foreground">{SITE_NAME}</h2>
          <p className="mt-5 max-w-md leading-8 text-muted-foreground">A heritage resort for stays, weddings, and private gatherings.{SAMPLE_SITE ? " The hotel, its rooms and prices are made up for this sample website." : ""}</p>
          <div className="mt-8 space-y-3 text-sm text-muted-foreground">
            {SAMPLE_SITE ? <p className="text-foreground/80">This is a sample hotel website. Contact the designer:</p> : null}
            {contact.phoneDisplay ? <p>{contact.label}: <a className="hover:text-gold" href={contact.phoneHref}>{contact.phoneDisplay}</a></p> : null}
            {contact.email ? <p>Email: <a className="hover:text-gold" href={`mailto:${contact.email}`}>{contact.email}</a></p> : null}
            {contact.whatsappNumber ? <p><a className="text-gold hover:text-foreground" href={whatsappLink(SAMPLE_SITE ? "Hi Deepak, I saw your sample hotel website." : "Hi, I have a question about a stay.")} target="_blank" rel="noreferrer">Message on WhatsApp</a></p> : null}
          </div>
        </div>
        <DeveloperCredit className="mt-12 border-t border-border pt-6" />
      </div>
    </footer>
  );
}

export default function LuxuryHotelPage() {
  usePageTitle(null, "A sample heritage resort website for stays, weddings and private gatherings.");
  return (
    <main className="min-h-screen bg-background text-foreground">
      <StickyNav />
      <HeroSection />
      <ExperienceSection />
      <RoomsSection />
      <WeddingSection />
      <AmenitiesSection />
      <GallerySection />
      <BookingSection />
      <Footer />
    </main>
  );
}
