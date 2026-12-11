import Image from "next/image";
import Reveal from "@/components/Reveal";
import Nav from "@/components/Nav";
import CountUp from "@/components/CountUp";
import Parallax from "@/components/Parallax";
import ScrollProgress from "@/components/ScrollProgress";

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
  img: string; alt: string; tag: string; title: string; body: string;
  stats: [string, string][]; rev?: boolean; pos?: string; id?: string;
};

const stories: Story[] = [
  {
    img: "studio", alt: "Emmanuel Fadeyi seated in a navy suit", pos: "50% 28%", id: "experience",
    tag: "Lagos · The first venture",
    title: "I built a restaurant brand before I even graduated.",
    body: "I founded The Food King, ran the competitive analysis, led the team and executed the marketing campaigns behind our flagship product. It was small, but it was real, and it taught me that sales is where ideas meet people.",
    stats: [["300+", "customers won"], ["$400+", "monthly recurring revenue"]],
  },
  {
    img: "stage-1", alt: "Emmanuel presenting to a room", rev: true,
    tag: "London · Oct – Dec 2024",
    title: "In London, I made the UK market simple for investors.",
    body: "At Baron & Carbot, I walked European investors and high-net-worth clients through UK ownership rules, tax and returns, so nothing was left unclear. I also spread awareness of UK opportunities among Nigerian investors.",
    stats: [["15%+", "rise in customer feedback"], ["15%+", "conversion from Nigeria"]],
  },
  {
    img: "stage-4", alt: "Emmanuel engaging an audience",
    tag: "Kigali · Jun – Sep 2024",
    title: "In Kigali, I connected investors across three continents.",
    body: "At SPC Universe Venture Studio, I led fundraising conversations with angel investors across Europe, Asia and Africa, and helped strengthen the business development pipeline.",
    stats: [["15%", "stronger BD pipeline"], ["3", "continents of investors"]],
  },
  {
    img: "stage-2", alt: "Emmanuel presenting at the Carina Sales Bootcamp", rev: true,
    tag: "London & Abuja · 2026 – Now",
    title: "Now I'm working where capital and policy meet.",
    body: "I'm a Partnership Consultant on the NGX–London Stock Exchange / King's College London expansion strategy, and I co-consulted on the North-West Climate Summit 2026, a presidential-level initiative at the Presidential Villa in Abuja.",
    stats: [],
  },
];

function Split({ s }: { s: Story }) {
  return (
    <section className={`split ${s.rev ? "rev" : ""}`} id={s.id}>
      <Reveal className="media" variant={s.rev ? "mask-rev" : "mask"}>
        <Parallax>
          <Image src={`/img/${s.img}.jpg`} alt={s.alt} fill sizes="(max-width: 820px) 100vw, 50vw" style={{ objectPosition: s.pos ?? "center" }} />
        </Parallax>
      </Reveal>
      <Reveal className="copy" variant={s.rev ? "left" : "right"} stagger>
        <div className="eyebrow">{s.tag}</div>
        <h2>{s.title}</h2>
        <p>{s.body}</p>
        {s.stats.length > 0 && (
          <div className="stats-row">
            {s.stats.map(([n, l]) => (
              <div className="stat" key={l}><CountUp value={n} /><span>{l}</span></div>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Nav />
      <section className="hero" id="top">
        <div className="hero-text pad">
          <div className="eyebrow">Lagos · Dubai · London</div>
          <h1 aria-label="I started by designing buildings. Now I close deals across borders."><span aria-hidden="true"><Words text="I started by designing buildings. Now I close deals across borders." /></span></h1>
          <p>I'm Emmanuel Fadeyi: architecture graduate, MIT-trained in entrepreneurship, and a real estate specialist helping investors across four countries say yes with confidence.</p>
          <a className="btn" href="#story">Read my story</a>
        </div>
        <div className="hero-img"><Parallax><Image src="/img/portrait.jpg" alt="Emmanuel Fadeyi" fill priority sizes="(max-width: 820px) 100vw, 48vw" /></Parallax></div>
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
          <p>In 2024 I took that mindset to <em>MIT</em>, studying entrepreneurship and entrepreneurial finance, and then into sales, where ideas turn into deals.</p>
        </Reveal>
      </section>

      <Split s={stories[0]} />

      <section className="band">
        <Reveal className="media" variant="fade"><Parallax><Image src="/img/stage-3.jpg" alt="Emmanuel presenting beside a screen" fill sizes="100vw" /></Parallax></Reveal>
        <Reveal className="copy pad" stagger>
          <div className="eyebrow">Dubai · Aug 2024 – Now</div>
          <h2>Today I help investors from four countries say yes.</h2>
          <p>At Binghatti Developers, I handle cross-border conversations with investors and expats from the UK, India, Canada and the UAE. A partnership with Velari Jets, a private aviation company, helped high-net-worth clients decide faster.</p>
          <div className="stats-row">
            <div className="stat"><CountUp value="30%+" /><span>conversion rate</span></div>
            <div className="stat"><CountUp value="20%" /><span>reduction in decision time</span></div>
          </div>
        </Reveal>
      </section>

      <Split s={stories[1]} />
      <Split s={stories[2]} />
      <Split s={stories[3]} />

      <section className="creds pad" id="credentials">
        <Reveal stagger>
          <div className="eyebrow">Backed by</div>
          <h2>Credentials and skills</h2>
          <div className="tags">
            {["Forbes Africa feature", "Global Leadership Certification", "Six Sigma White Belt", "Harvard X Public Value Leadership", "BCG Business Consulting", "PwC Strategy Consulting", "UN Nature-Based Solutions"].map((t) => <span key={t}>{t}</span>)}
          </div>
          <p><strong>Skills:</strong> strategy, business development, sales and negotiation, investment advisory, partnerships, market research, event management.</p>
          <p><strong>Languages:</strong> English (fluent), Yoruba (native), Japanese (basic).</p>
        </Reveal>
      </section>

      <section className="cta pad" id="contact">
        <Reveal stagger>
          <h2>Let&apos;s build something together.</h2>
          <p>Open to partnerships, consulting and real estate investment conversations.</p>
          <a className="btn" href="mailto:fadeyiemmanuel962@gmail.com">fadeyiemmanuel962@gmail.com</a>
          <p style={{ marginTop: 22 }}>+234 816 729 1076</p>
        </Reveal>
      </section>
      <footer>© 2026 Emmanuel Fadeyi</footer>
    </main>
  );
}