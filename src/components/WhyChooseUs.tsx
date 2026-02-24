const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
    title: "Best Price Guarantee",
    description: "We match or beat any comparable price. Travel more for less with our price-lock promise.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9 9 10.09A10 10 0 0 0 14 15l1.06-.93a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    title: "24/7 Support",
    description: "Our dedicated team is available around the clock to assist you anytime, anywhere.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    title: "Handpicked Experiences",
    description: "Every destination and activity is personally vetted by our travel experts for quality.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="11" width="18" height="11" rx="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    title: "Secure Booking",
    description: "Military-grade encryption protects your payments and personal information always.",
  },
];

const WhyChooseUs = () => (
  <section className="section-padding bg-primary relative overflow-hidden">
    {/* Decorative orbs */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
    <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-glow/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

    <div className="container-wide mx-auto relative z-10">
      <div className="text-center mb-14">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">Our Promise</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mt-2 mb-3">Why Choose WanderNest</h2>
        <p className="text-white/60 text-lg max-w-2xl mx-auto">
          We go beyond booking — we create memories that last a lifetime.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="group text-center p-7 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1"
          >
            {/* Icon */}
            <div className="w-16 h-16 bg-accent/15 border border-accent/30 rounded-2xl flex items-center justify-center mx-auto mb-5 text-accent group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-300 group-hover:scale-110">
              {f.icon}
            </div>
            <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
            <p className="text-white/60 text-sm leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
