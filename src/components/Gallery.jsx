import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Gallery.css';

const categories = ['All', 'Ceramic Coating', 'Paint Correction', 'Interior', 'PPF', 'Wrapping'];

const gallery = [
  { id: 1, cat: 'Ceramic Coating', before: '#1a1a1a', after: '#2a2a2a', car: 'Mercedes AMG GT', tag: 'Ceramic 9H', emoji: '🏎️' },
  { id: 2, cat: 'Paint Correction', before: '#1a1a1a', after: '#2a2a2a', car: 'Porsche 911', tag: '3-Stage Correction', emoji: '🚗' },
  { id: 3, cat: 'Interior', before: '#1a1a1a', after: '#2a2a2a', car: 'BMW M5', tag: 'Full Interior', emoji: '🚙' },
  { id: 4, cat: 'PPF', before: '#1a1a1a', after: '#2a2a2a', car: 'Lamborghini Urus', tag: 'Full PPF Wrap', emoji: '🏎️' },
  { id: 5, cat: 'Wrapping', before: '#1a1a1a', after: '#2a2a2a', car: 'Range Rover', tag: 'Matte Black', emoji: '🚙' },
  { id: 6, cat: 'Ceramic Coating', before: '#1a1a1a', after: '#2a2a2a', car: 'Ferrari Roma', tag: 'Ceramic Pro', emoji: '🏎️' },
  { id: 7, cat: 'Paint Correction', before: '#1a1a1a', after: '#2a2a2a', car: 'Audi RS7', tag: '2-Stage Polish', emoji: '🚗' },
  { id: 8, cat: 'Interior', before: '#1a1a1a', after: '#2a2a2a', car: 'Mercedes S-Class', tag: 'Leather Restore', emoji: '🚙' },
];

const bgColors = [
  'linear-gradient(135deg, #FF6B00 0%, #2a1200 100%)',
  'linear-gradient(135deg, #D4A843 0%, #1a1200 100%)',
  'linear-gradient(135deg, #8b1a1a 0%, #1a0a0a 100%)',
  'linear-gradient(135deg, #1a3a8b 0%, #0a0a2a 100%)',
  'linear-gradient(135deg, #1a8b2a 0%, #0a1a0a 100%)',
  'linear-gradient(135deg, #8b1a8b 0%, #1a0a1a 100%)',
  'linear-gradient(135deg, #8b5a1a 0%, #1a1200 100%)',
  'linear-gradient(135deg, #1a6b8b 0%, #0a1a1a 100%)',
];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const filtered = active === 'All' ? gallery : gallery.filter((g) => g.cat === active);

  return (
    <section id="gallery" ref={ref} className="gallery">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Our Work</span>
          <h2 className="section-title">
            Transformations That <span className="gradient-text">Speak For Themselves</span>
          </h2>
          <p className="section-desc">
            Every car that leaves our studio is a testament to our craft. Browse our latest transformations.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="gallery__filters"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              className={`gallery__filter-btn ${active === cat ? 'gallery__filter-btn--active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="gallery__grid">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              className="gallery__item"
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              style={{ background: bgColors[item.id - 1] }}
            >
              {/* Car visual */}
              <div className="gallery__item-visual">
                <div className="gallery__item-emoji">{item.emoji}</div>
                <div className="gallery__item-shine" />
              </div>
              <div className="gallery__item-info">
                <span className="gallery__item-tag">{item.tag}</span>
                <h4 className="gallery__item-car">{item.car}</h4>
                <span className="gallery__item-cat">{item.cat}</span>
              </div>
              <div className="gallery__item-overlay">
                <span>View Transformation</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
