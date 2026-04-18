// Quill — How, Testimonial, Pricing, FAQ, Final CTA, Footer

const How = () => (
  <section className="q-how" id="how">
    <div className="q-container">
      <div className="q-how-head q-fade">
        <span className="q-eyebrow">How it works</span>
        <h2 className="q-h2" style={{ maxWidth: 680 }}>
          Three steps between a thought and <em>a published post</em>.
        </h2>
        <p className="q-lead">
          Most posts take five minutes of talking and ten minutes of editing. No blank
          page, no prompt engineering.
        </p>
      </div>
      <div className="q-steps">
        <div className="q-step q-fade">
          <span className="num">01</span>
          <h3>Talk it out</h3>
          <p>
            Open Quill, hit record, ramble. Two minutes or twenty — it doesn't matter.
            Pauses, tangents, and "actually, scratch that" all get handled.
          </p>
          <div className="pic">
            <div className="q-voice-chip" style={{ background: 'var(--cream)' }}>
              <span className="bars"><span /><span /><span /><span /><span /></span>
              Recording · 4:32
            </div>
          </div>
        </div>
        <div className="q-step q-fade">
          <span className="num">02</span>
          <h3>Review the draft</h3>
          <p>
            Quill hands back a structured post in your voice. Tap a sentence to swap
            tone, tighten, or rewrite. Or accept the whole thing — most founders do.
          </p>
          <div className="pic" style={{ padding: 16, alignItems: 'stretch', justifyContent: 'flex-start', flexDirection: 'column', gap: 6 }}>
            <div style={{ height: 6, width: '70%', background: 'var(--ink)', borderRadius: 3 }} />
            <div style={{ height: 4, width: '92%', background: 'var(--border)', borderRadius: 2, marginTop: 6 }} />
            <div style={{ height: 4, width: '86%', background: 'var(--border)', borderRadius: 2 }} />
            <div style={{ height: 4, width: '78%', background: 'var(--blue-pale)', borderRadius: 2 }} />
            <div style={{ height: 4, width: '90%', background: 'var(--border)', borderRadius: 2 }} />
          </div>
        </div>
        <div className="q-step q-fade">
          <span className="num">03</span>
          <h3>Ship it</h3>
          <p>
            Push to Ghost, Substack, WordPress, or Notion. Metadata, featured image,
            and social copy come with it. Schedule now, ship Tuesday.
          </p>
          <div className="pic">
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '10px 16px', borderRadius: 100,
              background: 'var(--ink)', color: 'var(--cream)',
              fontSize: 13, fontWeight: 600,
            }}>
              Publish <Icon.arrow />
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Testimonial = () => (
  <section className="q-quote-section">
    <div className="q-container">
      <div className="q-quote-wrap q-fade">
        <span className="q-eyebrow">What founders say</span>
        <p className="q-quote">
          I went from <em>two posts a quarter</em> to one a week. The voice is still
          mine — just without the Saturday I used to spend wrestling Google Docs.
        </p>
        <div className="q-quote-attr">
          <span className="photo">MC</span>
          <div className="meta">
            <div className="name">Maya Chen</div>
            <div className="role">Founder, Relay — writes at relay.dev/notes</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const tiers = [
  { name: 'Starter', desc: 'For the occasional post', price: '0',
    unit: 'forever',
    features: ['3 posts per month', 'Up to 10 min per recording', 'Ghost & Notion export', 'Watermark on published posts'],
    cta: 'Start free', featured: false },
  { name: 'Founder', desc: 'For founders who post weekly', price: '24',
    unit: 'per month',
    features: ['Unlimited posts & recordings', 'All export destinations', 'Voice training on your last 20 posts', 'Scheduled publishing', 'Priority support'],
    cta: 'Start 14-day trial', featured: true, badge: 'Most picked' },
  { name: 'Team', desc: 'For small content teams', price: '64',
    unit: 'per month',
    features: ['Everything in Founder', 'Up to 5 writers', 'Shared voice library', 'Editorial workflow & approvals', 'SSO & audit log'],
    cta: 'Start 14-day trial', featured: false },
];

const Pricing = () => (
  <section className="q-pricing" id="pricing">
    <div className="q-container">
      <div className="q-pricing-head q-fade">
        <span className="q-eyebrow">Pricing</span>
        <h2 className="q-h2" style={{ maxWidth: 680, textAlign: 'center' }}>
          Transparent. No <em>"contact sales"</em> unless you want it.
        </h2>
        <p className="q-lead" style={{ textAlign: 'center' }}>
          Monthly or annual. Cancel any time. Annual saves two months.
        </p>
      </div>
      <div className="q-tiers">
        {tiers.map(t => (
          <div key={t.name} className={"q-tier q-fade" + (t.featured ? " featured" : "")}>
            {t.badge && <span className="badge">{t.badge}</span>}
            <div className="q-tier-head">
              <div className="name">{t.name}</div>
              <div className="desc">{t.desc}</div>
            </div>
            <div className="price">
              <span className="n">${t.price}</span>
              <span className="u">{t.unit}</span>
            </div>
            <ul>
              {t.features.map((f, i) => (
                <li key={i}><Icon.check /><span>{f}</span></li>
              ))}
            </ul>
            <a href="#cta" className="q-tier-cta">{t.cta}</a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const faqs = [
  { q: "Does Quill sound like me — or like ChatGPT wearing my name?",
    a: "Quill trains on your last 10–20 posts (or social writing, if you haven't blogged before) to match your phrasing, sentence length, and the things you tend to repeat. You read the first three drafts side-by-side with the transcript, mark what sounds off, and the voice tightens from there." },
  { q: "How long can my recordings be?",
    a: "Up to 20 minutes on Starter, unlimited on Founder and Team. Most of our users record between 4 and 8 minutes per post. Longer recordings get split into multiple draft sections automatically." },
  { q: "Which platforms can I publish to?",
    a: "Ghost, Substack, WordPress (self-hosted and .com), and Notion with native integrations. Medium and Beehiiv are supported via export. Anything else, you can copy as Markdown or HTML." },
  { q: "What about SEO and metadata?",
    a: "Every draft gets a suggested title, meta description, OG image, and a slug. You can edit any of them before publishing. Quill doesn't keyword-stuff — it writes for readers first, and only flags SEO issues when they're real." },
  { q: "Is my data used to train your models?",
    a: "No. Your recordings, transcripts, and drafts are never used to train shared models. Voice style is learned per-account and stays per-account. Delete your workspace and it's gone within 30 days." },
  { q: "Can I use Quill for things that aren't blog posts?",
    a: "Founders use Quill for LinkedIn posts, investor updates, internal memos, and changelog entries. It's tuned for long-form prose, but the same workflow — record, shape, ship — works for shorter formats." },
  { q: "What if I cancel?",
    a: "You keep access until the end of your billing period. All your drafts and recordings export as Markdown + MP3. No dark patterns, no retention emails with a 10% off coupon." },
];

const Faq = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="q-faq" id="faq">
      <div className="q-container">
        <div className="q-faq-inner">
          <div className="q-fade">
            <span className="q-eyebrow">Questions</span>
            <h2 className="q-h2" style={{ marginTop: 20, maxWidth: 360 }}>
              The things founders actually ask.
            </h2>
            <p className="q-lead" style={{ marginTop: 20 }}>
              Not here? <a href="#cta" className="ea-link">Email us</a> — we read everything.
            </p>
          </div>
          <div className="q-faq-list q-fade">
            {faqs.map((f, i) => (
              <div key={i}
                   className={"q-faq-item" + (open === i ? " open" : "")}
                   onClick={() => setOpen(open === i ? -1 : i)}>
                <div className="q-faq-q">
                  <span>{f.q}</span>
                  <span className="plus" />
                </div>
                <div className="q-faq-a">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCta = () => (
  <section className="q-final" id="cta">
    <div className="q-container q-fade">
      <span className="q-eyebrow" style={{ color: 'rgb(240, 110, 40)' }}>Start writing</span>
      <h2>
        Your next post is a <em style={{ color: 'rgb(240, 110, 40)' }}>five-minute</em> walk away.
      </h2>
      <a href="#cta" className="q-btn-white-pill">
        Start free — no card required
        <Icon.arrow />
      </a>
      <div className="sub">Free plan, 3 posts/month · Upgrade any time</div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="q-foot">
    <div className="q-foot-top">
      <div className="q-foot-brand">
        <span className="q-logo" style={{ color: 'var(--cream)' }}>
          <span className="q-logo-mark" style={{ background: 'var(--blue)', color: 'var(--cream)' }}>Q</span>
          <span>Quill</span>
        </span>
        <p>A writing tool for people who'd rather talk. Made in Brooklyn & Lisbon.</p>
      </div>
      <div className="q-foot-cols">
        <div className="q-foot-col">
          <h4>Product</h4>
          <a>Features</a><a>Integrations</a><a>Changelog</a><a>Roadmap</a>
        </div>
        <div className="q-foot-col">
          <h4>Company</h4>
          <a>About</a><a>Blog</a><a>Careers</a><a>Contact</a>
        </div>
        <div className="q-foot-col">
          <h4>Resources</h4>
          <a>Docs</a><a>Founder guide</a><a>Voice examples</a><a>API</a>
        </div>
        <div className="q-foot-col">
          <h4>Legal</h4>
          <a>Terms</a><a>Privacy</a><a>Security</a><a>DPA</a>
        </div>
      </div>
    </div>
    <div className="q-foot-bot">
      <span>© 2026 Quill Labs, Inc.</span>
      <span>All systems normal</span>
    </div>
  </footer>
);

Object.assign(window, { How, Testimonial, Pricing, Faq, FinalCta, Footer });
