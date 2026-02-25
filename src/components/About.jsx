import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward, FiUsers, FiTruck, FiThumbsUp } from 'react-icons/fi';
import './About.css';

const stats = [
  { icon: <FiUsers />, value: '5,000+', label: 'Cars Detailed' },
  { icon: <FiAward />, value: '10+', label: 'Years of Excellence' },
  { icon: <FiTruck />, value: '200+', label: 'Brands Serviced' },
  { icon: <FiThumbsUp />, value: '98%', label: 'Client Satisfaction' },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" ref={ref} className="about">
      <div className="container">
        <div className="about__layout">
          {/* Left visual */}
          <motion.div
            className="about__visual"
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="about__img-main">
              <div className="about__img-content">
                <span className="about__img-emoji">🏎️</span>
                <div className="about__img-glow" />
              </div>
            </div>
            <div className="about__img-badge">
              <span className="about__img-badge-year bebas">2014</span>
              <span className="about__img-badge-label">Est.</span>
            </div>
            <div className="about__img-accent" />
          </motion.div>

          {/* Right content */}
          <motion.div
            className="about__content"
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="section-tag">About Us</span>
            <h2 className="section-title">
              India's Most Trusted <span className="gradient-text">Car Detailing Studio</span>
            </h2>
            <div className="glow-line" />
            <p className="about__para">
              Apex Auto Studio was founded in 2014 by car enthusiasts who were frustrated by mediocre detailing shops. We set out to build a studio where <strong>perfection</strong> is the only standard.
            </p>
            <p className="about__para">
              From Mumbai's busiest BMWs to Hyderabad's rarest exotics — every car gets the same obsessive attention to detail. We use only the finest detailing products: <strong>Gtechniq, CarPro, 3M, Gyeon, and Gtechniq</strong>.
            </p>
            <p className="about__para">
              Our technicians are IDA-certified and undergo 200+ hours of hands-on training. We're not just a detailing shop — we're a team of car-obsessed perfectionists.
            </p>

            <div className="about__certifications">
              {['IDA Certified', 'Gtechniq Approved', 'CarPro Partner', '3M Authorised'].map((c) => (
                <span key={c} className="about__cert-badge">{c}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <div className="about__stats">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="about__stat"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
            >
              <div className="about__stat-icon">{s.icon}</div>
              <span className="about__stat-value gradient-text bebas">{s.value}</span>
              <span className="about__stat-label">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
