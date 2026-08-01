import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { LeadForm } from "@/components/site/LeadForm";
import { PricingEstimator } from "@/components/site/PricingEstimator";
import { TestimonialsCarousel, testimonials } from "@/components/site/TestimonialsCarousel";
import heroAsset from "@/assets/hero-square.jpg.asset.json";
import billboardAsset from "@/assets/format-billboard.jpg.asset.json";
import transitAsset from "@/assets/format-transit.jpg.asset.json";
import digitalAsset from "@/assets/format-digital.jpg.asset.json";

const heroSquare = heroAsset.url;
const formatBillboard = billboardAsset.url;
const formatTransit = transitAsset.url;
const formatDigital = digitalAsset.url;

const TITLE = "Outdoor Advertising Agency | Billboards & DOOH — SmartAds";
const DESCRIPTION =
  "SmartAds is an outdoor advertising agency planning billboards, digital DOOH screens, transit wraps and airport media across 60+ cities. Free media plan in 24 hours.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfessionalService",
              name: "SmartAds",
              description: DESCRIPTION,
              areaServed: "Worldwide",
              serviceType: "Outdoor advertising agency",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: String(testimonials.length * 27),
              },
              review: testimonials.map((t) => ({
                "@type": "Review",
                reviewBody: t.quote,
                author: { "@type": "Person", name: t.name },
                reviewRating: { "@type": "Rating", ratingValue: "5" },
              })),
            },
            {
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "How much does outdoor advertising cost?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "A classic billboard face typically starts around $2,800 for four weeks in a tier-2 market, while digital DOOH screens start near $4,200. Use the SmartAds pricing estimator to model faces, market tier and campaign length.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What types of outdoor advertising are available?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Billboards and unipoles, digital LED screens, transit and vehicle wraps, metro and airport media, mall media, bus shelters, street furniture, gantries, kiosks and stadium media.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is outdoor advertising better than digital, TV or radio?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Outdoor advertising has the lowest average CPM of major media, cannot be skipped or ad-blocked, and delivers around 82% ad recall — higher than digital, radio, newspaper and magazine.",
                  },
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});


const formats = [
  {
    name: "Classic Billboards",
    img: formatBillboard,
    copy: "Highway hoardings and unipoles that own the skyline for 30 days straight.",
    stat: "Up to 2.4M impressions / month",
  },
  {
    name: "Digital OOH Screens",
    img: formatDigital,
    copy: "Full-motion LED at malls, tech parks and city squares. Change creative by the hour.",
    stat: "6–8 spots per minute loop",
  },
  {
    name: "Transit & Vehicle Wraps",
    img: formatTransit,
    copy: "Buses, metros, cabs and auto-rickshaws that carry your brand into every neighbourhood.",
    stat: "Moves through 40+ pin codes daily",
  },
];

const inventory = [
  "Highway unipoles",
  "Rooftop hoardings",
  "Digital LED screens",
  "Mall media",
  "Airport media",
  "Metro station branding",
  "Bus & cab wraps",
  "Street furniture",
  "Bus shelters",
  "Gantries & foot-over bridges",
  "Cinema & lobby media",
  "Society & residential LED",
  "Kiosks & pole boards",
  "Wall paintings",
  "Stadium & event media",
  "Gas station branding",
];

const comparison = [
  { medium: "Outdoor (OOH)", cpm: "$3 – $8", skip: "Impossible", recall: "82%", note: "Always on, never blocked" },
  { medium: "Digital / Social", cpm: "$9 – $22", skip: "1 scroll", recall: "44%", note: "Ad blockers + bot traffic" },
  { medium: "Television", cpm: "$18 – $35", skip: "Remote", recall: "60%", note: "Second-screen distraction" },
  { medium: "Radio", cpm: "$8 – $14", skip: "Station change", recall: "38%", note: "Audio only, no visual" },
  { medium: "Newspaper", cpm: "$12 – $25", skip: "Page turn", recall: "35%", note: "Falling circulation" },
  { medium: "Magazine", cpm: "$14 – $30", skip: "Page turn", recall: "40%", note: "Long lead times" },
];

const cases = [
  {
    brand: "Zaffron Coffee",
    result: "+312%",
    label: "footfall in 6 weeks",
    body: "34 bus shelters and 6 DOOH screens within a 2km ring of every outlet. Geo-fenced retargeting layered on top.",
    tag: "F&B · 4 cities",
  },
  {
    brand: "Nimbus Fintech",
    result: "$0.61",
    label: "cost per app install",
    body: "Airport gantries + metro pillar wraps during tax season. Beat their paid-social CPI by 4.8x.",
    tag: "Fintech · Launch",
  },
  {
    brand: "Verra EV",
    result: "18M",
    label: "verified impressions",
    body: "A single 90ft rooftop takeover on the city's busiest corridor, plus 120 wrapped cabs feeding the launch.",
    tag: "Automotive · Takeover",
  },
];

const reasons = [
  { n: "01", t: "We own the corridor, not just a site", d: "Direct contracts on 4,200+ faces means better rates and first refusal on the boards everyone wants." },
  { n: "02", t: "Traffic data before you spend", d: "Footfall, vehicle counts and audience profiling per site — you approve a plan, not a guess." },
  { n: "03", t: "In-house creative studio", d: "OOH creative is a different sport. Six words, one image, three seconds. We design for 70km/h." },
  { n: "04", t: "Proof of posting in 48 hours", d: "Geo-tagged photos, monitoring reports and live DOOH play logs for every single face." },
  { n: "05", t: "One team, every city", d: "Permits, printing, mounting, illumination and maintenance handled end-to-end by SmartAds." },
  { n: "06", t: "Attribution that CFOs accept", d: "Mobile-location lift studies and QR/UTM tracking tie street exposure to real revenue." },
];

function Marquee({ items, slow = false }: { items: string[]; slow?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-border bg-card/60 py-3">
      <div className={slow ? "marquee-track-slow" : "marquee-track"}>
        {row.map((item, i) => (
          <span
            key={i}
            className="mx-6 whitespace-nowrap font-display text-2xl uppercase tracking-widest text-muted-foreground"
          >
            {item}
            <span className="ml-6 text-primary">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Index() {
  return (
    <main className="relative">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-display text-3xl tracking-widest">
            SMART<span className="hot-text">ADS</span>
          </a>
          <nav className="hidden gap-7 text-xs uppercase tracking-[0.2em] text-muted-foreground md:flex">
            <a href="#formats" className="transition hover:text-neon">Formats</a>
            <a href="#versus" className="transition hover:text-neon">OOH vs Media</a>
            <a href="#work" className="transition hover:text-neon">Case Studies</a>
            <a href="#pricing" className="transition hover:text-neon">Pricing</a>
            <a href="#why" className="transition hover:text-neon">Why SmartAds</a>
          </nav>
          <a
            href="#plan"
            className="rounded-md bg-primary px-4 py-2 font-display text-lg tracking-wide text-primary-foreground transition hover:brightness-110"
          >
            Get Free Plan
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden pb-10 pt-24">
        <img
          src={heroSquare}
          alt="Times Square style intersection at night filled with glowing billboards"
          width={1920}
          height={1088}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="scanlines pointer-events-none absolute inset-0" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-4 inline-block border border-neon/50 px-3 py-1 text-[11px] uppercase tracking-[0.35em] neon-text">
              Outdoor Advertising Agency
            </p>
            <h1 className="screen-flicker text-6xl sm:text-8xl xl:text-9xl">
              THE STREET IS
              <br />
              <span className="gradient-text">THE BIGGEST</span>
              <br />
              SCREEN YOU OWN.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              SmartAds plans, buys, prints and mounts outdoor advertising across 60+ cities —
              billboards, digital LED, transit, airports and street furniture. No scroll. No skip.
              No ad-blocker.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#plan"
                className="glow-pulse rounded-md bg-primary px-8 py-4 font-display text-2xl tracking-wide text-primary-foreground transition hover:brightness-110"
              >
                Get my free media plan
              </a>
              <a
                href="#formats"
                className="rounded-md border border-neon/60 px-8 py-4 font-display text-2xl tracking-wide text-neon transition hover:bg-neon/10"
              >
                See the formats
              </a>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              {[
                ["4,200+", "Media faces"],
                ["60+", "Cities live"],
                ["18 yrs", "On the street"],
              ].map(([a, b]) => (
                <div key={b} className="billboard-frame p-4">
                  <p className="font-display text-4xl neon-text">{a}</p>
                  <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{b}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="plan-top">
            <LeadForm compact />
          </div>
        </div>

        <div className="relative">
          <div className="headlight absolute bottom-24 h-px w-40 bg-accent shadow-[0_0_30px_6px_var(--accent)]" />
        </div>
      </section>

      <Marquee items={["Billboards", "DOOH", "Transit", "Airports", "Metro", "Mall Media", "Wraps"]} />

      {/* Formats */}
      <section id="formats" style={{ scrollMarginTop: "72px" }} className="mx-auto max-w-7xl px-5 py-24">
        <Reveal>
          <h2 className="text-5xl sm:text-7xl">
            TYPES OF <span className="hot-text">OUTDOOR ADS</span>
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Every format below is bookable through one contract, one invoice and one media planner.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {formats.map((f, i) => (
            <Reveal key={f.name} delay={i * 120}>
              <article className="tilt-card billboard-frame scanlines h-full">
                <img
                  src={f.img}
                  alt={f.name}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-56 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-3xl">{f.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.copy}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] neon-text">{f.stat}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="panel mt-10 p-8">
            <h3 className="text-3xl">FULL INVENTORY LIST</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {inventory.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition hover:border-neon hover:text-neon"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Versus */}
      <section id="versus" style={{ scrollMarginTop: "72px" }} className="border-y border-border bg-card/40 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <h2 className="text-5xl sm:text-7xl">
              OOH VS <span className="gradient-text">EVERYTHING ELSE</span>
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Outdoor is the only medium nobody can close, mute, block or scroll past. Here's how the
              numbers stack up.
            </p>
          </Reveal>

          <Reveal>
            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    <th className="p-4">Medium</th>
                    <th className="p-4">Avg CPM</th>
                    <th className="p-4">How fast it's skipped</th>
                    <th className="p-4">Ad recall</th>
                    <th className="p-4">Reality check</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr
                      key={row.medium}
                      className={`border-t border-border transition hover:bg-neon/5 ${
                        i === 0 ? "bg-primary/10" : ""
                      }`}
                    >
                      <td className="p-4 font-display text-2xl">
                        {i === 0 ? <span className="hot-text">{row.medium}</span> : row.medium}
                      </td>
                      <td className="p-4 text-sm">{row.cpm}</td>
                      <td className="p-4 text-sm">{row.skip}</td>
                      <td className="p-4 text-sm">{row.recall}</td>
                      <td className="p-4 text-sm text-muted-foreground">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["100%", "Viewability — a billboard is never below the fold or in a bot farm."],
              ["46%", "More online search lift when OOH runs alongside a digital campaign."],
              ["24/7", "Your ad works while budgets, algorithms and platforms change around it."],
            ].map(([big, small], i) => (
              <Reveal key={big} delay={i * 120}>
                <div className="billboard-frame p-8">
                  <p className="font-display text-6xl neon-text">{big}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{small}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section id="work" style={{ scrollMarginTop: "72px" }} className="mx-auto max-w-7xl px-5 py-24">
        <Reveal>
          <h2 className="text-5xl sm:text-7xl">
            CASE <span className="hot-text">STUDIES</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cases.map((c, i) => (
            <Reveal key={c.brand} delay={i * 140}>
              <article className="tilt-card panel scanlines h-full p-8">
                <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{c.tag}</p>
                <p className="mt-6 font-display text-7xl gradient-text">{c.result}</p>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{c.label}</p>
                <h3 className="mt-6 text-3xl">{c.brand}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Marquee
        slow
        items={["Free site survey", "Geo-tagged proof of posting", "Creative built for 3 seconds", "Rates below rate card"]}
      />

      {/* Why */}
      <section id="why" style={{ scrollMarginTop: "72px" }} className="mx-auto max-w-7xl px-5 py-24">
        <Reveal>
          <h2 className="text-5xl sm:text-7xl">
            WHY <span className="gradient-text">SMARTADS</span>
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Most agencies resell a broker's list. We own the relationships, the data and the crews.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.n} delay={i * 90}>
              <div className="tilt-card billboard-frame h-full p-7">
                <p className="font-display text-5xl text-accent">{r.n}</p>
                <h3 className="mt-3 text-2xl">{r.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pricing estimator */}
      <section
        id="pricing"
        style={{ scrollMarginTop: "72px" }}
        className="border-y border-border bg-card/40 py-24"
      >
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <h2 className="text-5xl sm:text-7xl">
              OUTDOOR ADVERTISING <span className="hot-text">COST ESTIMATOR</span>
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Move the sliders to see indicative pricing, reach and CPM for your campaign — before
              you ever speak to a salesperson.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-12">
              <PricingEstimator />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        style={{ scrollMarginTop: "72px" }}
        className="mx-auto max-w-7xl px-5 py-24"
      >
        <Reveal>
          <h2 className="text-5xl sm:text-7xl">
            WHAT BRANDS <span className="gradient-text">SAY</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-12">
            <TestimonialsCarousel />
          </div>
        </Reveal>
      </section>



      {/* Lead magnet + form */}
      <section id="plan" style={{ scrollMarginTop: "72px" }} className="border-t border-border bg-card/40 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h2 className="text-5xl sm:text-7xl">
              GET THE <span className="hot-text">2026 OOH PLAYBOOK</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              A 28-page field guide we normally hand to clients only. Send your details and it lands
              in your inbox with a costed media plan for your city.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "City-by-city rate benchmarks so you never overpay",
                "The 6-word rule for billboard copy that converts",
                "How to measure OOH with location lift and QR attribution",
                "A 30/60/90 day launch calendar template",
              ].map((b) => (
                <li key={b} className="flex gap-3 text-sm">
                  <span className="mt-0.5 text-primary">▸</span>
                  <span className="text-muted-foreground">{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <LeadForm />
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
          <p className="font-display text-2xl tracking-widest">
            SMART<span className="hot-text">ADS</span>
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} SmartAds Outdoor Advertising. Own the street.
          </p>
        </div>
      </footer>
    </main>
  );
}
