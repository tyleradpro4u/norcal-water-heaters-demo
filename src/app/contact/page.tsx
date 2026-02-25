export const metadata = {
  title: "NorCal Water Heaters | Contact",
  description: "Request water heater service for repair, replacement, or tankless installs.",
};

const CONTACT = {
  phoneDisplay: "(408) 613-8455",
  phoneE164: "+14086138455",
  smsE164: "+14086138455",
  // TODO: Confirm the best email for the business.
  email: "hello@norcalwaterheaters.com",
};

function Card({
  title,
  body,
  href,
  cta,
}: {
  title: string;
  body: string;
  href: string;
  cta: string;
}) {
  return (
    <a
      href={href}
      className="block rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="text-sm font-semibold text-slate-900">{title}</div>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
      <div className="mt-4 text-sm font-semibold text-slate-900">{cta} →</div>
    </a>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Contact NorCal Water Heaters
          </h1>
          <p className="mt-4 max-w-2xl text-slate-600">
            Fastest way to get help: call or text a quick description ("no hot water", "leaking
            tank", "tankless quote", etc.).
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Card
              title="Call"
              body={`Talk it through now: ${CONTACT.phoneDisplay}`}
              href={`tel:${CONTACT.phoneE164}`}
              cta="Call"
            />
            <Card
              title="Text"
              body="Send your address + what’s happening (and any photos)."
              href={`sms:${CONTACT.smsE164}`}
              cta="Text"
            />
            <Card
              title="Email"
              body={`Send details and files: ${CONTACT.email}`}
              href={`mailto:${CONTACT.email}`}
              cta="Email"
            />
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-sm font-semibold text-slate-900">What to include</div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
              <li>Address / city</li>
              <li>What you’re experiencing (no hot water, leak, error code, etc.)</li>
              <li>Tank or tankless (if you know)</li>
              <li>Any photos (optional)</li>
            </ul>
          </div>

          <div className="mt-8 text-sm text-slate-500">
            Note: contact info is placeholder until we confirm the real phone/email.
          </div>
        </div>
      </div>
    </div>
  );
}
