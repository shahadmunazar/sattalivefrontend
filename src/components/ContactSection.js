'use client';

import React, { useState } from 'react';
import { FaEnvelope, FaPhoneAlt, FaClock, FaPaperPlane } from 'react-icons/fa';

export default function ContactSection({
  contactEmail = 'support@sattalives.com',
  contactPhone = '',
  contactHours = 'Mon - Sun, 09:00 AM - 09:00 PM IST',
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to send message right now.');
      }

      setStatus('success');
      setFeedback(result.message || 'Thank you! Your inquiry has been recorded.');
      setFormData({ name: '', email: '', mobile: '', message: '' });
    } catch (err) {
      setStatus('error');
      setFeedback(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section id="contact" className="section-padding" style={{ backgroundColor: 'var(--bg-color)' }}>
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a question about result timings, archived records, or technical feedback? Reach out to our team.
          </p>
        </div>

        <div className="row g-5">
          <div className="col-lg-5">
            <div className="glass-panel p-4 p-md-5 h-100">
              <h3 className="text-white mb-4">Contact Information</h3>
              <p className="text-secondary mb-4">
                Send us a message through the form or via our configured support channels below.
              </p>

              <div className="d-flex flex-column gap-3">
                {contactEmail && (
                  <div
                    className="d-flex align-items-center gap-3 p-3 rounded-4"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <div className="bg-primary bg-opacity-25 p-3 rounded-circle text-primary">
                      <FaEnvelope size={20} />
                    </div>
                    <div>
                      <div className="text-muted small text-uppercase">Support Email</div>
                      <a href={`mailto:${contactEmail}`} className="text-white fw-semibold text-decoration-none">
                        {contactEmail}
                      </a>
                    </div>
                  </div>
                )}

                {contactPhone && (
                  <div
                    className="d-flex align-items-center gap-3 p-3 rounded-4"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <div className="bg-success bg-opacity-25 p-3 rounded-circle text-success">
                      <FaPhoneAlt size={20} />
                    </div>
                    <div>
                      <div className="text-muted small text-uppercase">Support Phone</div>
                      <a href={`tel:${contactPhone.replace(/\s+/g, '')}`} className="text-white fw-semibold text-decoration-none">
                        {contactPhone}
                      </a>
                    </div>
                  </div>
                )}

                {contactHours && (
                  <div
                    className="d-flex align-items-center gap-3 p-3 rounded-4"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <div className="bg-warning bg-opacity-25 p-3 rounded-circle text-warning">
                      <FaClock size={20} />
                    </div>
                    <div>
                      <div className="text-muted small text-uppercase">Support Hours</div>
                      <div className="text-white fw-medium">{contactHours}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="glass-panel p-4 p-md-5">
              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  <div className="col-md-6">
                    <label htmlFor="contact-name" className="form-label text-secondary small">Your Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="contact-email" className="form-label text-secondary small">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="contact-mobile" className="form-label text-secondary small">Mobile Number (Optional)</label>
                    <input
                      id="contact-mobile"
                      type="tel"
                      className="form-control"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="Optional contact number"
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="contact-message" className="form-label text-secondary small">Message *</label>
                    <textarea
                      id="contact-message"
                      className="form-control"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div className="col-12 mt-4">
                    <button
                      type="submit"
                      className="btn-primary-custom w-100 py-3"
                      disabled={status === 'loading'}
                    >
                      {status === 'loading' ? (
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                      ) : (
                        <>
                          <FaPaperPlane /> Send Message
                        </>
                      )}
                    </button>

                    {status === 'success' && (
                      <div className="alert alert-success mt-3 mb-0 rounded-3 text-center" role="alert">
                        {feedback}
                      </div>
                    )}
                    {status === 'error' && (
                      <div className="alert alert-danger mt-3 mb-0 rounded-3 text-center" role="alert">
                        {feedback}
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

