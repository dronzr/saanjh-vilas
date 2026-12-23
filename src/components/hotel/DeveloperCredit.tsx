import { maker } from "@/config/site";

const PORTFOLIO_URL = "https://deepakdohaiya.vercel.app";

export default function DeveloperCredit({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs text-muted-foreground ${className}`}>
      Designed and developed by{" "}
      <a className="text-gold underline-offset-4 hover:text-foreground hover:underline" href={PORTFOLIO_URL} target="_blank" rel="noopener">
        {maker.name}
      </a>
    </p>
  );
}
