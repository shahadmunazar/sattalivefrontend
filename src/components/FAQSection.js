'use client';

import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { DEFAULT_HOME_FAQS } from '../lib/constants';

export default function FAQSection({
  faqs = DEFAULT_HOME_FAQS,
  title = 'Frequently Asked Questions',
  subtitle = 'Quick answers about Satta Live result timings, historical charts, and platform updates.',
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="accordion-custom">
              {faqs.map((faq, index) => {
                const isOpen = activeIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="glass-panel mb-3 overflow-hidden"
                    style={{
                      border: isOpen
                        ? '1px solid var(--primary-color)'
                        : '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <button
                      type="button"
                      className="w-100 p-4 d-flex justify-content-between align-items-center text-start bg-transparent border-0"
                      onClick={() => toggleAccordion(index)}
                      aria-expanded={isOpen}
                    >
                      <h3 className="h5 mb-0 text-white fw-semibold pe-3">{faq.question}</h3>
                      <FaChevronDown
                        className="text-primary flex-shrink-0"
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </button>

                    <div
                      className="px-4 pb-4 pt-0"
                      style={{
                        display: isOpen ? 'block' : 'none',
                      }}
                    >
                      <p className="text-secondary mb-0">{faq.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
