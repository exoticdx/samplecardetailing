import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCheck } from 'react-icons/fi';
import './Pricing.css';

const plans = [
  {
    name: 'Essential',
    price: '₹2,999',
    sub: 'starting from',
    tag: null,
    desc: 'Perfect for regular maintenance and keeping your car looking its best.',
    features: [
      'Exterior hand wash & dry',
      'Tyre & rim cleaning',
      'Window cleaning',
      'Interior vacuum',
      'Dashboard wipe-down',
    ],
    off: ['Clay bar treatment', 'Paint correction', 'Ceramic coating'],
    color: '#666',
  },
  {
    name: 'Premium Detail',
    price: '₹8,999',
    sub: 'starting from',
    tag: 'Most Popular',
    desc: 'Our signature full detail — the perfect reset for any car.',
    features: [
      'Full exterior hand wash',
      'Clay bar decontamination',
      'One-stage paint polish',
      'Full interior deep clean',
      'Leather conditioning',
      'Engine bay clean',
      'Tyre dressing & rim detail',
    ],
    off: ['Ceramic coating', 'Paint correction'],
    color: '#FF6B00',
  },
  {
    name: 'Elite Ceramic',
    price: '₹24,999',
    sub: 'starting from',
    tag: 'Best Protection',
    desc: 'Full paint correction + premium ceramic coating for ultimate long-term protection.',
    features: [
      'Complete full detail',
      'Multi-stage paint correction',
      'Ceramic 9H coating (3 layers)',
      'Wheel face coating',
      'Glass coating',
      'Tyre coating',
      'Interior protection spray',
      '2-year warranty',
    ],
    off: [],
    color: '#D4A843',
  },
];

export default function Pricing() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="pricing" ref={ref} className="pricing">
      {/* BG Grid */}
      <div className="pricing__bg-grid" />

      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Transparent Pricing</span>
          <h2 className="section-title">
            Choose Your <span className="gradient-text">Package</span>
          </h2>
          <p className="section-desc">
            No hidden fees. Premium results at every price point. All packages include a complimentary inspection report.
          </p>
        </motion.div>

        <div className="pricing__grid">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`pricing-card ${plan.tag === 'Most Popular' ? 'pricing-card--featured' : ''}`}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              style={{ '--accent': plan.color }}
            >
              {plan.tag && (
                <div className="pricing-card__badge">{plan.tag}</div>
              )}

              <div className="pricing-card__header">
                <h3 className="pricing-card__name">{plan.name}</h3>
                <div className="pricing-card__price">
                  <span className="pricing-card__sub">{plan.sub}</span>
                  <span className="pricing-card__amount">{plan.price}</span>
                </div>
                <p className="pricing-card__desc">{plan.desc}</p>
              </div>

              <div className="pricing-card__divider" />

              <ul className="pricing-card__features">
                {plan.features.map((f) => (
                  <li key={f} className="pricing-card__feature">
                    <span className="pricing-card__check">
                      <FiCheck size={13} />
                    </span>
                    {f}
                  </li>
                ))}
                {plan.off.map((f) => (
                  <li key={f} className="pricing-card__feature pricing-card__feature--off">
                    <span className="pricing-card__cross">✕</span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={plan.tag === 'Most Popular' ? 'btn-primary pricing-card__cta' : 'btn-outline pricing-card__cta'}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="pricing__note"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          * Prices vary based on vehicle size, condition, and location. Contact us for a custom quote.
        </motion.p>
      </div>
    </section>
  );
}
