import CountUp from './CountUp';

const marquee = ['Strength', 'HIIT', 'Boxing', 'Yoga', 'Cardio', '5AM training', 'Personal coaching'];
const track = [...marquee, ...marquee, ...marquee, ...marquee];

export default function Hero() {
  return (
    <section
      className="hero"
      id="top"
      style={{
        backgroundImage:
          "linear-gradient(95deg, rgba(7,7,7,0.96) 28%, rgba(7,7,7,0.6) 70%, rgba(7,7,7,0.85)), url('/images/hero.jpg')",
      }}
    >
      <div className="hero-glow" />
      <div className="container hero-inner">
        <span className="eyebrow">Strength gym · Addis Ababa</span>
        <h1>
          Stronger
          <br />
          <span className="accent">every day</span>
        </h1>
        <p>
          Build strength. Push limits. Repeat. Expert coaches, real programs and a community that
          shows up.
        </p>
        <div className="hero-actions">
          <a href="#join" className="btn btn-primary">
            Start your journey
          </a>
          <a href="#classes" className="btn btn-outline">
            View classes
          </a>
        </div>
        <div className="hero-stats">
          <div>
            <strong>
              <CountUp end={500} suffix="+" />
            </strong>
            <span>Active members</span>
          </div>
          <div>
            <strong>
              <CountUp end={12} />
            </strong>
            <span>Expert coaches</span>
          </div>
          <div>
            <strong>
              <CountUp end={40} suffix="+" />
            </strong>
            <span>Weekly classes</span>
          </div>
        </div>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {track.map((item, i) => (
            <span key={i}>
              {item}
              <i>/</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}