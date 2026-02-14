import logo from "@/assets/logo-horizontal.png";
import { CALENDLY_URL, trackCTAClick } from "@/lib/constants";

const Navigation = () => {
  return (
    <nav className="w-full bg-background/95 backdrop-blur-sm border-0">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-2 md:px-8">
        <a href="#top" aria-label="Back to top">
          <img
            src={logo}
            alt="WealthTech Concierge - Fractional Sales Partner"
            className="h-auto w-[280px] md:w-[380px]"
          />
        </a>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackCTAClick("nav_lets_connect")}
          className="font-body text-xs font-semibold uppercase tracking-[0.08em] bg-primary text-primary-foreground px-5 py-2.5 transition-all hover:bg-transparent hover:text-foreground border-2 border-primary"
        >
          Let's Connect
        </a>
      </div>
    </nav>
  );
};

export default Navigation;
