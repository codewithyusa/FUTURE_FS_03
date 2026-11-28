import { testimonials } from '../data/testimonials';

export default function TransformationSection() {
  return (
    <section className="section section-alt">
      <div className="container">
        <span className="eyebrow">Real results</span>
        <h2 className="section-title">
          Member <span className="accent">transformations</span>
        </h2>
        <p className="section-sub">Stories from members who showed up and put in the work.</p>
        <div className="grid grid-3">
          {testimonials.map((t) => (
            <article key={t.id} className="card">
              <div className="result">{t.result}</div>
              <p className="quote">“{t.quote}”</p>
              <p className="person">{t.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}