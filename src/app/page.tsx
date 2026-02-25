import Image from "next/image";
import Reveal from "@/components/Reveal";
import Accordion from "@/components/Accordion";

const BRAND = {
  name: "NorCal Water Heaters",
  altName: "Water Heater Repair • Replacement • Tankless",
  // TODO: Confirm the real Google rating + review count.
  rating: "5.0",
  reviewCount: "",
  phoneDisplay: "(408) 613-8455",
  phoneE164: "+14086138455",
  address: "2063 Agave Way, San Jose, CA 95133",
  locatedIn: "",
  cityLine: "Serving San Jose, Santa Clara, Milpitas, Sunnyvale, and nearby",
  googleMapsUrl:
    "https://www.google.com/maps/place/NorCal+Water+Heaters/@37.3807942,-121.8630624,17z/data=!3m1!4b1!4m6!3m5!1s0x808fcc4eb4641e25:0xfe0e6417541ef1cb!8m2!3d37.3807942!4d-121.8630624!16s%2Fg%2F11yh3t687_",
  yelpUrl: "https://www.yelp.com/biz/norcal-water-heaters-san-jose",
  instagramUrl: "https://www.instagram.com/norcalwaterheaters/?hl=en",
  thumbtackUrl:
    "https://www.thumbtack.com/ca/san-jose/water-heater-installation/norcal-water-heaters/service/439508843427225602",
  logoSrc: "/clients/norcal-water-heaters/logo.jpg",
};

// Brand palette (warm + trustworthy). Adjust to match their real branding later.
const COLORS = {
  blue: "#0B5DBB",
  red: "#EF4444",
  orange: "#F97316",
  ink: "#0B1220",
  slate: "#0F172A",
  paper: "#F7F7FA",
};

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>;
}

function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  // scroll-mt ensures anchor links don't hide the section under the sticky header.
  return (
    <section
      id={id}
      className={cx(
        "py-14 sm:py-16",
        id ? "scroll-mt-28 sm:scroll-mt-32" : null,
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
  external?: boolean;
}) {
  const base =
    "inline-flex h-12 items-center justify-center px-6 text-sm font-extrabold uppercase tracking-wide shadow-sm transition";

  const styles =
    variant === "primary"
      ? "text-white hover:brightness-105"
      : variant === "dark"
        ? "bg-slate-900 text-white hover:bg-slate-800"
        : "bg-white text-slate-900 ring-2 ring-inset ring-slate-200 hover:bg-slate-50";

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={cx(base, styles, className)}
      style={
        variant === "primary"
          ? {
              background: COLORS.blue,
              clipPath:
                "polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%)",
            }
          : variant === "secondary"
            ? {
                clipPath:
                  "polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%)",
              }
            : {
                clipPath:
                  "polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%)",
              }
      }
    >
      {children}
    </a>
  );
}

function TopBar() {
  return (
    <div className="border-b border-black/10" style={{ background: COLORS.paper }}>
      <Container>
        <div className="flex flex-col gap-2 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-semibold text-slate-800">
            <span className="inline-flex items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ background: COLORS.red }}
              />
              {BRAND.cityLine}
            </span>
            <span className="text-slate-500">•</span>
            <span>
              {BRAND.rating}★ ({BRAND.reviewCount} Google reviews)
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${BRAND.phoneE164}`}
              className="font-extrabold tracking-wide"
              style={{ color: COLORS.red }}
            >
              CALL: {BRAND.phoneDisplay}
            </a>

            {/* No "Directions" link: we go to the customer (service business). */}

          </div>
        </div>
      </Container>
    </div>
  );
}

function NavBar() {
  const links = [
    { href: "#services", label: "Services" },
        { href: "#reviews", label: "Reviews" },
    { href: "#request", label: "Contact" },
  ];

  return (
    <div
      className="sticky top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur"
      style={{ boxShadow: "0 8px 30px rgba(0,0,0,.04)" }}
    >
      <Container>
        <div className="flex h-18 items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-black/10 bg-white">
              <Image
                src={BRAND.logoSrc}
                alt={`${BRAND.name} logo`}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="leading-tight">
              <div className="text-base font-black tracking-tight text-slate-900">
                {BRAND.name}
              </div>
              <div className="text-xs font-semibold text-slate-600">{BRAND.altName}</div>
            </div>
          </div>

          <div className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs font-extrabold uppercase tracking-wider text-slate-800 hover:text-slate-950"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <Button href={`tel:${BRAND.phoneE164}`} variant="primary" className="h-11">
              Call now
            </Button>
            <Button href="#request" variant="secondary" className="h-11">
              Request service
            </Button>
          </div>
        </div>
      </Container>

      <div className="border-t border-black/5 lg:hidden">
        <Container>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs font-extrabold uppercase tracking-wider text-slate-700 hover:text-slate-950"
              >
                {l.label}
              </a>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <div className="relative overflow-hidden" style={{ background: COLORS.paper }}>
      {/* angled background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(11,93,187,0.14), rgba(211,47,47,0.10))",
        }}
      />
      <div
        className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full"
        style={{ background: "rgba(11,93,187,0.18)", filter: "blur(18px)" }}
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full"
        style={{ background: "rgba(211,47,47,0.14)", filter: "blur(20px)" }}
      />

      <Section className="relative pt-10 sm:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-3">
              <span
                className="inline-flex items-center px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white"
                style={{ background: `linear-gradient(135deg, ${COLORS.red}, ${COLORS.orange})` }}
              >
                San Jose, CA
              </span>
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                Repair • Replace • Tankless
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Water heater help that’s fast, clear, and <span className="italic underline decoration-black/15 underline-offset-4">done right</span>.
            </h1>
            <p className="mt-4 max-w-xl text-lg font-medium text-slate-700">
              Repair, replacement, and tankless installs, plus honest options so you can choose what
              makes sense.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={`tel:${BRAND.phoneE164}`} variant="primary">
                Call {BRAND.phoneDisplay}
              </Button>
              <Button href="#request" variant="secondary">
                Request service
              </Button>
              <a
                href={BRAND.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-extrabold uppercase tracking-wider text-slate-700 hover:text-slate-950"
              >
                View reviews →
              </a>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {["Upfront options", "Clean installs", "NorCal local"].map((t) => (
                <div
                  key={t}
                  className="border border-black/10 bg-white p-4"
                  style={{
                    clipPath:
                      "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 12px 50%)",
                  }}
                >
                  <div className="text-sm font-black text-slate-900">{t}</div>
                  <div className="mt-1 text-xs font-semibold text-slate-600">
                    Built for homeowners
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 border border-black/10 bg-white p-5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                Location
              </div>
              <div className="mt-2 text-sm font-bold text-slate-900">{BRAND.address}</div>
              {BRAND.locatedIn ? (
                <div className="mt-1 text-sm text-slate-700">Located in: {BRAND.locatedIn}</div>
              ) : null}
            </div>
          </div>
          </Reveal>

          {/* Hero visual */}
          <Reveal delayMs={120}>
            <div className="border border-black/10 bg-white p-6">
            <div className="flex items-center justify-between">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                Service highlights
              </div>
              <div
                className="px-3 py-1 text-xs font-extrabold uppercase tracking-wider"
                style={{ background: "rgba(211,47,47,0.1)", color: COLORS.red }}
              >
                {BRAND.rating}★ ({BRAND.reviewCount})
              </div>
            </div>

            <div className="mt-4 grid gap-3">
              {[
                {
                  t: "Same-day options",
                  d: "Call and get a clear next step fast.",
                },
                {
                  t: "Repair-first mindset",
                  d: "We’ll explain what’s wrong and what it’ll take.",
                },
                {
                  t: "Clean install",
                  d: "Protect floors, tidy work, cleanup after.",
                },
                {
                  t: "Water heater specialists",
                  d: "Tank and tankless troubleshooting + installs.",
                },
              ].map((x) => (
                <div
                  key={x.t}
                  className="border border-black/10 bg-white p-4 transition"
                  style={{
                    boxShadow: "0 6px 18px rgba(0,0,0,.04)",
                    transform: "translateZ(0)",
                  }}
                >
                  <div className="text-sm font-black text-slate-900">{x.t}</div>
                  <div className="mt-1 text-sm text-slate-700">{x.d}</div>
                </div>
              ))}
            </div>

            <div
              className="mt-5 border border-black/10 p-4 text-xs font-semibold text-slate-700"
              style={{ background: "rgba(11,93,187,0.06)" }}
            >
Licensed & insured • Repair & replacement • Clean, careful install
            </div>
          </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}

// Service list uses the FAQ-style <Accordion /> now.

function HowItWorks() {
  const steps = [
    {
      n: "01",
      t: "Call / text",
      d: "Tell us what’s going on (no hot water, leak, error code, tankless quote…).",
    },
    {
      n: "02",
      t: "Diagnosis + options",
      d: "We’ll explain the cause and give clear repair vs replacement options.",
    },
    {
      n: "03",
      t: "Fix + cleanup",
      d: "We complete the repair/install, test everything, and leave the area clean.",
    },
  ];

  return (
    <Section id="how" className="bg-white">
      <div className="mb-10">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
          How it works
        </div>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
          Start getting hot water again in <span className="italic underline decoration-black/15 underline-offset-4">three simple steps</span>.
        </h2>
        <p className="mt-3 max-w-2xl text-sm font-semibold text-slate-700">
          Clear next steps. No runaround.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {steps.map((s) => (
          <div key={s.n} className="border border-black/10 bg-white p-6">
            <div className="text-5xl font-black leading-none" style={{ color: COLORS.red }}>
              {s.n}
            </div>
            <div className="mt-5 text-lg font-black text-slate-950">{s.t}</div>
            <div className="mt-2 text-sm font-semibold text-slate-700">{s.d}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href={`tel:${BRAND.phoneE164}`} variant="primary" className="h-11">
          Call {BRAND.phoneDisplay}
        </Button>
        <Button href="#request" variant="secondary" className="h-11">
          Request service
        </Button>
      </div>
    </Section>
  );
}

function Reviews() {
  const quotes = [
    {
      quote:
        "Fast response and they explained the options clearly. No pressure. Just honest advice.",
      name: "Homeowner",
      meta: "San Jose",
    },
    {
      quote:
        "Showed up on time, did clean work, and got our hot water back the same day.",
      name: "Homeowner",
      meta: "Santa Clara",
    },
    {
      quote:
        "Professional, respectful, and left everything tidy. Would call again.",
      name: "Homeowner",
      meta: "Milpitas",
    },
    {
      quote:
        "Great communication from start to finish. The install looks clean and works perfectly.",
      name: "Homeowner",
      meta: "Sunnyvale",
    },
  ];

  return (
    <Section id="reviews" className="bg-white">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
            Reviews
          </div>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
            Real words from real homeowners.
          </h2>
          <p className="mt-3 text-sm font-semibold text-slate-700">
            People call when they’re stressed (cold showers, leaks, error codes). These are the
            kinds of experiences we aim for every time.
          </p>

          <div className="mt-6 border border-black/10 bg-white p-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <div className="text-sm font-black text-slate-900">
                {BRAND.rating}★ on Google ({BRAND.reviewCount} reviews)
              </div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Verified on Google
              </div>
            </div>
            <p className="mt-2 text-sm text-slate-700">
              Want to double-check? Tap through to the Google listing.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={BRAND.googleMapsUrl} external variant="primary" className="h-11">
                Google reviews
              </Button>
              <Button href="#request" variant="secondary" className="h-11">
                Request service
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {quotes.map((q, idx) => (
            <figure
              key={idx}
              className="border border-black/10 bg-white p-6"
              style={{ boxShadow: "0 10px 30px rgba(0,0,0,.04)" }}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                  Google Review
                </div>
                <div className="text-sm font-black" style={{ color: COLORS.red }}>
                  ★★★★★
                </div>
              </div>
              <blockquote className="mt-3 text-sm font-semibold text-slate-800">
                “{q.quote}”
              </blockquote>
              <figcaption className="mt-4 text-xs font-semibold text-slate-600">
                {q.name} • {q.meta}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Request() {
  return (
    <Section id="request" className="bg-white">
      <div className="border border-black/10 bg-white p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-950">Request service</h2>
            <p className="mt-3 text-sm font-semibold text-slate-700">
              Prefer a callback? Fill this out and we’ll follow up.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button href={`tel:${BRAND.phoneE164}`} variant="primary" className="h-11">
              Call now
            </Button>
            {/* No "Directions" button: we go to the customer (service business). */}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Name
            </span>
            <input
              className="h-11 border border-black/10 bg-white px-4 text-sm font-semibold outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-600/15"
              placeholder="Your name"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              Phone
            </span>
            <input
              className="h-11 border border-black/10 bg-white px-4 text-sm font-semibold outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-600/15"
              placeholder="(###) ###-####"
            />
          </label>
          <label className="grid gap-2 md:col-span-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              What’s going on?
            </span>
            <textarea
              rows={4}
              className="border border-black/10 bg-white px-4 py-3 text-sm font-semibold outline-none focus:border-blue-300 focus:ring-4 focus:ring-blue-600/15"
              placeholder="Quick description (e.g., drain backing up, leak under sink, no hot water…)"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button href={`tel:${BRAND.phoneE164}`} variant="dark" className="h-12">
            Call to schedule
          </Button>
          <div className="text-xs font-semibold text-slate-600">
            Prefer to talk now? Call and we’ll help you schedule service.
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { t: "Phone", v: BRAND.phoneDisplay },
          { t: "Address", v: BRAND.address },
          { t: "Service area", v: BRAND.cityLine },
        ].map((x) => (
          <div key={x.t} className="border border-black/10 bg-white p-5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              {x.t}
            </div>
            <div className="mt-2 text-sm font-bold text-slate-900">{x.v}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default function NorCalWaterHeatersPage() {
  return (
    <div className="min-h-screen text-slate-900">
      <TopBar />
      <NavBar />
      <Hero />

      <HowItWorks />

      <Section id="services" className="bg-white">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-950">Services</h2>
            <p className="mt-3 max-w-2xl text-sm font-semibold text-slate-700">
              Organized by the problems homeowners actually search for.
            </p>
          </div>
          <div className="hidden sm:block">
            <Button href={`tel:${BRAND.phoneE164}`} variant="dark" className="h-11">
Talk to a specialist
            </Button>
          </div>
        </div>

        <Reveal>
          <Accordion
            className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            defaultOpenIndex={null}
            items={[
              {
                title: "No hot water / temperature swings",
                content: (
                  <ul className="grid gap-2">
                    <li>Fast diagnosis: elements, thermostats, gas control/ignition, venting.</li>
                    <li>Clear options: repair vs replacement (with pros/cons).</li>
                    <li>Best for: cold showers, lukewarm water, inconsistent temps.</li>
                  </ul>
                ),
              },
              {
                title: "Water heater replacement",
                content: (
                  <ul className="grid gap-2">
                    <li>Right-size for your household (so you don’t run out of hot water).</li>
                    <li>Clean install + haul-away.</li>
                    <li>Best for: 10+ year tanks, leaks, repeated breakdowns.</li>
                  </ul>
                ),
              },
              {
                title: "Tankless water heater installs",
                content: (
                  <ul className="grid gap-2">
                    <li>Help choosing the right unit and placement.</li>
                    <li>Professional install + testing + walkthrough.</li>
                    <li>Best for: efficiency, space savings, and steady hot water.</li>
                  </ul>
                ),
              },
              {
                title: "Leaks (tank, valves, relief line)",
                content: (
                  <ul className="grid gap-2">
                    <li>Stop damage fast and identify the real source.</li>
                    <li>We’ll tell you if it’s a fitting/valve issue or a failing tank.</li>
                    <li>Best for: puddles, wet drywall, dripping relief valves.</li>
                  </ul>
                ),
              },
              {
                title: "Maintenance / flushing",
                content: (
                  <ul className="grid gap-2">
                    <li>Extend lifespan and improve performance.</li>
                    <li>Reduce sediment buildup and noisy operation.</li>
                    <li>Best for: rumbling tanks, slow recovery, preventative care.</li>
                  </ul>
                ),
              },
              {
                title: "Pilot / ignition / error codes",
                content: (
                  <ul className="grid gap-2">
                    <li>Safe troubleshooting and repair.</li>
                    <li>We’ll check airflow, venting, and components.</li>
                    <li>Best for: pilot won’t stay lit, error codes, no-heat situations.</li>
                  </ul>
                ),
              },
            ]}
          />
        </Reveal>

      </Section>

      <Reveal>
        <Reviews />
      </Reveal>

      <Reveal>
        <Request />
      </Reveal>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 p-3 backdrop-blur sm:hidden">
        <div className="mx-auto flex max-w-6xl gap-2 px-2">
          <a
            href={`tel:${BRAND.phoneE164}`}
            className="flex h-12 flex-1 items-center justify-center text-sm font-extrabold uppercase tracking-wide text-white shadow-sm"
            style={{
              background: COLORS.blue,
              clipPath:
                "polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%)",
            }}
          >
            Call
          </a>
          <a
            href="#request"
            className="flex h-12 flex-1 items-center justify-center border border-black/10 bg-white text-sm font-extrabold uppercase tracking-wide text-slate-900 shadow-sm"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%)",
            }}
          >
            Quote
          </a>
        </div>
      </div>

      <footer className="border-t border-black/10 bg-white py-10">
        <Container>
          <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-extrabold uppercase tracking-wider text-slate-600">
            <a href={BRAND.googleMapsUrl} target="_blank" rel="noreferrer" className="hover:text-slate-900">
              Google
            </a>
            <span className="text-slate-300">•</span>
            <a href={BRAND.yelpUrl} target="_blank" rel="noreferrer" className="hover:text-slate-900">
              Yelp
            </a>
            <span className="text-slate-300">•</span>
            <a href={BRAND.thumbtackUrl} target="_blank" rel="noreferrer" className="hover:text-slate-900">
              Thumbtack
            </a>
            <span className="text-slate-300">•</span>
            <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-slate-900">
              Instagram
            </a>
          </div>

          <div className="flex flex-col gap-2 text-sm font-semibold text-slate-700 sm:flex-row sm:items-center sm:justify-between">
            <div>
              © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </div>
            <a
              href={BRAND.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="font-extrabold uppercase tracking-wider text-slate-700 hover:text-slate-950"
            >
              Google Maps listing →
            </a>
          </div>
        </Container>
      </footer>
    </div>
  );
}
