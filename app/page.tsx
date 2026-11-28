import { neon } from "@neondatabase/serverless";
import Image from "next/image";
import { WaitlistForm } from "./WaitlistForm";
import {MapPin, ScanLine, ShieldCheck} from 'lucide-react'

const TRANSACTIONS = [
  { name: "MoMo Withdraw", time: "Today, 08:12", tag: "Cash", amount: "-10,000", dir: "neg" },
  { name: "Airtime", time: "Yesterday", tag: "Utilities", amount: "-2,000", dir: "neg" },
  { name: "Payment to Shop", time: "Yesterday", tag: "Food", amount: "-8,500", dir: "neg" },
  { name: "Received from Jean", time: "Mon", tag: "Income", amount: "+25,000", dir: "pos" },
];

const FAQS = [
  {
    q: "What is MoMo Tracker?",
    a: "MoMo Tracker is an Android app that automatically turns your MTN Mobile Money SMS into a clear, categorized record of your spending, so you always know where your money goes.",
  },
  {
    q: "How does MoMo Tracker capture my transactions?",
    a: "The app reads the transaction SMS that MTN already sends you after every payment, withdrawal or deposit, and converts each one into a structured transaction instantly. No manual entry.",
  },
  {
    q: "Is my SMS data safe?",
    a: "Yes. SMS messages are parsed on your device. Only clean transaction records sync to your account; the raw SMS content never leaves your phone.",
  },
  {
    q: "Which countries and networks does it support?",
    a: "MoMo Tracker is built for MTN Mobile Money users in Rwanda. Airtel Money and other countries are on the roadmap.",
  },
  {
    q: "Does it work on iPhone?",
    a: "Not yet. iPhones do not let apps read SMS, so MoMo Tracker is Android only. An iOS version using alternative data sources is being explored.",
  },
  {
    q: "When does MoMo Tracker launch and how much will it cost?",
    a: "We are onboarding a first group of waitlist users soon. Join the waitlist below to get early access and launch pricing first.",
  },
];

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const STEPS = [
  {
    title: "Automatic capture",
    body: "The app reads incoming MTN MoMo SMS on your Android phone and turns each one into a structured transaction instantly.",
  },
  {
    title: "You tag it",
    body: "Assign each transaction a category in one tap: food, transport, rent, business. Your tags, your rules.",
  },
  {
    title: "See the full picture",
    body: "Clean summaries of where your money actually goes, week by week, backed up securely to the cloud.",
  },
];

const FEATURES = [
  {
    icon: (<ScanLine />),
    title: "Zero manual entry",
    body: "Every payment, withdrawal and deposit captured automatically the moment MTN sends the SMS. No receipts, no typing.",
  },
  {
    icon: (<ShieldCheck />),
    title: "Privacy by design",
    body: "Messages are parsed on your device. Only clean transaction records sync, never the raw SMS content.",
  },
  {
    icon: (<MapPin />),
    title: "Built in Rwanda",
    body: "Designed around MTN MoMo in Rwandan francs, by people who live and pay here every day.",
  },
];

function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: "MoMo Tracker",
        url: SITE_URL,
        description:
          "Maker of MoMo Tracker, automatic expense tracking for MTN Mobile Money users in Rwanda.",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: "MoMo Tracker",
        applicationCategory: "FinanceApplication",
        operatingSystem: "Android",
        description:
          "Android app that reads MTN Mobile Money SMS in Rwanda and turns every transaction into a categorized expense record automatically.",
        url: SITE_URL,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "RWF",
          description:
            "Free early access for waitlist members. Launch pricing announced later.",
        },
        featureList: [
          "Automatic capture of MTN MoMo SMS transactions",
          "One-tap manual category tagging",
          "Weekly and monthly spending summaries",
          "Secure cloud sync and backup",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

async function getSignupCount(): Promise<number> {
  const url = process.env.DATABASE_URL;
  if (!url) return 0;
  try {
    const sql = neon(url);
    await sql`CREATE TABLE IF NOT EXISTS waitlist (
      id serial PRIMARY KEY,
      email text UNIQUE NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    )`;
    const rows = await sql`SELECT count(*)::int AS n FROM waitlist`;
    return rows[0]?.n ?? 0;
  } catch {
    return 0;
  }
}

export default async function Home() {
  const count = await getSignupCount();
  const countLine =
    count > 0
      ? `${count} ${count === 1 ? "person" : "people"} already on the list`
      : "Be among the very first to get access";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }}
      />

      <nav className="sticky top-0 z-10 border-b border-momo-line bg-momo-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1060px] items-center justify-between px-6">
          <div className="flex items-center gap-2.5 text-lg font-extrabold">
            <Image
              src="/logo.png"
              alt="MoMo Tracker logo"
              width={200}
              height={100}
              priority
            />

          </div>
          <a
            href="#waitlist"
            className="rounded-full bg-momo-yellow px-[18px] py-2 text-sm font-bold text-momo-deep transition-transform hover:-translate-y-px"
          >
            Join waitlist
          </a>
        </div>
      </nav>
      
      <header
        className="pt-21 pb-16 max-md:pt-14 max-md:pb-11"
        style={{
          background:
            "radial-gradient(1000px 420px at 85% -10%, rgba(255,204,0,.28), transparent 60%), radial-gradient(700px 380px at 0% 110%, rgba(29,185,84,.14), transparent 60%)",
        }}
      >
        <div className="mx-auto grid max-w-[1060px] grid-cols-[1.15fr_.85fr] items-center gap-12 px-6 max-md:grid-cols-1">
          <div>
            <span className="mb-4 inline-block rounded-full border border-[#f2e39a] bg-[#fff7d6] px-3.5 py-1.5 text-[13px] font-semibold text-[#7a6410]">
              🇷🇼 Built for MTN Mobile Money users
            </span>
            <h1 className="text-[clamp(34px,5vw,54px)] leading-[1.12] font-extrabold tracking-tight">
              Know where every franc of your{" "}
              <span className="bg-gradient-to-b from-transparent from-62% to-momo-yellow to-62%">
                Mobile Money
              </span>{" "}
              goes
            </h1>
            <p className="mt-4 max-w-[480px] text-lg text-momo-muted">
              MoMo Tracker quietly reads your MTN MoMo SMS, turns each transaction
              into a clean, categorized record, and shows you exactly where your
              money goes. No more guessing at the end of the month.
            </p>
            <WaitlistForm />
            <div className="mt-2 text-[13px] text-momo-muted">{countLine}</div>
          </div>

          <div
            aria-hidden="true"
            className="mx-auto w-[270px] rounded-[36px] bg-momo-deep p-3.5 shadow-[0_30px_60px_-20px_rgba(11,31,22,.45)] max-md:mt-3"
          >
            <div className="rounded-[26px] bg-momo-screen px-4 py-[18px] text-[13px] text-[#e8efe9]">
              <div className="mx-auto mb-4 h-[5px] w-[90px] rounded-sm bg-[#2a4436]" />
              <h4 className="mb-2.5 text-xs tracking-[0.08em] text-[#8fa698] uppercase">
                This month
              </h4>
              <div className="mb-1 text-[26px] font-extrabold text-white">
                FRW 184,300
              </div>
              <div className="mb-4 text-xs text-[#ff8a73]">
                Spent across 47 transactions
              </div>
              {TRANSACTIONS.map((t) => (
                <div
                  key={t.name}
                  className="flex items-center justify-between border-t border-[#1e3a2c] py-2.5"
                >
                  <div className="flex flex-col">
                    <b className="text-[13px]">{t.name}</b>
                    <span className="text-[11px] text-[#8fa698]">{t.time}</span>
                    <span className="mt-0.5 inline-block w-fit rounded-full bg-[#1e3a2c] px-2 py-0.5 text-[10px] text-[#b9cdbf]">
                      {t.tag}
                    </span>
                  </div>
                  <div
                    className={`font-bold ${t.dir === "neg" ? "text-[#ff8a73]" : "text-[#6fe39a]"
                      }`}
                  >
                    {t.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section id="how" className="py-18">
        <div className="mx-auto max-w-[1060px] px-6">
          <div className="mb-2.5 text-[13px] font-bold tracking-[0.1em] text-[#a08a00] uppercase">
            How it works
          </div>
          <h2 className="mb-3.5 text-[clamp(26px,3.4vw,36px)] font-extrabold tracking-tight">
            Set it up once. It just works.
          </h2>
          <p className="max-w-[620px] text-[17px] text-momo-muted">
            MoMo Tracker runs on your phone. Your SMS never leaves your device
            unprocessed, and you stay in control of every category.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-5 max-md:grid-cols-1">
            {STEPS.map((s, i) => (
              <div
                key={s.title}
                className="relative rounded-2xl border border-momo-line bg-white p-6.5"
              >
                <span className="absolute -top-3.5 left-6 grid h-[30px] w-[30px] place-items-center rounded-full bg-momo-yellow text-sm font-extrabold text-momo-deep">
                  {i + 1}
                </span>
                <h3 className="mt-2 mb-1.5 text-base font-bold">{s.title}</h3>
                <p className="text-[14.5px] text-momo-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="bg-[#f3f1e7] py-18">
        <div className="mx-auto max-w-[1060px] px-6">
          <div className="mb-2.5 text-[13px] font-bold tracking-[0.1em] text-[#a08a00] uppercase">
            Why MoMo Tracker
          </div>
          <h2 className="mb-3.5 text-[clamp(26px,3.4vw,36px)] font-extrabold tracking-tight">
            Made for how Rwanda actually pays
          </h2>
          <div className="mt-10 grid grid-cols-3 gap-5 max-md:grid-cols-1">
            {FEATURES.map((f) => (
              <article
                key={f.title}
                className="rounded-2xl border border-momo-line bg-momo-card p-6.5 transition-transform hover:-translate-y-[3px]"
              >
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-[#fff7d6] text-[21px]">
                  {f.icon}
                </div>
                <h3 className="mb-2 text-[17px] font-bold">{f.title}</h3>
                <p className="text-[14.5px] text-momo-muted">{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-18">
        <div className="mx-auto max-w-[1060px] px-6">
          <div className="mb-2.5 text-[13px] font-bold tracking-[0.1em] text-[#a08a00] uppercase">
            Questions, answered
          </div>
          <h2 className="mb-3.5 text-[clamp(26px,3.4vw,36px)] font-extrabold tracking-tight">
            Frequently asked questions
          </h2>
          <div className="mt-8 max-w-[760px]">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group mb-3 rounded-2xl border border-momo-line bg-white px-6"
              >
                <summary className="relative cursor-pointer py-4 pr-6 list-none font-bold marker:hidden after:absolute after:top-1/2 after:right-1 after:-translate-y-1/2 after:text-xl after:text-momo-muted after:content-['+'] group-open:after:content-['−']">
                  {f.q}
                </summary>
                <p className="pb-4.5 text-[15px] text-momo-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="waitlist" className="py-18">
        <div className="mx-auto max-w-[1060px] px-6">
          <div className="rounded-[26px] bg-momo-deep px-10 py-14 text-center text-white max-md:px-6 max-md:py-11">
            <h2 className="text-[clamp(26px,3.4vw,36px)] font-extrabold tracking-tight">
              Be first in line
            </h2>
            <p className="mx-auto max-w-[520px] text-[#b9cdbf]">
              We&apos;re rolling out to a first group of users soon. Drop your
              email and we&apos;ll save you a spot.
            </p>
            <div className="w-fit mx-auto ">

              <WaitlistForm band />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-momo-line pt-7 pb-10 text-[13.5px] text-momo-muted">
        <div className="mx-auto flex max-w-[1060px] flex-wrap justify-between gap-2 px-6">
          <span>
            © {new Date().getFullYear()} MoMo Tracker. A product by NTWARI&apos;s
            team.
          </span>
          <span>
            <a href="/sitemap.xml" className="text-momo-muted">
              Sitemap
            </a>{" "}
            · Android · MTN MoMo · Rwanda
          </span>
        </div>
      </footer>
    </>
  );
}