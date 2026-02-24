import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    image: t1,
    name: "Sofia Martinez",
    role: "Travel Blogger",
    location: "Santorini Trip",
    review:
      "WanderNest turned our dream vacation into reality. Every detail was perfectly curated — from the boutique hotel to the private sunset cruise. An experience I'll treasure forever.",
    rating: 5,
  },
  {
    image: t2,
    name: "James Chen",
    role: "Adventure Enthusiast",
    location: "Patagonia Trek",
    review:
      "The team arranged an incredible Patagonia expedition. The guides were phenomenal, the lodges were breathtaking, and the 24/7 support gave us peace of mind throughout.",
    rating: 5,
  },
  {
    image: t3,
    name: "Laura Thompson",
    role: "Luxury Traveler",
    location: "Maldives Retreat",
    review:
      "Absolute perfection from start to finish. Our Maldives overwater villa experience exceeded every expectation. WanderNest is the only travel company I'll ever use.",
    rating: 5,
  },
];

const Stars = ({ count }: { count: number }) => (
  <div className="flex gap-1">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="16" height="16" viewBox="0 0 24 24" className="text-accent" fill="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ))}
  </div>
);

const Testimonials = () => (
  <section id="testimonials" className="section-padding bg-background">
    <div className="container-wide mx-auto">
      <div className="text-center mb-14">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">What Travelers Say</span>
        <h2 className="section-title mt-2">Loved by Thousands</h2>
        <p className="section-subtitle mx-auto mt-3">
          Real stories from real travelers who trusted us with their most precious moments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-card rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 relative overflow-hidden border border-border/50"
          >
            {/* Quote decoration */}
            <div className="absolute top-6 right-6 text-6xl text-accent/10 font-serif leading-none">"</div>

            {/* Rating */}
            <Stars count={t.rating} />

            {/* Review */}
            <p className="text-muted-foreground text-sm leading-relaxed mt-4 mb-6 italic">
              "{t.review}"
            </p>

            {/* Divider */}
            <div className="border-t border-border mb-5" />

            {/* Reviewer */}
            <div className="flex items-center gap-4">
              <img
                src={t.image}
                alt={t.name}
                className="w-14 h-14 rounded-2xl object-cover flex-shrink-0"
              />
              <div>
                <p className="font-bold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
                <p className="text-xs text-accent font-semibold mt-0.5 flex items-center gap-1">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  </svg>
                  {t.location}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Trust bar */}
      <div className="mt-14 bg-accent-light rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-accent/20">
        <div className="text-center sm:text-left">
          <p className="text-2xl font-extrabold text-primary">4.9 / 5.0</p>
          <p className="text-muted-foreground text-sm">Average rating from 12,000+ reviews</p>
        </div>
        <Stars count={5} />
        <div className="text-center sm:text-right">
          <p className="text-2xl font-extrabold text-primary">50,000+</p>
          <p className="text-muted-foreground text-sm">Satisfied travelers worldwide</p>
        </div>
      </div>
    </div>
  </section>
);

export default Testimonials;
