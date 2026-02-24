const packages = [
  {
    name: "Island Escape",
    location: "Maldives",
    duration: "7 Days / 6 Nights",
    price: "$2,499",
    perPerson: "per person",
    highlights: ["Overwater Villa Stay", "Snorkeling & Diving", "Sunset Cruise", "All-inclusive Meals", "Airport Transfer"],
    popular: false,
    emoji: "🏝️",
  },
  {
    name: "European Odyssey",
    location: "Italy & Greece",
    duration: "12 Days / 11 Nights",
    price: "$3,899",
    perPerson: "per person",
    highlights: ["5-Star Hotels", "Private Guided Tours", "Yacht Day Trip", "Gourmet Dining", "Flight Included", "24/7 Concierge"],
    popular: true,
    emoji: "🏛️",
  },
  {
    name: "Asia Discovery",
    location: "Japan & Bali",
    duration: "10 Days / 9 Nights",
    price: "$2,999",
    perPerson: "per person",
    highlights: ["Temple Visits", "Cooking Classes", "Spa & Wellness", "Cultural Walks", "Domestic Flights"],
    popular: false,
    emoji: "🌸",
  },
];

const PackageCard = ({ pkg }: { pkg: (typeof packages)[0] }) => (
  <div
    className={`relative rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2 ${
      pkg.popular
        ? "bg-primary text-primary-foreground shadow-[0_20px_60px_hsl(225_55%_18%/0.4)]"
        : "bg-card text-card-foreground shadow-card hover:shadow-card-hover"
    }`}
  >
    {/* Most Popular Badge */}
    {pkg.popular && (
      <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-accent px-5 py-1.5 rounded-b-2xl shadow-accent-glow">
        <span className="text-white text-xs font-bold uppercase tracking-widest">⭐ Most Popular</span>
      </div>
    )}

    <div className="p-8 pt-10">
      {/* Emoji + Location */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">{pkg.emoji}</span>
        <div>
          <p className={`text-xs font-semibold uppercase tracking-wider ${pkg.popular ? "text-white/60" : "text-muted-foreground"}`}>
            {pkg.location}
          </p>
          <h3 className={`text-xl font-bold ${pkg.popular ? "text-white" : "text-foreground"}`}>{pkg.name}</h3>
        </div>
      </div>

      {/* Duration */}
      <div className={`flex items-center gap-2 mb-6 text-sm ${pkg.popular ? "text-white/70" : "text-muted-foreground"}`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
        </svg>
        {pkg.duration}
      </div>

      {/* Highlights */}
      <ul className="space-y-2.5 mb-8">
        {pkg.highlights.map((h) => (
          <li key={h} className={`flex items-center gap-3 text-sm ${pkg.popular ? "text-white/80" : "text-muted-foreground"}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
              pkg.popular ? "bg-accent/30" : "bg-accent/10"
            }`}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={pkg.popular ? "#ffffff" : "hsl(24 95% 53%)"} strokeWidth="3">
                <path d="M5 13l4 4L19 7"/>
              </svg>
            </span>
            {h}
          </li>
        ))}
      </ul>

      {/* Divider */}
      <div className={`border-t mb-6 ${pkg.popular ? "border-white/20" : "border-border"}`} />

      {/* Price */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className={`text-3xl font-extrabold ${pkg.popular ? "text-white" : "text-foreground"}`}>{pkg.price}</p>
          <p className={`text-xs ${pkg.popular ? "text-white/60" : "text-muted-foreground"}`}>{pkg.perPerson}</p>
        </div>
      </div>

      {/* CTA */}
      <button
        className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 hover:scale-[1.02] ${
          pkg.popular
            ? "bg-gradient-accent text-white shadow-accent-glow"
            : "bg-primary text-primary-foreground hover:bg-primary-light"
        }`}
      >
        Book Package
      </button>
    </div>
  </div>
);

const TravelPackages = () => (
  <section id="packages" className="section-padding" style={{ background: "linear-gradient(180deg, hsl(220, 30%, 97%) 0%, hsl(220, 35%, 94%) 100%)" }}>
    <div className="container-wide mx-auto">
      <div className="text-center mb-14">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">Our Offerings</span>
        <h2 className="section-title mt-2">Premium Travel Packages</h2>
        <p className="section-subtitle mx-auto mt-3">
          Curated itineraries crafted by travel experts — every detail taken care of for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {packages.map((pkg) => (
          <PackageCard key={pkg.name} pkg={pkg} />
        ))}
      </div>
    </div>
  </section>
);

export default TravelPackages;
