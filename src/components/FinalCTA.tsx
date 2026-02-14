import { CALENDLY_URL, trackCTAClick } from "@/lib/constants";
import logo from "@/assets/logo-horizontal.png";

const FinalCTA = () => {
  return (
    <section className="bg-primary py-8 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 text-center">
        <img
          src={logo}
          alt="WealthTech Concierge"
          className="mx-auto h-auto w-[320px] md:w-[420px] brightness-0 invert mb-8"
        />
        <h2 className="font-display text-3xl md:text-[48px] leading-[1.3] text-primary-foreground">
          Ready to Accelerate Your Growth?
        </h2>
        <p className="mx-auto mt-6 max-w-[800px] font-body text-lg md:text-[22px] leading-[1.6] text-primary-foreground">
          Whether you need a demo pipeline, partnership execution, or systematic scale beyond your network, I meet you where you are.
        </p>
        <div className="mt-10">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCTAClick("final_cta")}
            className="inline-block font-body text-base md:text-lg font-semibold uppercase tracking-[0.08em] bg-primary-foreground text-primary px-12 py-5 md:px-16 md:py-6 transition-all hover:bg-transparent hover:text-primary-foreground border-2 border-primary-foreground"
          >
            Let's Connect
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
