import { useCallback, useEffect, useState } from "react";

export const testimonials = [
  {
    title: "A smooth experience from planning to execution.",
    quote:
      "SmartAds made our outdoor advertising campaign much easier to manage. Their team helped us identify suitable locations, coordinate media bookings and ensure smooth execution across multiple areas.",
    name: "Aarav Mehta",
    role: "Marketing Head · Consumer Brand",
  },
  {
    title: "The right visibility for our brand.",
    quote:
      "We wanted to increase our brand presence in key markets, and SmartAds helped us plan a campaign around the locations that mattered most to our audience. The coordination and support throughout the campaign were excellent.",
    name: "Priya Shah",
    role: "Brand Manager · Retail Company",
  },
  {
    title: "Reliable coordination across cities.",
    quote:
      "Managing an outdoor campaign across multiple cities can be challenging. SmartAds provided a single point of coordination for media planning, installation and campaign updates. It made the entire process more organised.",
    name: "Rahul Kapoor",
    role: "Marketing Director · Automotive Company",
  },
  {
    title: "A dependable advertising partner.",
    quote:
      "From understanding our requirements to suggesting suitable advertising formats, the SmartAds team was responsive and professional. We appreciated the transparency and attention given to campaign execution.",
    name: "Neha Desai",
    role: "Business Development Head · Financial Services Company",
  },
];

export function TestimonialsCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((n: number) => setI((n + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div
      className="panel scanlines relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
        style={{ transform: `translateX(-${i * 100}%)` }}
      >
        {testimonials.map((t) => (
          <figure key={t.name} className="w-full shrink-0 px-8 py-14 sm:px-16">
            <p className="font-display text-2xl uppercase tracking-wide neon-text">{t.title}</p>
            <p className="font-display text-5xl leading-[1.05] text-accent">“</p>
            <blockquote className="mt-2 max-w-3xl text-xl leading-relaxed sm:text-2xl">
              {t.quote}
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-neon/50 font-display text-xl neon-text">
                {t.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <span>
                <span className="block font-display text-2xl">{t.name}</span>
                <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {t.role}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border px-8 py-4">
        <div className="flex gap-2">
          {testimonials.map((t, idx) => (
            <button
              key={t.name}
              aria-label={`Show testimonial from ${t.name}`}
              onClick={() => go(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === i ? "w-8 bg-primary" : "w-2 bg-border hover:bg-neon"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            aria-label="Previous testimonial"
            onClick={() => go(i - 1)}
            className="rounded-md border border-border px-4 py-2 font-display text-lg transition hover:border-neon hover:text-neon"
          >
            ←
          </button>
          <button
            aria-label="Next testimonial"
            onClick={() => go(i + 1)}
            className="rounded-md border border-border px-4 py-2 font-display text-lg transition hover:border-neon hover:text-neon"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
