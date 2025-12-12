const galleryImages = [
  { id: 1, title: "Previous Event" },
  { id: 2, title: "Speaker Session" },
  { id: 3, title: "Networking" },
  { id: 4, title: "Workshop" },
  { id: 5, title: "Performance" },
  { id: 6, title: "Audience" },
];

export function GallerySection() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary font-heading text-sm font-medium uppercase tracking-wider mb-4">
            Gallery
          </span>
          <h2 className="font-heading text-display-sm md:text-display-md font-bold mb-4">
            Moments from <span className="text-primary">Previous Events</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Relive the energy and inspiration from our past TEDx events.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative overflow-hidden rounded-2xl bg-muted border border-border ${
                index === 0 || index === 3 ? "md:row-span-2" : ""
              }`}
            >
              <div className={`${index === 0 || index === 3 ? "aspect-[3/4]" : "aspect-video"} relative`}>
                {/* Placeholder Content */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                      <span className="text-primary font-heading font-bold">{image.id}</span>
                    </div>
                    <p className="text-muted-foreground text-sm">{image.title}</p>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-primary-foreground font-heading font-bold">{image.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
