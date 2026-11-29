import { trainers } from '../data/trainers';

const initials = (name: string) => name.split(' ').map((w) => w[0]).join('');

export default function TrainersSection() {
  return (
    <section className="section section-alt" id="trainers">
      <div className="container">
        <span className="eyebrow">Our team</span>
        <h2 className="section-title">
          Meet your <span className="accent">coaches</span>
        </h2>
        <p className="section-sub">Experienced, certified and focused on your results.</p>
        <div className="grid grid-4">
          {trainers.map((t) => (
            <article key={t.id} className="trainer-card">
              <div className="trainer-photo">
                <span>{initials(t.name)}</span>
                <i style={{ backgroundImage: `url(/images/trainer-${t.id}.jpg)` }} />
              </div>
              <div className="trainer-info">
                <h3>{t.name}</h3>
                <p className="trainer-role">{t.role}</p>
                <p>{t.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}