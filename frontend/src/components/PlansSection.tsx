import { plans } from '../data/plans';
import type { PlanName } from '../types';

interface Props {
  onSelect: (plan: PlanName) => void;
}

export default function PlansSection({ onSelect }: Props) {
  return (
    <section className="section" id="plans">
      <div className="container">
        <span className="eyebrow">Membership</span>
        <h2 className="section-title">
          Choose your <span className="accent">plan</span>
        </h2>
        <p className="section-sub">Simple monthly pricing in Ethiopian Birr. No hidden fees.</p>
        <div className="grid grid-3">
          {plans.map((p) => (
            <article key={p.name} className={`card plan-card ${p.popular ? 'popular' : ''}`}>
              {p.popular && <span className="popular-tag">Most popular</span>}
              <h3>{p.name}</h3>
              <div className="plan-price">
                {p.price.toLocaleString()} <small>ETB / month</small>
              </div>
              <ul className="plan-features">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a
                href="#join"
                className={`btn ${p.popular ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => onSelect(p.name)}
              >
                Choose {p.name}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}