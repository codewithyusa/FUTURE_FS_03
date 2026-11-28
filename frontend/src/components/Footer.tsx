import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="logo">IRON<span>PEAK</span></span>
        <span>© {new Date().getFullYear()} IronPeak Fitness. All rights reserved.</span>
        <Link to="/admin">Admin</Link>
      </div>
    </footer>
  );
}