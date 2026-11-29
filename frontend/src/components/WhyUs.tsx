import type { ReactNode } from 'react';

interface Feature {
  title: string;
  text: string;
  icon: ReactNode;
}

const features: Feature[] = [
  {
    title: 'Certified coaches',
    text: 'Train with qualified coaches who build a plan around your goals.',
    icon: (
      <>
        <circle cx="12" cy="8" r="6" />
        <path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5" />
      </>
    ),
  },
  {
    title: 'Modern equipment',
    text: 'Free weights, machines and cardio gear that are always maintained.',
    icon: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
  },
  {
    title: 'Flexible hours',
    text: 'Open 5AM to 10PM, seven days a week, so training always fits your day.',
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </>
    ),
  },
  {
    title: 'Real community',
    text: 'Members who cheer each other on and keep you showing up.',
    icon: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
];

export default function WhyUs() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Why IronPeak</span>
        <h2 className="section-title">
          Built for <span className="accent">results</span>
        </h2>
        <p className="section-sub">Everything you need to train hard and stay consistent.</p>
        <div className="grid grid-4">
          {features.map((f) => (
            <article key={f.title} className="feature">
              <div className="feature-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {f.icon}
                </svg>
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}