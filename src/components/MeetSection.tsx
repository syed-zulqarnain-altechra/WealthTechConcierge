const MeetSection = () => {
  return (
    <section className="bg-background py-10 md:py-14">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="max-w-[800px] mx-auto">

          <div className="flex flex-col justify-center">
            <div className="w-[80px] h-[3px] bg-secondary mb-6" />
            <h2 className="font-display text-3xl md:text-[42px] leading-[1.3]">
              Meet Your Fractional Sales Partner
            </h2>
            <div className="mt-8 space-y-5">
              <p className="font-body text-base md:text-lg leading-[1.7]">
                Regardless of which stage resonates, here's what makes this different: Most WealthTech founders don't need another person telling them what to do. You need someone who can jump in and actually make forward progress — work the deals, build the partnerships, share your mission, open doors.
              </p>
              <p className="font-body text-base md:text-lg leading-[1.7]">
                I'm embedded in the advisor community and have over a decade of experience working with Fortune 500 Financial Institutions. I'm coming in with relational credibility that becomes an extension of your brand.
              </p>
              <p className="font-body text-base md:text-lg leading-[1.7]">
                I'm not here to build you a strategy deck and walk away. I'm here for hands-on execution to help drive your sales function, taking the momentum you've already created and multiplying it across the channels that matter.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetSection;
