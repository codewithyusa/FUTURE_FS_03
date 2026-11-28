export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div>
          <span className="eyebrow">Strength gym · Addis Ababa</span>
          <h1>
            Stronger <span className="accent">every day</span>
          </h1>
          <p>Build strength. Push limits. Repeat. Expert coaches, real programs and a community that shows up.</p>
          <div className="hero-actions">
            <a href="#join" className="btn btn-primary">Start your journey</a>
            <a href="#classes" className="btn btn-outline">View classes</a>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat-box"><strong>500+</strong><span>Active members</span></div>
          <div className="stat-box"><strong>12</strong><span>Expert coaches</span></div>
          <div className="stat-box"><strong>5AM–10PM</strong><span>Open every day</span></div>
        </div>
      </div>
      <div className="hero-strip">
        Join the movement · 5AM training · Strength programs · Built for results
      </div>
    </section>
  );
}