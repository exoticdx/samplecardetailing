import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from 'react-icons/fi';
import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState({ name: '', phone: '', car: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', phone: '', car: '', service: '', message: '' });
  };

  return (
    <section id="contact" ref={ref} className="contact">
      <div className="contact__bg-glow" />
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">Book Appointment</span>
          <h2 className="section-title">
            Ready to <span className="gradient-text">Transform Your Ride?</span>
          </h2>
          <p className="section-desc">
            Fill out the form and our team will reach out within 2 hours to confirm your appointment.
          </p>
        </motion.div>

        <div className="contact__layout">
          {/* Left info */}
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <h3 className="contact__info-title">Visit Our Studio</h3>
            <p className="contact__info-desc">
              Come see us in action. Our state-of-the-art facility is equipped with the latest tools and products.
            </p>

            {[
              { icon: <FiMapPin />, label: 'Address', value: '42, Auto Nagar Road, Hyderabad, Telangana – 500018' },
              { icon: <FiPhone />, label: 'Phone', value: '+91 99999 99999' },
              { icon: <FiMail />, label: 'Email', value: 'hello@apexautostudio.in' },
              { icon: <FiClock />, label: 'Hours', value: 'Mon–Sat 9AM–8PM  |  Sun 10AM–5PM' },
            ].map((item) => (
              <div key={item.label} className="contact__info-item">
                <span className="contact__info-icon">{item.icon}</span>
                <div>
                  <span className="contact__info-label">{item.label}</span>
                  <span className="contact__info-value">{item.value}</span>
                </div>
              </div>
            ))}

            {/* Why Us */}
            <div className="contact__why">
              <h4>Why Book With Us?</h4>
              {[
                '✓ Free vehicle inspection',
                '✓ No hidden charges',
                '✓ Professional team only',
                '✓ 100% satisfaction guarantee',
              ].map((p) => (
                <p key={p} className="contact__why-point">{p}</p>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div
            className="contact__form-card"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            {sent ? (
              <motion.div
                className="contact__success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="contact__success-icon">✓</div>
                <h3>Booking Received!</h3>
                <p>Our team will call you within 2 hours to confirm your appointment. See you soon!</p>
              </motion.div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} required placeholder="Rohan Sharma" />
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Car Model *</label>
                    <input name="car" value={form.car} onChange={handleChange} required placeholder="BMW M3, Porsche 911..." />
                  </div>
                  <div className="form-group">
                    <label>Service Needed</label>
                    <select name="service" value={form.service} onChange={handleChange}>
                      <option value="">Select a service</option>
                      <option>Full Detail</option>
                      <option>Ceramic Coating</option>
                      <option>Paint Protection Film</option>
                      <option>Paint Correction</option>
                      <option>Interior Detailing</option>
                      <option>Vinyl Wrapping</option>
                    </select>
                  </div>
                </div>
                <div className="form-group form-group--full">
                  <label>Additional Notes</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your car's condition or any specific concerns..."
                  />
                </div>
                <button type="submit" className="btn-primary contact__submit">
                  <FiSend size={16} />
                  Send Booking Request
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
