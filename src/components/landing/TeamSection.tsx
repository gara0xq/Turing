const teamMembers = [
  {
    name: "Ahmed Hassan",
    role: "Organizer",
    description: "Leading the vision and strategy for TEDxITechSchoolYouth.",
  },
  {
    name: "Mariam Youssef",
    role: "Co-Organizer",
    description: "Coordinating all aspects of the TURING experience.",
  },
  {
    name: "Omar Khaled",
    role: "Operations Lead",
    description: "Ensuring seamless event logistics and execution.",
  },
  {
    name: "Sara Ahmed",
    role: "Speakers Lead",
    description: "Curating our exceptional lineup of speakers.",
  },
  {
    name: "Youssef Ali",
    role: "Marketing Lead",
    description: "Spreading the word and building our community.",
  },
  {
    name: "Nour Ibrahim",
    role: "Design Lead",
    description: "Creating the visual identity of TURING.",
  },
];

export function TeamSection() {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-heading text-sm font-medium uppercase tracking-wider mb-4">
            Team
          </span>
          <h2 className="font-heading text-display-sm md:text-display-md font-bold mb-4">
            The <span className="text-primary">Organizers</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Meet the passionate team behind TEDxITechSchoolYouth.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group text-center"
            >
              {/* Avatar Placeholder */}
              <div className="w-32 h-32 rounded-full bg-muted border-2 border-border group-hover:border-primary mx-auto mb-6 flex items-center justify-center transition-colors duration-300 overflow-hidden">
                <span className="font-heading text-3xl font-bold text-primary/50 group-hover:text-primary transition-colors">
                  {member.name.split(" ").map(n => n[0]).join("")}
                </span>
              </div>

              {/* Info */}
              <h3 className="font-heading text-lg font-bold mb-1">{member.name}</h3>
              <p className="text-primary font-heading text-sm font-medium uppercase tracking-wider mb-3">
                {member.role}
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
