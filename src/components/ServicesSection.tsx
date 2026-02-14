const services = [
  {
    number: "1",
    title: "Monthly Retainer",
    intro: "We create a defined scope based on current sales strategy and growth goals.",
    subtitle: "What this could look like:",
    items: [
      { bold: "Enterprise Partnerships", text: "Targeting RIAs, RIA Aggregators, and broker-dealer networks as enterprise clients to move upmarket from individual advisor sign-ups." },
      { bold: "Tech Alliances", text: "Pursuing integration partnerships with complementary platforms through API integration, co-marketing, or premium feature positioning." },
      { bold: "COI Channel Development", text: "Building relationships with Centers of Influence (COIs) who expand your reach and credibility in the market." },
      { bold: "Strategic Account Management", text: "Ongoing relationship management for high-value accounts. Expansion planning and advisory firm rollout support when needed to build social proofing." },
    ],
  },
  {
    number: "2",
    title: "Project-Based",
    intro: "Bucket of hours toward a specific initiative or growth target.",
    subtitle: "What this could look like:",
    items: [
      { bold: "Sales Process Design", text: "Building repeatable approaches for new revenue channels, refining value add for different buyer types, and designing systems that scale beyond organic growth." },
      { bold: "Conference Activation", text: "Pre-event targeting, on-site relationship building, and post-conference follow-up to convert conference attendance into closed deals." },
      { bold: "Sales Training", text: "Train sales team on GTM strategies, deal progression, outbound techniques." },
    ],
  },
  {
    number: "3",
    title: "Referral Partnership",
    intro: "I connect right-fit advisors to your solution through my Advisor Referral Program.",
    subtitle: null,
    items: [],
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-secondary py-10 md:py-14">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <h2 className="font-display text-center text-3xl md:text-[42px] leading-[1.3]">
          Three Ways to Work Together
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.number}
              className="bg-background p-8 md:p-10 relative"
            >
              {/* Number badge */}
              <div className="w-[50px] h-[50px] rounded-full bg-primary flex items-center justify-center mb-4">
                <span className="font-body text-lg font-semibold text-primary-foreground">{service.number}</span>
              </div>
              {/* White accent bar */}
              <div className="w-[60px] h-[3px] bg-secondary mb-6" />

              <h3 className="font-body text-lg font-semibold uppercase tracking-[0.1em] mb-4">
                {service.title}
              </h3>
              <p className="font-body text-base leading-[1.7] mb-4">
                {service.intro}
              </p>
              {service.subtitle && (
                <p className="font-body text-sm font-semibold uppercase tracking-wider mb-3">
                  {service.subtitle}
                </p>
              )}
              {service.items.length > 0 && (
                <ul className="space-y-3">
                  {service.items.map((item) => (
                    <li key={item.bold} className="font-body text-sm leading-[1.7]">
                      <span className="font-semibold">{item.bold}</span> — {item.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
