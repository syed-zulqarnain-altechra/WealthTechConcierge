import { CALENDLY_URL, trackCTAClick } from "@/lib/constants";

const HeroSection = () => {
  return (
    <section
      id="top"
      className="bg-background flex items-start"
    >
      <div className="mx-auto max-w-[1200px] px-6 pt-2 pb-16 md:px-8 md:pt-3 md:pb-48">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-3 flex flex-col justify-center max-w-[900px]">
            <h1 className="font-display text-4xl leading-[1.2] md:text-[56px]">
              Fractional Sales Partner for Advisor-First WealthTech
            </h1>
            <div className="mt-8 space-y-4">
              <p className="font-body text-base leading-[1.7] md:text-lg">
                <span className="font-display italic text-xl md:text-2xl">You build for advisors, who builds for you?</span>
              </p>
              <p className="font-body text-base leading-[1.7] md:text-lg">
                The best WealthTech companies solve real problems for advisors, whether that's giving time back, providing differentiation in their service, or driving organic growth.
              </p>
              <p className="font-body text-base leading-[1.7] md:text-lg">
                You're building that for advisors, and I do the same for founders by handling sales execution so you can stay focused on building and leading your company.
              </p>
            </div>
            <div className="mt-10">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackCTAClick("hero_cta")}
                className="inline-block font-body text-sm font-semibold uppercase tracking-[0.08em] bg-primary text-primary-foreground px-10 py-4 md:px-14 md:py-5 transition-all hover:bg-transparent hover:text-foreground border-2 border-primary"
              >
                Let's Chat Through Sales Partner Models
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
