import { FiInstagram, FiYoutube, FiTwitter, FiFacebook, FiPhone, FiMail } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNav = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__glow-top" />
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">⬡</span>
              <div>
                <div className="footer__logo-name">APEX AUTO STUDIO</div>
                <div className="footer__logo-tagline">Perfection, Delivered.</div>
              </div>
            </div>
            <p className="footer__brand-desc">
              Hyderabad's premier car detailing studio. We exist to make your car look and feel extraordinary.
            </p>
            <div className="footer__socials">
              {[
                { icon: <FiInstagram />, href: '#', label: 'Instagram' },
                { icon: <FiYoutube />, href: '#', label: 'YouTube' },
                { icon: <FiFacebook />, href: '#', label: 'Facebook' },
                { icon: <FiTwitter />, href: '#', label: 'Twitter' },
              ].map((s) => (
                <a key={s.label} href={s.href} className="footer__social-link" aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4 className="footer__col-title">Services</h4>
            <ul className="footer__links">
              {['Full Detail', 'Ceramic Coating', 'Paint Protection Film', 'Paint Correction', 'Interior Detailing', 'Vinyl Wrapping'].map((s) => (
                <li key={s}>
                  <button onClick={() => handleNav('#services')}>{s}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer__col">
            <h4 className="footer__col-title">Company</h4>
            <ul className="footer__links">
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Pricing', href: '#pricing' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'Book Appointment', href: '#contact' },
              ].map((l) => (
                <li key={l.label}>
                  <button onClick={() => handleNav(l.href)}>{l.label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <div className="footer__contact-list">
              <a href="tel:+919999999999" className="footer__contact-item">
                <FiPhone size={14} /> +91 99999 99999
              </a>
              <a href="mailto:hello@apexautostudio.in" className="footer__contact-item">
                <FiMail size={14} /> hello@apexautostudio.in
              </a>
              <p className="footer__contact-item footer__address">
                42, Auto Nagar Road,<br />Hyderabad, TS – 500018
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <span>© {year} Apex Auto Studio. All rights reserved.</span>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
