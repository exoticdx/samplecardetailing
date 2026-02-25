import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FiArrowDown, FiStar } from 'react-icons/fi';
import './Hero.css';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const handleScroll = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" ref={ref} className="hero">
      {/* Parallax BG */}
      <motion.div className="hero__bg" style={{ y }}>
        <img src="/hero-car.png" alt="Luxury car detailing studio" className="hero__bg-img" />
        <div className="hero__overlay" />
      </motion.div>

      {/* Ambient particles */}
      <div className="hero__particles">
        {[...Array(12)].map((_, i) => (
          <motion.span
            key={i}
            className="hero__particle"
            style={{ left: `${(i * 8.5) % 100}%`, top: `${(i * 13 + 10) % 80}%` }}
            animate={{ opacity: [0, 1, 0], y: [-20, -60] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </div>

      <motion.div className="hero__content container" style={{ opacity }}>
        {/* Badge */}
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <FiStar size={12} /> Premium Car Detailing Studio
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="hero__title bebas"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero__title-line">Your car</span>
          <span className="hero__title-line hero__title-line--orange">Deserves</span>
          <span className="hero__title-line">The Best.</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
        >
          World-class detailing, ceramic coating & paint protection — engineered for perfection.
        </motion.p>

        {/* Stats */}
        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
        >
          {[
            { value: '5000+', label: 'Cars Detailed' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '10+', label: 'Years Experience' },
          ].map((s) => (
            <div key={s.label} className="hero__stat">
              <span className="hero__stat-value gradient-text">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
        >
          <button
            className="btn-primary"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Book Appointment
          </button>
          <button
            className="btn-outline"
            onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Services
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        className="hero__scroll"
        onClick={handleScroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        whileHover={{ scale: 1.1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <FiArrowDown size={20} />
        </motion.div>
        <span>Scroll Down</span>
      </motion.button>

      {/* Bottom brand ticker */}
      <div className="hero__ticker">
        {['DETAILING', 'CERAMIC COATING', 'PPF', 'PAINT CORRECTION', 'INTERIOR DETAILING', 'WRAP'].map((t) => (
          <span key={t}>{t} <span className="ticker-dot">◆</span></span>
        ))}
      </div>
    </section>
  );
}
