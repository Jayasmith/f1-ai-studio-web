const reviews = [
  {
    rating: "4.5/5",
    publication: "Gizmodo",
    quote: '"Editors Choice Award"',
    author: "Gizmodo"
  },
  {
    rating: "5/5",
    publication: "gamesradar+",
    quote: '"The Analogue 3D has solved my N64 woes, and it sets a new bar for retro console remakes"',
    author: "Gamesradar"
  },
  {
    rating: "4.5/5",
    publication: "PC Mag",
    quote: '"Editors Choice Award"',
    author: "PC Mag"
  },
  {
    rating: "9/10",
    publication: "W I R E D",
    quote: '"This is the best way to play classic N64 games in 2025"',
    author: "Wired"
  },
  {
    rating: "8.5/10",
    publication: "IGN",
    quote: '"The closest you can get to original hardware on a modern 4K TV"',
    author: "IGN"
  }
];

export default function Reviews() {
  return (
    <section className="py-24 px-6 overflow-hidden">
      <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-center mb-16">
        Analogue<sup className="text-[0.6em] ml-[1px]">3D</sup> Reviews
      </h2>

      {/* Horizontal Scroll Container */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-12 hide-scrollbar -mx-6 px-6">
        {reviews.map((review, idx) => (
          <div 
            key={idx} 
            className="min-w-[320px] md:min-w-[420px] h-[360px] bg-brand-card border border-brand-border rounded-2xl p-8 flex flex-col justify-between snap-start shrink-0"
          >
            <div className="flex justify-between items-start">
              <span className="text-5xl font-medium tracking-tighter">{review.rating}</span>
              <span className="text-lg font-bold tracking-tight">{review.publication}</span>
            </div>
            
            <div>
              <p className="text-lg leading-snug font-medium text-zinc-300 mb-4">
                {review.quote}
              </p>
              <p className="text-sm text-zinc-500">
                - {review.author}
              </p>
            </div>
          </div>
        ))}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
}
