import { useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const [destination, setDestination] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState("2");

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-24">
        {/* Badge */}
        <div className="animate-fade-up inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-white/90 text-sm font-medium">Premium Travel Experiences</span>
        </div>

        {/* Heading */}
        <h1 className="animate-fade-up-delay-1 text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-5 leading-tight tracking-tight">
          Discover Your
          <br />
          <span className="text-gradient-accent">Next Adventure</span>
        </h1>

        <p className="animate-fade-up-delay-2 text-xl sm:text-2xl text-white/80 mb-10 font-light max-w-2xl mx-auto">
          Unforgettable journeys start here. Let us craft the perfect escape for you.
        </p>

        {/* Search Form */}
        <div className="animate-fade-up-delay-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-3 sm:p-4 shadow-card-hover">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Destination */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 flex items-center gap-3">
              <svg className="text-accent flex-shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
              </svg>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground font-medium">Destination</p>
                <input
                  type="text"
                  placeholder="Where to?"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-transparent text-foreground font-semibold text-sm outline-none placeholder:text-muted-foreground/60"
                />
              </div>
            </div>

            {/* Check-in */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 flex items-center gap-3">
              <svg className="text-accent flex-shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground font-medium">Check-in</p>
                <input
                  type="date"
                  value={checkin}
                  onChange={(e) => setCheckin(e.target.value)}
                  className="w-full bg-transparent text-foreground font-semibold text-sm outline-none"
                />
              </div>
            </div>

            {/* Check-out */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 flex items-center gap-3">
              <svg className="text-accent flex-shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground font-medium">Check-out</p>
                <input
                  type="date"
                  value={checkout}
                  onChange={(e) => setCheckout(e.target.value)}
                  className="w-full bg-transparent text-foreground font-semibold text-sm outline-none"
                />
              </div>
            </div>

            {/* Guests + CTA */}
            <div className="flex gap-2">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 flex items-center gap-3 flex-1">
                <svg className="text-accent flex-shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground font-medium">Guests</p>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-transparent text-foreground font-semibold text-sm outline-none"
                  >
                    {[1,2,3,4,5,6,7,8].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button className="bg-gradient-accent text-white px-5 rounded-2xl font-bold shadow-accent-glow hover:scale-105 transition-transform duration-200 whitespace-nowrap">
                Explore
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 flex justify-center gap-8 sm:gap-16 flex-wrap animate-fade-up-delay-3">
          {[
            { value: "50K+", label: "Happy Travelers" },
            { value: "120+", label: "Destinations" },
            { value: "4.9★", label: "Average Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold text-white">{stat.value}</p>
              <p className="text-white/60 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <div className="w-0.5 h-10 bg-gradient-to-b from-white/40 to-transparent rounded-full animate-pulse" />
      </div>
    </section>
  );
};

export default HeroSection;
