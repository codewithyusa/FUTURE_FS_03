import { useState } from 'react';
import { classes } from '../data/classes';
import type { ClassType } from '../types';

const filters: Array<'All' | ClassType> = ['All', 'Strength', 'HIIT', 'Cardio', 'Boxing', 'Yoga'];

export default function ClassesSection() {
  const [active, setActive] = useState<'All' | ClassType>('All');
  const visible = active === 'All' ? classes : classes.filter((c) => c.type === active);

  return (
    <section className="section" id="classes">
      <div className="container">
        <span className="eyebrow">Weekly schedule</span>
        <h2 className="section-title">
          Find your <span className="accent">class</span>
        </h2>
        <p className="section-sub">
          Strength, cardio, boxing and yoga for every level. Pick a type to filter.
        </p>
        <div className="filters">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn ${active === f ? 'active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="grid grid-3">
          {visible.map((c) => (
            <article key={c.id} className="card class-card">
              <span className="badge">{c.type}</span>
              <h3>{c.name}</h3>
              <div className="class-meta">
                <span>🕒 {c.time}</span>
                <span>📅 {c.days}</span>
                <span>⚡ {c.level}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}