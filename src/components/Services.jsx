import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiShield, FiDroplet, FiZap, FiTool, FiStar, FiWind } from 'react-icons/fi';
import './Services.css';

const services = [
  {
    icon: <FiDroplet />,
    title: 'Full Detail',
    tag: 'Most Popular',
    desc: 'Complete interior & exterior detailing. Hand wash, clay bar treatment, paint decontamination, and interior deep clean.',
    points: ['Clay bar treatment', 'Hand polish', 'Interior vacuum & shampoo', 'Tyre & rim dressing'],
    color: '#FF6B00',
  },
  {
    icon: <FiShield />,
    title: 'Ceramic Coating',
    tag: 'Best Value',
    desc: 'Nano-ceramic protection that bonds permanently to your paint, repelling water, dirt, and UV rays for years.',
    points: ['9H hardness rating', '3-5 year durability', 'Hydrophobic finish', 'UV & oxidation protection'],
    color: '#D4A843',
  },
  {
    icon: <FiZap />,
    title: 'Paint Protection Film',
    tag: 'Premium',
    desc: 'Military-grade PPF shields your car from rock chips, scratches, and road debris — completely invisible.',
    points: ['Self-healing technology', 'Custom cut & fit', '10 year warranty', 'Crystal clear finish'],
    color: '#FF6B00',
  },
  {
    icon: <FiTool />,
    title: 'Paint Correction',
    tag: 'Expert',
    desc: 'Multi-stage machine polishing to remove swirl marks, scratches, water spots and oxidation from your paint.',
    points: ['Swirl removal', 'Scratch elimination', 'High-gloss finish', 'Detailing inspection light'],
    color: '#D4A843',
  },
  {
    icon: <FiStar />,
    title: 'Interior Detailing',
    tag: 'Luxury',
    desc: 'Deep clean and rejuvenate your cabin. Steam clean, leather conditioning, fabric protection and odour elimination.',
    points: ['Steam sanitisation', 'Leather conditioning', 'Fabric protection', 'Odour elimination'],
    color: '#FF6B00',
  },
  {
    icon: <FiWind />,
    title: 'Vinyl Wrapping',
    tag: 'Custom',
    desc: 'Transform the look of your vehicle with premium quality vinyl wraps. Over 200 colors & finishes available.',
    points: ['Gloss / matte / satin', '3M & Avery grades', 'Full or partial wrap', 'Removable protection'],
    color: '#D4A843',
  },
];

export default function Services() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="services" ref={ref} className="services">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">
            Services That <span className="gradient-text">Define Excellence</span>
          </h2>
          <p className="section-desc">
            From a showroom-quality detail to full nano-ceramic protection, every service is delivered with obsessive precision.
          </p>
        </motion.div>

        <div className="services__grid">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              className="service-card"
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
            >
              {svc.tag && (
                <div className="service-card__tag" style={{ borderColor: svc.color, color: svc.color }}>
                  {svc.tag}
                </div>
              )}
              <div className="service-card__icon" style={{ color: svc.color, borderColor: `${svc.color}30` }}>
                {svc.icon}
              </div>
              <h3 className="service-card__title">{svc.title}</h3>
              <p className="service-card__desc">{svc.desc}</p>
              <ul className="service-card__points">
                {svc.points.map((p) => (
                  <li key={p}>
                    <span className="check" style={{ color: svc.color }}>✓</span> {p}
                  </li>
                ))}
              </ul>
              <button
                className="service-card__cta"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book This Service
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
