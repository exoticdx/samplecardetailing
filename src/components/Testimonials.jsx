import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiStar } from 'react-icons/fi';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Rohan Sharma',
    car: 'BMW M3 Competition',
    loc: 'Mumbai',
    rating: 5,
    review: "Absolutely blown away. I brought in my M3 with some ugly swirl marks and paint imperfections — it came back looking better than the day I bought it. The ceramic coating is flawless. Apex Auto is THE place for luxury car detailing.",
    avatar: 'RS',
  },
  {
    name: 'Priya Mehta',
    car: 'Range Rover Sport',
    loc: 'Delhi',
    rating: 5,
    review: "These guys are pure professionals. The interior deep clean on my Range Rover was incredible — it smells brand new, every surface is spotless. Prices are fair for the quality. Will not take my car anywhere else.",
    avatar: 'PM',
  },
  {
    name: 'Arjun Kapoor',
    car: 'Porsche Cayenne GTS',
    loc: 'Bangalore',
    rating: 5,
    review: "Got the full PPF treatment done. The wrap fits perfectly, zero bubbles, looks completely invisible. These guys know their craft. My Cayenne now has a full-body shield and still looks stock. 100% recommend.",
    avatar: 'AK',
  },
  {
    name: 'Kavya Nair',
    car: 'Mercedes GLE 63',
    loc: 'Hyderabad',
    rating: 5,
    review: "Brought my GLE in for paint correction + ceramic. The difference is night and day. Paint looks like liquid glass. Customer service was exceptional, kept me updated throughout. Worth every single rupee.",
    avatar: 'KN',
  },
  {
    name: 'Vikram Singh',
    car: 'Audi RS6 Avant',
    loc: 'Pune',
    rating: 5,
    review: "The matte black vinyl wrap on my RS6 is absolutely perfect. The team is meticulous, took 4 full days to do it right. Every edge, every curve — perfectly done. The car looks like it rolled out of a Batman movie.",
    avatar: 'VS',
  },
  {
    name: 'Sneha Reddy',
    car: 'Lamborghini Huracan',
    loc: 'Chennai',
    rating: 5,
    review: "For exotic cars, trust matters. This team treats every car like it's their own. My Huracan got the full ceramic treatment and the results are stunning. They've earned a customer for life.",
    avatar: 'SR',
  },
];

export default function Testimonials() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="testimonials" ref={ref} className="testimonials">
      <div className="testimonials__accent-left" />
      <div className="testimonials__accent-right" />

      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Client Stories</span>
          <h2 className="section-title">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="section-desc">
            Over 5,000 happy clients. Their cars tell the story.
          </p>
        </motion.div>

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="testimonial-card"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -6 }}
            >
              {/* Stars */}
              <div className="testimonial-card__stars">
                {[...Array(t.rating)].map((_, j) => (
                  <FiStar key={j} size={14} className="star-filled" />
                ))}
              </div>
              <p className="testimonial-card__review">"{t.review}"</p>
              <div className="testimonial-card__footer">
                <div className="testimonial-card__avatar">{t.avatar}</div>
                <div>
                  <div className="testimonial-card__name">{t.name}</div>
                  <div className="testimonial-card__car">{t.car} · {t.loc}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rating bar */}
        <motion.div
          className="testimonials__rating-bar"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          {[
            { platform: 'Google', rating: '4.9/5', count: '1,200+ Reviews' },
            { platform: 'JustDial', rating: '4.8/5', count: '800+ Reviews' },
            { platform: 'CarDekho', rating: '4.9/5', count: '500+ Reviews' },
          ].map((r) => (
            <div key={r.platform} className="testimonials__rating">
              <span className="testimonials__rating-platform">{r.platform}</span>
              <span className="testimonials__rating-score gradient-text">{r.rating}</span>
              <span className="testimonials__rating-count">{r.count}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
