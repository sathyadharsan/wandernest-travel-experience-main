import santorini from "@/assets/dest-santorini.jpg";
import bali from "@/assets/dest-bali.jpg";
import maldives from "@/assets/dest-maldives.jpg";
import kyoto from "@/assets/dest-kyoto.jpg";
import patagonia from "@/assets/dest-patagonia.jpg";
import amalfi from "@/assets/dest-amalfi.jpg";

const destinations = [
  {
    image: santorini,
    name: "Santorini",
    country: "Greece",
    description: "Iconic white-washed buildings perched above the shimmering Aegean Sea.",
    price: "From $1,299",
    tag: "🌅 Romantic",
  },
  {
    image: bali,
    name: "Bali",
    country: "Indonesia",
    description: "Emerald rice terraces and ancient temples in a tropical paradise.",
    price: "From $899",
    tag: "🌿 Nature",
  },
  {
    image: maldives,
    name: "Maldives",
    country: "Indian Ocean",
    description: "Crystal-clear turquoise waters and overwater villas beyond compare.",
    price: "From $2,199",
    tag: "🏝️ Luxury",
  },
  {
    image: kyoto,
    name: "Kyoto",
    country: "Japan",
    description: "Ancient temples and cherry blossoms in Japan's timeless cultural heart.",
    price: "From $1,149",
    tag: "🌸 Culture",
  },
  {
    image: patagonia,
    name: "Patagonia",
    country: "Argentina",
    description: "Dramatic glaciers and jagged peaks at the end of the world.",
    price: "From $1,799",
    tag: "🏔️ Adventure",
  },
  {
    image: amalfi,
    name: "Amalfi Coast",
    country: "Italy",
    description: "Colorful villages cascading down dramatic Mediterranean cliffs.",
    price: "From $1,499",
    tag: "🍋 Scenic",
  },
];

const DestinationCard = ({
  image, name, country, description, price, tag,
}: (typeof destinations)[0]) => (
  <div className="group relative overflow-hidden rounded-3xl shadow-card card-hover cursor-pointer">
    {/* Image */}
    <div className="relative h-72 overflow-hidden">
      <img
        src={image}
        alt={name}
        className="destination-card-img w-full h-full object-cover"
        loading="lazy"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />

      {/* Tag badge */}
      <span className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
        {tag}
      </span>

      {/* Price badge */}
      <span className="absolute top-4 right-4 bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-accent-glow">
        {price}
      </span>

      {/* Bottom content on image */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="flex items-end justify-between">
          <div>
            <h3 className="text-white text-xl font-bold leading-tight">{name}</h3>
            <p className="text-white/70 text-sm flex items-center gap-1 mt-0.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              {country}
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full p-2 translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
        </div>
        {/* Description appears on hover */}
        <p className="text-white/70 text-sm mt-2 max-h-0 overflow-hidden group-hover:max-h-10 transition-all duration-300">
          {description}
        </p>
      </div>
    </div>
  </div>
);

const PopularDestinations = () => (
  <section id="destinations" className="section-padding bg-background">
    <div className="container-wide mx-auto">
      {/* Header */}
      <div className="text-center mb-14">
        <span className="text-accent font-semibold text-sm uppercase tracking-widest">Explore the World</span>
        <h2 className="section-title mt-2">Popular Destinations</h2>
        <p className="section-subtitle mx-auto mt-3">
          Hand-picked destinations that promise extraordinary experiences and lifelong memories.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {destinations.map((dest) => (
          <DestinationCard key={dest.name} {...dest} />
        ))}
      </div>

      {/* View All */}
      <div className="text-center mt-12">
        <button className="border-2 border-primary text-primary px-8 py-3 rounded-2xl font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-200 hover:shadow-card">
          View All Destinations
        </button>
      </div>
    </div>
  </section>
);

export default PopularDestinations;
