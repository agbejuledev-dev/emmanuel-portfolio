import Image, { type StaticImageData } from "next/image";
import portrait from "@/public/img/portrait.jpg";
import studio from "@/public/img/studio.jpg";
import stage1 from "@/public/img/stage-1.jpg";
import stage2 from "@/public/img/stage-2.jpg";
import stage3 from "@/public/img/stage-3.jpg";
import stage4 from "@/public/img/stage-4.jpg";
import gcfLogo from "@/public/img/gcf-logo.png";
import Interactions from "@/components/Interactions";
import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";
import Nav from "@/components/Nav";
import CountUp from "@/components/CountUp";
import Parallax from "@/components/Parallax";
import ScrollProgress from "@/components/ScrollProgress";
import { EMAIL, PHONE, LINKEDIN_URL, FORBES_URL, mailto } from "./site";

function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="w"><span style={{ ["--i" as string]: i + start }}>{w}</span></span>{" "}
        </span>
      ))}
    </>
  );
}

type Story = {
  img: StaticImageData; alt: string; tag: string; title: string; body: string[];
  stats: [string, string][]; rev?: boolean; pos?: string; id?: string; extra?: ReactNode;
};

function GcfBadge() {
  return (
    <a className="gcf-badge" href="https://globalchallengesforum.org/" target="_blank" rel="noopener noreferrer">
      <span className="gcf-logo">
        <Image src={gcfLogo} alt="Global Challenges Forum logo" sizes="220px" />
      </span>
      <span className="gcf-info">
        <span className="gcf-name">Global Challenges Forum Foundation</span>
        <span className="gcf-meta">Geneva · Visit GCF ↗</span>
      </span>
    </a>
  );
}

const stories: Record<"venture" | "london" | "leadership", Story> = {
  venture: {
    img: studio, alt: "Emmanuel Fadeyi seated in a navy suit", pos: "50% 28%",
    tag: "Lagos · The first venture",
    title: "I built a restaurant brand before I even graduated.",
    body: ["I founded The Food King, ran the competitive analysis, led the team and executed the marketing campaigns behind our flagship product. It was small, but it was real, and it taught me that sales is where ideas meet people."],
    stats: [["300+", "customers won"], ["$400+", "monthly recurring revenue"]],
  },
  london: {
    img: stage1, alt: "Emmanuel presenting to a room", rev: true, id: "investors",
    tag: "London · Connecting investors across borders",
    title: "Then I learned to make new markets simple for investors.",
    body: [
      "In London, I walked European investors and high-net-worth clients through UK ownership rules, tax and returns, so nothing was left unclear, and opened UK opportunities to investors back home in Nigeria.",
      "It became a network that runs from Kigali to London to Dubai, with fundraising conversations across Europe, Asia and Africa.",
    ],
    stats: [["15%+", "rise in customer feedback"], ["15%+", "conversion from Nigeria"]],
  },
  leadership: {
    img: stage4, alt: "Emmanuel engaging an audience", id: "leadership",
    tag: "Geneva · Global leadership",
    title: "Now I help young leaders turn ideas into action.",
    body: [
      "I serve as a Youth Ambassador for Nigeria with the Global Challenges Forum Foundation in Geneva, a foundation with Special Consultative Status at the United Nations Economic and Social Council. With GCF Africa, I help young people choose the issues that matter, from climate resilience to inclusive AI governance, and turn them into proposals with an owner, a budget and a first step.",
      "It builds on convening work at home: I co-consulted on the North-West Climate Summit 2026, a presidential-level initiative at the Presidential Villa in Abuja.",
    ],
    stats: [],
    extra: <GcfBadge />,
  },
};

const consulting = [
  { n: "01", title: "Aviation", body: "Strategy consulting in aviation: forecasting, analysis and process development." },
  { n: "02", title: "Capital Markets", body: "Partnership consulting on a cross-border capital markets expansion between Africa and the UK." },
  { n: "03", title: "Institutional Market Entry", body: "Helping institutions shape the strategy and partnerships they need to enter a new market with confidence." },
];

const services = [
  { title: "Consulting", body: "Aviation, capital markets and institutional market entry, from first strategy to the partnerships that make it work.", cta: "Discuss a project", subject: "Consulting enquiry", primary: false },
  { title: "Investment & Financial Advisory", body: "Clear, cross-border guidance for investors weighing opportunities across Lagos, London and Dubai.", cta: "Get investment advice", subject: "Investment advisory enquiry", primary: true },
  { title: "Youth Leadership & Partnerships", body: "Working with the Global Challenges Forum on youth-led projects in climate resilience and inclusive AI governance.", cta: "Partner with GCF youth", subject: "GCF youth leadership partnership", primary: false },
];

function Split({ s }: { s: Story }) {
  return (
    <section className={`split ${s.rev ? "rev" : ""}`} id={s.id}>
      <Reveal className="media" variant={s.rev ? "mask-rev" : "mask"}>
        <Parallax>
          <Image src={s.img} alt={s.alt} fill placeholder="blur" sizes="(max-width: 820px) 100vw, 50vw" style={{ objectPosition: s.pos ?? "center" }} />
        </Parallax>
      </Reveal>
      <Reveal className="copy" variant={s.rev ? "left" : "right"} stagger>
        <div className="eyebrow">{s.tag}</div>
        <h2>{s.title}</h2>
        {s.body.map((b) => <p key={b}>{b}</p>)}
        {s.stats.length > 0 && (
          <div className="stats-row">
            {s.stats.map(([n, l]) => (
              <div className="stat" key={l}><CountUp value={n} /><span>{l}</span></div>
            ))}
          </div>
        )}
        {s.extra}
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Interactions />
      <Nav />
      <section className="hero" id="top">
        <div className="hero-text pad">
          <div className="eyebrow">Lagos · London · Dubai</div>
          <h1 aria-label="I started by designing buildings. Now I close deals across borders."><span aria-hidden="true"><Words text="I started by designing buildings. Now I close deals across borders." /></span></h1>
          <p>I'm Emmanuel Fadeyi: architecture graduate, MIT-trained in entrepreneurship, and now a consultant and investment advisor working across Lagos, London and Dubai.</p>
          <a className="btn" href="#story">Read my story</a>
        </div>
        <div className="hero-img"><Parallax><Image src={portrait} alt="Emmanuel Fadeyi" fill priority fetchPriority="high" placeholder="blur" sizes="(max-width: 820px) 100vw, 48vw" /></Parallax></div>
        <a className="scroll-cue" href="#story" aria-label="Scroll to story"><span /></a>
      </section>

      <Reveal className="stats-strip pad" stagger>
        <div className="stat"><CountUp value="30%+" /><span>conversion from international investors</span></div>
        <div className="stat"><CountUp value="20%" /><span>faster client decisions</span></div>
        <div className="stat"><CountUp value="15%+" /><span>boost in customer feedback</span></div>
        <div className="stat"><CountUp value="300+" /><span>customers in my first venture</span></div>
      </Reveal>

      <section className="intro pad" id="story">
        <Reveal stagger>
          <p>I trained as an architect at <em>LAUTECH</em>, studying sustainable design and smart building systems. It taught me to think in structures: how the pieces fit, and what holds weight.</p>
          <p>In 2024 I took that mindset to <em>MIT</em>, studying entrepreneurship and entrepreneurial finance. It gave me the push to start something of my own.</p>
        </Reveal>
      </section>

      <Split s={stories.venture} />

      <Split s={stories.london} />

      <section className="band">
        <Reveal className="media" variant="fade"><Parallax><Image src={stage3} alt="Emmanuel presenting beside a screen" fill placeholder="blur" sizes="100vw" /></Parallax></Reveal>
        <Reveal className="copy pad" stagger>
          <div className="eyebrow">Dubai · 2024 – 2026</div>
          <h2>Guiding investors across four markets into the Middle East.</h2>
          <p>I worked with investors from the UK, India, Canada and the UAE, providing investment guidance and advisory support across the Middle East: identifying opportunities, evaluating investment potential and navigating cross-border transactions, so international clients could make informed investment decisions.</p>
          <div className="stats-row">
            <div className="stat"><CountUp value="30%+" /><span>conversion rate</span></div>
            <div className="stat"><CountUp value="20%" /><span>reduction in decision time</span></div>
          </div>
        </Reveal>
      </section>

      <section className="consult" id="consulting">
        <Reveal className="media" variant="fade"><Parallax><Image src={stage2} alt="Emmanuel presenting to a room of professionals" fill placeholder="blur" sizes="100vw" /></Parallax></Reveal>
        <div className="consult-inner pad">
          <Reveal stagger>
            <div className="eyebrow">Lagos · London · Dubai</div>
            <h2>Now I help institutions cross borders.</h2>
            <p className="lede">The same instinct that connects investors now shapes how organisations move into new markets.</p>
          </Reveal>
          <Reveal className="cards" stagger>
            {consulting.map((c) => (
              <article className="card" key={c.title}>
                <span className="card-n">{c.n}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <Split s={stories.leadership} />

      <section className="services pad" id="services">
        <Reveal stagger>
          <div className="eyebrow">What I offer</div>
          <h2>How I can help you</h2>
        </Reveal>
        <Reveal className="cards" stagger>
          {services.map((s) => (
            <article className={`card service ${s.primary ? "featured" : ""}`} key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <a className={`btn ${s.primary ? "" : "ghost"}`} href={mailto(s.subject)}>{s.cta}</a>
            </article>
          ))}
        </Reveal>
      </section>

      {FORBES_URL && (
        <section className="quote pad" id="press">
          <Reveal stagger>
            <span className="quote-mark" aria-hidden="true">&ldquo;</span>
            <blockquote>Talent, not natural resources, is becoming the world&apos;s scarcest strategic asset.</blockquote>
            <p>Fadeyi tells Forbes Africa that governments and businesses must invest in education, skills development and technology adoption to turn demographic growth into sustained economic expansion.</p>
            <cite>— Forbes Africa</cite>
            <a className="btn ghost" href={FORBES_URL} target="_blank" rel="noopener noreferrer">Read more ↗</a>
          </Reveal>
        </section>
      )}

      <section className="creds pad" id="credentials">
        <Reveal stagger>
          <div className="eyebrow">Backed by</div>
          <h2>Credentials and skills</h2>
          <div className="tags">
            {["Forbes Africa feature", "GCF Youth Ambassador", "Global Leadership Certification", "Six Sigma White Belt", "Harvard X Public Value Leadership", "BCG Business Consulting", "PwC Strategy Consulting", "UN Nature-Based Solutions"].map((t) =>
              t === "Forbes Africa feature" && FORBES_URL
                ? <a key={t} href={FORBES_URL} target="_blank" rel="noopener noreferrer">{t} ↗</a>
                : <span key={t}>{t}</span>
            )}
          </div>
          <p><strong>Skills:</strong> strategy, business development, sales and negotiation, investment advisory, partnerships, market research, event management.</p>
          <p><strong>Languages:</strong> English (fluent), Yoruba (native), Japanese (basic).</p>
        </Reveal>
      </section>

      <section className="cta pad" id="contact">
        <Reveal stagger>
          <h2>Let&apos;s build something together.</h2>
          <p>Open to consulting, investment advisory and partnership conversations.</p>
          <div className="cta-row">
            <a className="btn" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            {LINKEDIN_URL && <a className="btn ghost" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>}
            {FORBES_URL && <a className="btn ghost" href={FORBES_URL} target="_blank" rel="noopener noreferrer">Forbes Africa feature ↗</a>}
          </div>
          <p className="phone"><a href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a></p>
        </Reveal>
      </section>
      <footer>© 2026 Emmanuel Fadeyi</footer>
    </main>
  );
}