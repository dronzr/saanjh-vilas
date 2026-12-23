import { SAMPLE_SITE, maker } from "@/config/site";

export default function SampleBanner() {
  if (!SAMPLE_SITE) return null;
  const message = "Hi Deepak, I saw your sample hotel website and would like a website like it.";
  return (
    <div className="bg-primary px-4 py-1.5 text-center text-[0.68rem] font-semibold tracking-[0.06em] text-primary-foreground sm:text-xs">
      Sample hotel website by {maker.name}. Not a real booking site.{" "}
      <a
        href={`https://wa.me/${maker.whatsappNumber}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-2 hover:no-underline"
      >
        Get a site like this
      </a>
    </div>
  );
}
