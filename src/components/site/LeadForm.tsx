import { useState } from "react";
import { z } from "zod";

const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid work email").max(255),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(20),
  city: z.string().trim().min(2, "Where do you want to advertise?").max(100),
  budget: z.string().trim().max(50),
  message: z.string().trim().max(1000),
});

type Errors = Partial<Record<keyof z.infer<typeof leadSchema>, string>>;

const fieldClass =
  "w-full rounded-md border border-input bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-neon focus:ring-2 focus:ring-neon/40";

export function LeadForm({ compact = false }: { compact?: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = leadSchema.safeParse({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      city: String(fd.get("city") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      message: String(fd.get("message") ?? ""),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        next[issue.path[0] as keyof Errors] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setDone(true);
  }

  if (done) {
    return (
      <div className="panel scanlines p-10 text-center">
        <p className="display text-5xl neon-text">You're on the grid.</p>
        <p className="mt-4 text-sm text-muted-foreground">
          Our media planner will call you within 24 hours with a site list, photos and pricing for
          your city — plus the free OOH Playbook in your inbox.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="panel scanlines p-6 sm:p-8" noValidate>
      <p className="display text-3xl">
        Get your <span className="hot-text">free outdoor media plan</span>
      </p>
      <p className="mt-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
        {new Date().getFullYear()} OOH Advertising Playbook PDF included · No obligation
      </p>

      <div className={`mt-6 grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <input name="name" placeholder="Full name" className={fieldClass} maxLength={100} />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
        </div>
        <div>
          <input name="email" placeholder="Work email" className={fieldClass} maxLength={255} />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
        </div>
        <div>
          <input name="phone" placeholder="Phone / WhatsApp" className={fieldClass} maxLength={20} />
          {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
        </div>
        <div>
          <input name="city" placeholder="Target city / route" className={fieldClass} maxLength={100} />
          {errors.city && <p className="mt-1 text-xs text-destructive">{errors.city}</p>}
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <select name="budget" className={fieldClass} defaultValue="">
            <option value="">Monthly campaign budget</option>
            <option>Under ₹5,00,000</option>
            <option>₹5,00,000 – ₹25,00,000</option>
            <option>₹25,00,000 – ₹1,00,00,000</option>
            <option>₹1,00,00,000+</option>
          </select>
        </div>
        <div className={compact ? "" : "sm:col-span-2"}>
          <textarea
            name="message"
            rows={3}
            maxLength={1000}
            placeholder="What are you launching?"
            className={fieldClass}
          />
        </div>
      </div>

      <button
        type="submit"
        className="glow-pulse mt-6 w-full rounded-md bg-primary px-6 py-4 font-display text-2xl tracking-wide text-primary-foreground transition hover:brightness-110"
      >
        Get my free media plan
      </button>
      <p className="mt-3 text-center text-[11px] text-muted-foreground">
        Let's find the right outdoor spaces for your brand.
      </p>
    </form>
  );
}
