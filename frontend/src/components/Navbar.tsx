import { useEffect, useState } from 'react';

const links = [
  { href: '#classes', label: 'Classes' },
  { href: '#trainers', label: 'Trainers' },
  { href: '#plans', label: 'Plans' },
  { href: '#bmi', label: 'BMI' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="logo">
          IRON<span>PEAK</span>
        </a>
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? '✕' : '☰'}
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#join" className="btn btn-primary" onClick={() => setOpen(false)}>
            Join now
          </a>
        </nav>
      </div>
    </header>
  );
}