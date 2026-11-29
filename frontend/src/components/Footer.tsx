import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <span className="logo">
            IRON<span>PEAK</span>
          </span>
          <p className="footer-text">
            Strength training, expert coaches and a community that pushes you further.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="#classes">Classes</a></li>
            <li><a href="#trainers">Trainers</a></li>
            <li><a href="#plans">Plans</a></li>
            <li><a href="#join">Join now</a></li>
          </ul>
        </div>
        <div>
          <h4>Visit us</h4>
          <ul>
            <li>Bole Road, Addis Ababa</li>
            <li>Mon–Sun · 5:00 AM – 10:00 PM</li>
            <li>+251 900 000 000</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} IronPeak Fitness. All rights reserved.</span>
        <Link to="/admin">Admin</Link>
      </div>
    </footer>
  );
}