import { useMemo, useState } from "react";

const formats = [
  { id: "billboard", label: "Classic billboard", base: 2800, imp: 420000 },
  { id: "dooh", label: "Digital LED screen", base: 4200, imp: 780000 },
  { id: "transit", label: "Transit / bus wrap", base: 1900, imp: 310000 },
  { id: "shelter", label: "Bus shelter / street furniture", base: 1100, imp: 180000 },
  { id: "airport", label: "Airport media", base: 6500, imp: 240000 },
];

const tiers = [
  { id: "metro", label: "Metro / Tier 1", mult: 1.6 },
  { id: "tier2", label: "Tier 2 city", mult: 1.0 },
  { id: "tier3", label: "Tier 3 / regional", mult: 0.68 },
];

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function PricingEstimator() {
  const [formatId, setFormatId] = useState("billboard");
  const [tierId, setTierId] = useState("tier2");
  const [faces, setFaces] = useState(6);
  const [weeks, setWeeks] = useState(4);

  const { total, impressions, cpm, saved } = useMemo(() => {
    const f = formats.find((x) => x.id === formatId)!;
    const t = tiers.find((x) => x.id === tierId)!;
    const volumeDiscount = faces >= 20 ? 0.82 : faces >= 10 ? 0.89 : faces >= 5 ? 0.94 : 1;
    const durationDiscount = weeks >= 12 ? 0.85 : weeks >= 8 ? 0.92 : 1;
    const gross = f.base * t.mult * faces * (weeks / 4);
    const net = gross * volumeDiscount * durationDiscount;
    const imps = f.imp * t.mult * faces * (weeks / 4);
    return {
      total: net,
      impressions: imps,
      cpm: (net / imps) * 1000,
      saved: gross - net,
    };
  }, [formatId, tierId, faces, weeks]);

  const control =
    "w-full rounded-md border border-input bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition focus:border-neon focus:ring-2 focus:ring-neon/40";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
      <div className="panel scanlines p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Format</span>
            <select
              className={`${control} mt-2`}
              value={formatId}
              onChange={(e) => setFormatId(e.target.value)}
            >
              {formats.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">Market</span>
            <select className={`${control} mt-2`} value={tierId} onChange={(e) => setTierId(e.target.value)}>
              {tiers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-8 space-y-8">
          <label className="block">
            <span className="flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                Number of faces
              </span>
              <span className="font-display text-3xl neon-text">{faces}</span>
            </span>
            <input
              type="range"
              min={1}
              max={40}
              value={faces}
              onChange={(e) => setFaces(Number(e.target.value))}
              className="mt-3 w-full accent-[var(--primary)]"
            />
          </label>

          <label className="block">
            <span className="flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                Campaign length
              </span>
              <span className="font-display text-3xl neon-text">{weeks} wks</span>
            </span>
            <input
              type="range"
              min={1}
              max={24}
              value={weeks}
              onChange={(e) => setWeeks(Number(e.target.value))}
              className="mt-3 w-full accent-[var(--primary)]"
            />
          </label>
        </div>
      </div>

      <div className="billboard-frame scanlines flex flex-col justify-between p-8">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            Estimated campaign cost
          </p>
          <p className="mt-2 font-display text-6xl gradient-text">{money(total)}</p>
          {saved > 0 && (
            <p className="mt-2 text-xs text-accent">
              Includes {money(saved)} in volume &amp; duration savings
            </p>
          )}

          <dl className="mt-8 space-y-4 text-sm">
            <div className="flex justify-between border-b border-border pb-3">
              <dt className="text-muted-foreground">Estimated impressions</dt>
              <dd className="font-display text-2xl">{Math.round(impressions).toLocaleString()}</dd>
            </div>
            <div className="flex justify-between border-b border-border pb-3">
              <dt className="text-muted-foreground">Effective CPM</dt>
              <dd className="font-display text-2xl neon-text">${cpm.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Cost per face / week</dt>
              <dd className="font-display text-2xl">{money(total / faces / weeks)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-8">
          <a
            href="#plan"
            className="glow-pulse block rounded-md bg-primary px-6 py-4 text-center font-display text-2xl tracking-wide text-primary-foreground transition hover:brightness-110"
          >
            Lock these rates
          </a>
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Indicative only. Final rates depend on site availability and illumination.
          </p>
        </div>
      </div>
    </div>
  );
}
