import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Platinum",
    slots: 2,
    className: "tier-platinum bg-card",
  },
  {
    name: "Gold",
    slots: 3,
    className: "tier-gold bg-card",
  },
  {
    name: "Silver",
    slots: 4,
    className: "tier-silver bg-card",
  },
  {
    name: "In-Kind",
    slots: 6,
    className: "tier-inkind bg-card",
  },
];

export function SponsorsSection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-heading text-sm font-medium uppercase tracking-wider mb-4">
            Partners
          </span>
          <h2 className="font-heading text-display-sm md:text-display-md font-bold mb-4">
            Our <span className="text-primary">Sponsors</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Partner with us to inspire the next generation of innovators.
          </p>
        </div>

        {/* Sponsor Tiers */}
        <div className="space-y-12 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <div key={tier.name}>
              <h3 className="font-heading text-lg font-bold text-center mb-6 uppercase tracking-wider">
                {tier.name} <span className="text-muted-foreground font-normal">Sponsors</span>
              </h3>
              <div className={`grid gap-4 ${
                tier.slots <= 2 ? "grid-cols-1 sm:grid-cols-2" :
                tier.slots <= 4 ? "grid-cols-2 md:grid-cols-4" :
                "grid-cols-3 md:grid-cols-6"
              }`}>
                {Array.from({ length: tier.slots }).map((_, index) => (
                  <div
                    key={index}
                    className={`aspect-video rounded-xl flex items-center justify-center ${tier.className} transition-all duration-300`}
                  >
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center mx-auto mb-2">
                        <span className="text-muted-foreground text-xs font-heading">LOGO</span>
                      </div>
                      <p className="text-muted-foreground text-xs">Your Brand Here</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Interested in sponsoring TURING 2026?
          </p>
          <Link to="/sponsors">
            <Button variant="outline" size="lg">
              Become a Sponsor
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
