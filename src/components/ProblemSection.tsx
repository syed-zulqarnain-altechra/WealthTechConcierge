const scenarios = [
  {
    number: "01",
    title: "Word-of-Mouth Hit Its Ceiling",
    copy: "Maybe your early traction came through your network, and that worked. But scaling across strategic partnerships and enterprise targets requires a different motion.",
  },
  {
    number: "02",
    title: "More Demos Needed",
    copy: "Maybe you have strong conversion once advisors see your product, but your calendar isn't full enough.",
  },
  {
    number: "03",
    title: "Great at Brand, Hate Closing",
    copy: "Maybe you thrive at keeping your network alive through podcasts, webinars, and speaking events, but would rather hand off working deals and getting contracts signed.",
  },
  {
    number: "04",
    title: "Building a Team",
    copy: "Maybe you're hiring business development reps, but they don't understand the advisor landscape or need upskilling to execute your GTM strategy.",
  },
  {
    number: "05",
    title: "Can't Be Everywhere",
    copy: "Maybe you're human, and can't be everywhere all at once. You need an extension of yourself and your brand to drive your sales function.",
  },
];

const ProblemSection = () => {
  return (
    <section className="bg-background pt-4 pb-10 md:pt-6 md:pb-14">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        {/* Black intro box */}
        <div className="bg-primary px-8 py-12 md:px-16 md:py-16 mb-8">
          <h2 className="font-display text-center text-3xl md:text-[42px] leading-[1.3] text-primary-foreground">
            The Problem Most WealthTech Founders Face
          </h2>
          <p className="mx-auto mt-6 max-w-[800px] text-center font-body text-lg md:text-xl leading-[1.7] text-primary-foreground/80">
            You've built something advisors actually need. Early adopters love it. But getting to your next growth stage looks different depending on where you're at:
          </p>
        </div>

        {/* Beige scenario cards */}
        <div className="space-y-0">
          {scenarios.map((s, i) => (
            <div
              key={s.number}
              className="border-t border-foreground/15 last:border-b"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-12 py-6 md:py-8">
                <div className="flex-shrink-0 md:w-[100px]">
                  <span className="font-display text-[56px] md:text-[72px] leading-none text-foreground/20">
                    {s.number}
                  </span>
                </div>
                <div className="flex-1 max-w-[720px]">
                  <h3 className="font-body text-base md:text-lg font-semibold uppercase tracking-[0.1em] mb-3 text-foreground">
                    {s.title}
                  </h3>
                  <p className="font-body text-base md:text-lg leading-[1.7] text-foreground/75">
                    {s.copy}
                  </p>
                </div>
                <div className="hidden md:flex items-center flex-shrink-0">
                  <div className="w-[60px] h-[3px] bg-secondary" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Black outro box */}
        <div className="bg-primary px-8 py-12 md:px-16 md:py-16 mt-8">
          <p className="mx-auto max-w-[900px] text-center font-body text-lg md:text-[22px] font-semibold leading-[1.6] text-primary-foreground">
            Sound familiar? If you're pulled in too many directions or want to spend time elsewhere—think of me.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
