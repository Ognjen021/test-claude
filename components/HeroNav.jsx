// Quill — Nav
const Nav = () => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={"q-nav" + (scrolled ? " is-scrolled" : "")}>
      <div className="q-nav-inner">
        <QuillLogo />
        <div className="q-nav-links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <a href="#cta" className="q-btn-sm">
          Start writing
          <Icon.arrow />
        </a>
      </div>
    </nav>
  );
};

// Hero
const Hero = () => (
  <section className="q-hero" id="top">
    <div className="q-container">
      <div className="q-hero-grid">
        <div className="q-hero-copy q-fade">
          <span className="q-eyebrow">For founders who don't have time to write</span>
          <h1 className="q-h1">Rough voice notes, <em>publish-ready</em> posts.</h1>
          <p className="q-lead">
            Talk for five minutes. Quill turns the recording into a structured blog
            post in your voice — edited, formatted, and ready to ship.
          </p>
          <div className="q-hero-ctas">
            <a href="#cta" className="q-btn-sm" style={{padding: '14px 22px', fontSize: 14}}>
              Start writing free
              <Icon.arrow />
            </a>
            <a href="#how" className="q-btn-ghost">
              See how it works <span className="q-arrow"><Icon.arrow /></span>
            </a>
          </div>
          <div className="q-hero-meta">
            <span>Free plan, no card</span>
            <span className="dot" />
            <span>Ships posts to Ghost, Substack, WordPress</span>
          </div>
        </div>
        <div className="q-hero-visual q-fade">
          <HeroEditor />
        </div>
      </div>
    </div>
  </section>
);

const HeroEditor = () => (
  <div style={{ position: 'relative' }}>
    <div className="q-floatnote">
      <span className="mic">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
             strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
          <rect x="9" y="3" width="6" height="12" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0" />
          <path d="M12 18v3" />
        </svg>
      </span>
      <span className="lbl">
        <b>Tuesday's walk</b>
        4:32 · transcribed
      </span>
    </div>
    <div className="q-editor">
      <div className="q-editor-bar">
        <div className="q-editor-bar-left">
          <span className="q-dot" /><span className="q-dot" /><span className="q-dot" />
        </div>
        <span className="q-editor-title">tuesday-walk.md · draft</span>
        <span className="q-voice-chip">
          <span className="bars"><span /><span /><span /><span /><span /></span>
          Drafting
        </span>
      </div>
      <div className="q-editor-body">
        <h3 className="q-editor-title-h">Why we shipped onboarding in a weekend</h3>
        <p className="q-editor-p">
          Last week we had <span className="hl">three demo calls in a row</span> where the same
          thing happened — users loved the product but got lost in the first ten minutes.
        </p>
        <p className="q-editor-p">
          So Friday night I sat down with a timer and rebuilt the whole flow. By Sunday we had
          something worth shipping<span className="q-editor-cursor" />
        </p>
        <div className="q-editor-suggestion">
          <span className="tag">Suggestion</span>
          <span className="txt">
            Tighten the opening — you repeat "last week" in the first paragraph. Try
            starting with the demo-call moment instead.
          </span>
        </div>
      </div>
    </div>
  </div>
);

// Logo strip
const logos = ['TechCrunch', 'The Verge', 'Y Combinator', 'Product Hunt', 'Indie Hackers', 'Stripe Press'];
const Logos = () => (
  <section className="q-logos">
    <div className="q-container">
      <div className="q-logos-label">Trusted by 12,000+ founders & writing teams</div>
      <div className="q-logos-row">
        {logos.map(l => (
          <div key={l} className="l" style={{fontSize: 17}}>{l}</div>
        ))}
      </div>
    </div>
  </section>
);

Object.assign(window, { Nav, Hero, Logos });
