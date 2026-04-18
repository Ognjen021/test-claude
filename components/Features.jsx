// Quill — Value props, Features
const values = [
  {
    icon: <Icon.mic />,
    title: "Record anywhere",
    desc: "Capture a thought on a walk, between meetings, or mid-shower. Quill transcribes and structures while you keep moving."
  },
  {
    icon: <Icon.wand />,
    title: "Your voice, kept",
    desc: "We learn your tics, phrasing, and taste from the first three posts. Drafts sound like you on a good day — not a content farm."
  },
  {
    icon: <Icon.layers />,
    title: "Ship, don't wrestle",
    desc: "Export to Ghost, Substack, WordPress, or Notion in one click. Images, headings, metadata — all formatted, ready to go."
  },
];

const Values = () => (
  <section className="q-values" id="features">
    <div className="q-container">
      <div className="q-values-head q-fade">
        <div>
          <span className="q-eyebrow">Built for the in-between moments</span>
          <h2 className="q-h2" style={{ marginTop: 20 }}>
            A writing tool for people who would rather <em>talk</em>.
          </h2>
        </div>
        <p className="q-lead" style={{ justifySelf: 'start' }}>
          Quill isn't a prompt box. It's a recorder, an editor, and a publisher — in
          the order a founder actually works.
        </p>
      </div>
      <div className="q-values-grid">
        {values.map((v, i) => (
          <div key={i} className="q-vp q-fade">
            <div className="ico">{v.icon}</div>
            <h3>{v.title}</h3>
            <p>{v.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ===== Features =====
const Feature1 = () => (
  <div className="q-feature">
    <div className="q-feat-copy q-fade">
      <span className="num">01 — Capture</span>
      <h2>From a rambling recording to a structured draft.</h2>
      <p>
        Quill listens for the arc inside your voice note — the claim, the evidence,
        the aside. It straightens the thread without flattening your voice.
      </p>
      <ul className="q-feat-bullets">
        <li>Timestamped transcripts, editable inline</li>
        <li>Auto-headings pulled from how you pause, not how you sound</li>
        <li>Works offline; syncs when you're back</li>
      </ul>
    </div>
    <div className="q-feat-visual q-fade">
      <div className="q-transcript">
        <div className="q-trans-row you">
          <span className="tm">0:08</span>
          <span className="tx">
            Okay so three demo calls in a row and users kept getting stuck on the same onboarding step —
          </span>
        </div>
        <div className="q-trans-row you">
          <span className="tm">0:41</span>
          <span className="tx">
            — and Friday night I basically threw out the whole flow and rebuilt it. Two days. Worth it.
          </span>
        </div>
        <div className="q-trans-row you">
          <span className="tm">1:23</span>
          <span className="tx">
            The lesson isn't "move fast" — it's "watch until you can't unsee the problem."
          </span>
        </div>
        <div className="q-trans-arrow"><Icon.arrowDown /></div>
        <div className="q-trans-out">
          <div className="ttl">Why we shipped onboarding in a weekend</div>
          <div><em>H2 —</em> The moment the pattern showed up</div>
          <div><em>H2 —</em> What we kept, what we threw out</div>
          <div><em>H2 —</em> The lesson: watch until you can't unsee it</div>
        </div>
      </div>
    </div>
  </div>
);

const Feature2 = () => {
  const tones = [
    { key: 'founder', label: 'Founder note', pct: 25,
      body: "We had three demo calls where users got stuck in the first ten minutes. I spent the weekend fixing it. Here's what we learned." },
    { key: 'essay', label: 'Essay', pct: 55,
      body: "There's a particular kind of silence that happens on a demo call when a user can't find the next step. You hear it twice, you have an opinion. You hear it three times, you have a weekend project." },
    { key: 'punchy', label: 'Punchy', pct: 88,
      body: "Three demos. Same dead-end. One weekend. New onboarding. Here's the tape." },
  ];
  const [active, setActive] = React.useState('essay');
  const tone = tones.find(t => t.key === active);
  return (
    <div className="q-feature flip">
      <div className="q-feat-copy q-fade">
        <span className="num">02 — Shape</span>
        <h2>One draft, three tones. <em>You</em> pick which one sounds like you.</h2>
        <p>
          Every draft comes in three cuts — a founder note, a long-form essay, and a
          punchy take. Slide between them, mix, or lock one as your default.
        </p>
        <ul className="q-feat-bullets">
          <li>Style-matched to your last ten posts, not the internet's average blog</li>
          <li>Hover any sentence to see why Quill wrote it that way</li>
          <li>Lock phrases you always want kept as-is</li>
        </ul>
      </div>
      <div className="q-feat-visual q-fade">
        <div className="q-tone-card">
          <div>
            <div className="lbl" style={{ marginBottom: 10 }}>Tone presets</div>
            <div className="q-tone-pills">
              {tones.map(t => (
                <button key={t.key}
                        className={"q-tone-pill" + (active === t.key ? " active" : "")}
                        onClick={() => setActive(t.key)}>{t.label}</button>
              ))}
            </div>
          </div>
          <div className="q-tone-slider">
            <div className="lbl">Directness</div>
            <div className="track">
              <div className="fill" style={{ width: tone.pct + '%' }} />
              <div className="knob" style={{ left: tone.pct + '%' }} />
            </div>
            <div className="labels">
              <span>Considered</span>
              <span>Direct</span>
            </div>
          </div>
          <div className="q-tone-preview" key={tone.key}>
            {tone.body}
          </div>
        </div>
      </div>
    </div>
  );
};

const Feature3 = () => (
  <div className="q-feature">
    <div className="q-feat-copy q-fade">
      <span className="num">03 — Ship</span>
      <h2>Publish where your readers already are.</h2>
      <p>
        One-click export to Ghost, Substack, WordPress, and Notion — with SEO metadata,
        featured image, and social snippets pre-filled. Your draft leaves Quill as a post,
        not a paste.
      </p>
      <ul className="q-feat-bullets">
        <li>Schedule, backdate, or publish now</li>
        <li>Auto-generates OG image, meta description, and handle-ready social copy</li>
        <li>Roundtrip edits — changes in Ghost sync back to Quill</li>
      </ul>
    </div>
    <div className="q-feat-visual q-fade">
      <div className="q-publish">
        <div className="q-publish-head">
          <span>Publish to</span>
          <span>Status</span>
        </div>
        <div className="q-publish-card">
          <div className="l">
            <span className="ico">G</span>
            <div>
              <div className="name">Ghost — founder.ghost.io</div>
              <div className="sub">Scheduled for Tuesday, 8:00 AM</div>
            </div>
          </div>
          <span className="stat">Connected</span>
        </div>
        <div className="q-publish-card">
          <div className="l">
            <span className="ico">S</span>
            <div>
              <div className="name">Substack — buildnotes.substack.com</div>
              <div className="sub">2,431 subscribers</div>
            </div>
          </div>
          <span className="stat">Connected</span>
        </div>
        <div className="q-publish-card">
          <div className="l">
            <span className="ico">W</span>
            <div>
              <div className="name">WordPress</div>
              <div className="sub">Not connected</div>
            </div>
          </div>
          <span className="stat gray">Connect</span>
        </div>
      </div>
    </div>
  </div>
);

const Features = () => (
  <section className="q-features">
    <div className="q-container">
      <Feature1 />
      <Feature2 />
      <Feature3 />
    </div>
  </section>
);

Object.assign(window, { Values, Features });
