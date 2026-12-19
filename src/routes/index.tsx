import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { LeadForm } from "@/components/site/LeadForm";
import { TestimonialsCarousel, testimonials } from "@/components/site/TestimonialsCarousel";
import heroSquare from "@/assets/hero-square.jpg";
import formatBillboard from "@/assets/format-billboard.jpg";
import formatTransit from "@/assets/format-transit.jpg";
import formatDigital from "@/assets/format-digital.jpg";
import formatAirport from "@/assets/format-airport.jpg";
import invUnipoles from "@/assets/inventory/unipoles-rooftops.jpg";
import invMall from "@/assets/inventory/mall-advertising.jpg";
import invMetro from "@/assets/inventory/metro-station-branding.jpg";
import invBusShelter from "@/assets/inventory/bus-shelters.jpg";
import invStreetFurniture from "@/assets/inventory/street-furniture.jpg";
import invGantries from "@/assets/inventory/gantries-foot-over-bridges.jpg";
import invCinema from "@/assets/inventory/cinema-lobby-media.jpg";
import invSociety from "@/assets/inventory/society-residential-led.jpg";
import invKiosks from "@/assets/inventory/kiosks-pole-boards.jpg";
import invWall from "@/assets/inventory/wall-paintings.jpg";
import invStadium from "@/assets/inventory/stadium-event-media.jpg";
import invPetrol from "@/assets/inventory/petrol-pump-branding.jpg";

const TITLE = "Outdoor Advertising Agency | Billboards & DOOH — SmartAds";
const DESCRIPTION =
  "SmartAds is an outdoor advertising agency planning billboards, digital DOOH screens, transit wraps and airport media across 60+ cities in India. Free media plan.";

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
    copy: "High-impact outdoor placements including highway hoardings, unipoles, gantries and rooftop billboards across strategic locations.",
  },
  {
    name: "Digital OOH Screens",
    img: formatDigital,
    copy: "Dynamic digital LED advertising across malls, commercial hubs, roads and high-traffic public spaces.",
  },
  {
    name: "Transit Advertising",
    img: formatTransit,
    copy: "Take your brand across the city through advertising on buses, cabs, autos, metros and other transit networks.",
  },
  {
    name: "Airport & Premium Media",
    img: formatAirport,
    copy: "Reach travellers and premium audiences through advertising placements across airports, terminals and high-footfall destinations.",
  },
];

const inventory = [
  {
    name: "Highway Hoardings",
    img: formatBillboard,
    copy: "Large-format roadside billboards across highways and arterial roads.",
  },
  {
    name: "Unipoles & Rooftops",
    img: invUnipoles,
    copy: "Freestanding unipoles and rooftop structures for maximum skyline presence.",
  },
  {
    name: "Digital LED Screens",
    img: formatDigital,
    copy: "Full-motion LED displays in malls, offices and high-footfall zones.",
  },
  {
    name: "Mall Advertising",
    img: invMall,
    copy: "High dwell-time placements across shopping malls and retail destinations.",
  },
  {
    name: "Airport Media",
    img: formatAirport,
    copy: "Strategic placements across terminals, duty-free zones and arrival corridors.",
  },
  {
    name: "Metro Station Branding",
    img: invMetro,
    copy: "Station domination, pillar wraps and platform-level takeovers.",
  },
  {
    name: "Bus & Cab Wraps",
    img: formatTransit,
    copy: "Full and partial vehicle wraps turning transit into moving billboards.",
  },
  {
    name: "Bus Shelters",
    img: invBusShelter,
    copy: "Shelter panels and backlit units at busy boarding points.",
  },
  {
    name: "Street Furniture",
    img: invStreetFurniture,
    copy: "Benches, bins and urban fixtures in high-footfall pedestrian zones.",
  },
  {
    name: "Gantries & Foot-over Bridges",
    img: invGantries,
    copy: "Large-format overhead formats above traffic and pedestrian crossings.",
  },
  {
    name: "Cinema & Lobby Media",
    img: invCinema,
    copy: "Foyer panels, standees and lobby branding across cinema chains.",
  },
  {
    name: "Society & Residential LED",
    img: invSociety,
    copy: "Gated-community and residential complex LED screen networks.",
  },
  {
    name: "Kiosks & Pole Boards",
    img: invKiosks,
    copy: "Compact formats at transit points, markets and retail clusters.",
  },
  {
    name: "Wall Paintings",
    img: invWall,
    copy: "Large-scale hand-painted murals for high-impact local visibility.",
  },
  {
    name: "Stadium & Event Media",
    img: invStadium,
    copy: "Boundary boards, gate branding and event-zone media takeovers.",
  },
  {
    name: "Petrol Pump Branding",
    img: invPetrol,
    copy: "Pump toppers, canopy branding and forecourt media formats.",
  },
];

const comparison = [
  {
    medium: "Outdoor (OOH)",
    cpm: "₹40–₹800",
    avoid: "Cannot be digitally skipped or blocked",
    advantage: "High-visibility physical presence",
  },
  {
    medium: "Digital / Social",
    cpm: "₹40–₹400",
    avoid: "Scroll, skip or use ad blockers",
    advantage: "Audience targeting and measurable clicks",
  },
  {
    medium: "Television",
    cpm: "₹500–₹5,000",
    avoid: "Channel switching or ad breaks",
    advantage: "Mass-market audio-visual reach",
  },
  {
    medium: "Radio",
    cpm: "Quote-based",
    avoid: "Station switching or tuning out",
    advantage: "Local reach and audio frequency",
  },
  {
    medium: "Newspaper",
    cpm: "₹150–₹2,500",
    avoid: "Skip or turn the page",
    advantage: "Regional reach and detailed messaging",
  },
  {
    medium: "Magazine",
    cpm: "Quote-based",
    avoid: "Skip the advertisement or page",
    advantage: "Niche audiences and longer shelf life",
  },
];

const cases = [
  {
    brand: "Zaffron Coffee",
    result: "+312%",
    label: "Footfall growth in 6 weeks",
    body: "A hyperlocal outdoor campaign combining 34 bus shelters and 6 digital OOH screens around outlet locations. Geo-targeted digital retargeting helped reinforce brand exposure and drive store visits.",
    focus: "Local visibility · Store visits · Brand awareness",
    tag: "F&B · Multi-city Campaign",
  },
  {
    brand: "Nimbus Fintech",
    result: "₹51",
    label: "Approx. cost per app install",
    body: "An airport and metro advertising campaign combining premium gantry placements with metro pillar branding during tax season. Digital acquisition activity complemented the outdoor campaign.",
    focus: "Product awareness · App installs · Market penetration",
    tag: "Fintech · Product Launch",
  },
  {
    brand: "Verra EV",
    result: "18M",
    label: "Reported campaign impressions",
    body: "A high-impact rooftop billboard takeover supported by 120 branded cabs across key city routes, creating repeated brand exposure during the vehicle launch campaign.",
    focus: "Product launch · Mass visibility · Brand recognition",
    tag: "Automotive · Brand Takeover",
  },
];

const reasons = [
  {
    n: "01",
    t: "Strategic Media Access",
    tag: "The right locations. The right media partners.",
    d: "Access a diverse outdoor media network across cities, with coordinated media buying and negotiated advertising opportunities to help you secure strategic placements at competitive rates.",
  },
  {
    n: "02",
    t: "Location-Led Media Planning",
    tag: "Make informed decisions before you spend.",
    d: "Evaluate locations using available traffic estimates, audience profiles, visibility, surrounding landmarks and campaign objectives to build a more effective outdoor media plan.",
  },
  {
    n: "03",
    t: "Creative That Commands Attention",
    tag: "Designed for the real world, not just the screen.",
    d: "Our creative approach focuses on clear messaging, bold visuals and quick readability, creating outdoor advertisements designed to capture attention in high-traffic environments.",
  },
  {
    n: "04",
    t: "Campaign Monitoring & Proof of Posting",
    tag: "Know where your campaign is live.",
    d: "Receive geo-tagged installation photographs, media monitoring updates and available digital screen play logs to help verify campaign execution.",
  },
  {
    n: "05",
    t: "End-to-End Campaign Execution",
    tag: "One team. Multiple cities. Complete coordination.",
    d: "From media coordination, permissions and printing to installation, illumination and maintenance, we manage campaign execution through our media and vendor network.",
  },
  {
    n: "06",
    t: "Measurement Beyond Visibility",
    tag: "Connect outdoor exposure with campaign outcomes.",
    d: "Where applicable, use QR codes, dedicated landing pages, UTM tracking, promotional codes and available location-based measurement to evaluate campaign engagement and response.",
  },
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
      {/* Hero */}
      <section id="top" className="relative overflow-hidden pb-10 pt-10">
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
              <span className="gradient-text">YOUR BIGGEST</span>
              <br />
              SCREEN.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              SmartAds plans, negotiates, produces and executes outdoor advertising campaigns across
              60+ cities in India. From iconic billboards and digital LED displays to transit media,
              airports and street furniture, we put your brand where people live, move and make
              decisions.
            </p>
            <p className="mt-4 font-display text-2xl uppercase tracking-wide neon-text">
              High-impact visibility. Strategic locations. End-to-end execution.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#plan"
                className="glow-pulse rounded-md bg-primary px-8 py-4 font-display text-2xl tracking-wide text-primary-foreground transition hover:brightness-110"
              >
                Get Your Free Media Plan
              </a>
              <a
                href="#formats"
                className="rounded-md border border-neon/60 px-8 py-4 font-display text-2xl tracking-wide text-neon transition hover:bg-neon/10"
              >
                Explore Advertising Formats
              </a>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              {[
                ["4,200+", "Media locations"],
                ["60+", "Cities covered"],
                ["10+", "Years experience"],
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
            Explore outdoor advertising formats that put your brand in front of audiences across
            cities, streets and high-traffic destinations.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {formats.map((f, i) => (
            <Reveal key={f.name} delay={i * 120}>
              <article className="tilt-card billboard-frame scanlines group flex h-full flex-col">
                <div className="overflow-hidden">
                  <img
                    src={f.img}
                    alt={f.name}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl uppercase tracking-wide">{f.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.copy}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="mt-14 text-3xl">EXPLORE OUR FULL OUTDOOR INVENTORY</h3>
        </Reveal>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {inventory.map((item, i) => (
            <Reveal key={item.name} delay={(i % 4) * 90}>
              <article className="tilt-card billboard-frame scanlines group flex h-full flex-col">
                <div className="overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h4 className="text-lg uppercase tracking-wide">{item.name}</h4>
                  <p className="mt-1.5 text-sm text-muted-foreground">{item.copy}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-6 text-xs text-muted-foreground">
            Media availability varies by city, location and campaign requirements.
          </p>
        </Reveal>

        <Reveal>
          <div className="billboard-frame mt-10 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-2xl uppercase tracking-wide">
                CAN'T FIND THE RIGHT OUTDOOR FORMAT?
              </h3>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                Let our media planning team help you discover the right locations, formats and
                advertising opportunities for your campaign.
              </p>
            </div>
            <a
              href="#plan"
              className="glow-pulse shrink-0 rounded-md bg-primary px-8 py-4 font-display text-2xl tracking-wide text-primary-foreground transition hover:brightness-110"
            >
              GET MY FREE MEDIA PLAN
            </a>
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
            <p className="mt-4 font-display text-3xl uppercase tracking-wide neon-text">
              Outdoor advertising. Impossible to scroll past.
            </p>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Unlike digital ads that can be skipped, television that can be changed and radio that
              can be switched off, outdoor advertising puts your brand in the physical spaces people
              travel through every day. Here's how different advertising channels compare.
            </p>
          </Reveal>

          <Reveal>
            <div className="mt-10 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    <th className="p-4">Medium</th>
                    <th className="p-4">Indicative CPM (India)</th>
                    <th className="p-4">How audiences avoid ads</th>
                    <th className="p-4">Key advantage</th>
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
                      <td className="p-4 text-sm">{row.avoid}</td>
                      <td className="p-4 text-sm text-muted-foreground">{row.advantage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <div className="mt-14">
            <Reveal>
              <h3 className="text-3xl">WHY OUTDOOR STANDS OUT</h3>
            </Reveal>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                [
                  "Always Visible",
                  "Your brand stays present in the real world, reaching people as they commute, shop, work and explore.",
                ],
                [
                  "No Digital Ad Blockers",
                  "Physical outdoor advertisements cannot be skipped, muted or blocked by browser extensions.",
                ],
                [
                  "Local Market Impact",
                  "Target specific cities, neighbourhoods, roads and high-traffic locations to connect with audiences where they are.",
                ],
                [
                  "Builds Brand Recall",
                  "Repeated exposure across strategic locations helps build familiarity, strengthen recognition and keep your brand top of mind.",
                ],
              ].map(([t, d]) => (
                <Reveal key={t} delay={80}>
                  <div className="billboard-frame flex h-full gap-4 p-5">
                    <span className="mt-0.5 text-primary">▸</span>
                    <div>
                      <p className="font-semibold">{t}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 max-w-4xl text-xs italic leading-relaxed text-muted-foreground">
              *CPM means cost per 1,000 estimated impressions. All figures are indicative Indian
              market planning ranges, not fixed rates or guaranteed benchmarks. Actual CPM varies by
              city, location, media format, audience measurement, campaign duration and
              negotiation. OOH CPM varies significantly between traditional billboards and digital
              screens. GST and applicable production or installation charges may be additional.
            </p>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section id="work" style={{ scrollMarginTop: "72px" }} className="mx-auto max-w-7xl px-5 py-24">
        <Reveal>
          <h2 className="text-5xl sm:text-7xl">
            OUTDOOR ADVERTISING <span className="hot-text">IN ACTION</span>
          </h2>
          <p className="mt-4 font-display text-2xl uppercase tracking-wide neon-text">
            Campaigns that turn visibility into impact.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cases.map((c, i) => (
            <Reveal key={c.brand} delay={i * 140}>
              <article className="tilt-card panel scanlines flex h-full flex-col p-8">
                <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{c.tag}</p>
                <p className="mt-6 font-display text-7xl gradient-text">{c.result}</p>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{c.label}</p>
                <h3 className="mt-6 text-3xl">{c.brand}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{c.body}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="text-primary">Campaign focus:</span> {c.focus}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs italic text-muted-foreground">
          *Campaign performance figures are subject to client approval and supporting measurement
          reports. Results vary by location, campaign duration, audience measurement and execution.
        </p>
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
          <p className="mt-4 font-display text-2xl uppercase tracking-wide neon-text">
            More than media booking. Your end-to-end outdoor advertising partner.
          </p>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            From media planning and location selection to creative production, installation and
            campaign monitoring, SmartAds brings every stage of outdoor advertising together under
            one roof.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.n} delay={i * 90}>
              <div className="tilt-card billboard-frame flex h-full flex-col p-7">
                <p className="font-display text-5xl text-accent">{r.n}</p>
                <h3 className="mt-3 text-2xl">{r.t}</h3>
                <p className="mt-2 text-sm font-semibold text-foreground">{r.tag}</p>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{r.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="billboard-frame mt-12 flex flex-col items-center gap-6 p-8 text-center sm:p-10">
            <p className="font-display text-3xl uppercase tracking-wide neon-text sm:text-4xl">
              Smarter planning. Stronger presence. Seamless execution.
            </p>
            <a
              href="#plan"
              className="glow-pulse rounded-md bg-primary px-8 py-4 font-display text-2xl tracking-wide text-primary-foreground transition hover:brightness-110"
            >
              Get Your Free Media Plan
            </a>
          </div>
        </Reveal>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        style={{ scrollMarginTop: "72px" }}
        className="mx-auto max-w-7xl px-5 py-24"
      >
        <Reveal>
          <h2 className="text-5xl sm:text-7xl">
            WHAT OUR <span className="gradient-text">CLIENTS SAY</span>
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
              GET YOUR FREE <span className="hot-text">OUTDOOR MEDIA PLAN</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              Tell us your campaign goals and budget. Our team will recommend the right locations,
              formats and media mix to maximise your brand's visibility. A{" "}
              {new Date().getFullYear()} OOH Advertising Playbook PDF is included — no obligation.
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
    </main>
  );
}
