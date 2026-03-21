"use client";

import React, { useState } from 'react';
import './faq.css';

const faqData = [
    {
        question: "WHAT SERVICES DO YOU OFFER?",
        answer: "We offer various digital marketing services, such as SEO, PPC advertising, social media management, and content creation to boost your online presence."
    },
    {
        question: "HOW DO I KNOW WHICH PLAN IS RIGHT FOR ME?",
        answer: "Our team will conduct a comprehensive consultation and audit of your current digital footprint to recommend the strategy that best aligns with your goals."
    },
    {
        question: "HOW SOON CAN I EXPECT RESULTS?",
        answer: "While some campaign results can be seen within weeks, substantial SEO or long-term brand building strategies typically require 3-6 months to fully mature."
    },
    {
        question: "DO YOU OFFER CUSTOM PACKAGES?",
        answer: "Yes, we understand every business is unique. We provide tailored solutions specifically designed to meet your individual requirements and budget constraints."
    },
    {
        question: "WILL I GET REGULAR UPDATES OR REPORTS?",
        answer: "Absolutely. We provide detailed monthly performance reports and maintain open communication transparently sharing analytics and strategy adjustments."
    }
];

const Faq = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="faq-section" id="faq">
            <div className="faq-container">

                {/* Left Column */}
                <div className="faq-left">
                    <span className="faq-subtitle">FAQ</span>
                    <h2 className="faq-title">
                        EVERYTHING YOU NEED<br />TO KNOW
                    </h2>
                </div>

                {/* Right Column */}
                <div className="faq-right">
                    {faqData.map((item, index) => (
                        <div
                            className={`faq-item ${openIndex === index ? 'faq-item-active' : ''}`}
                            key={index}
                        >
                            <button
                                className="faq-question-btn"
                                onClick={() => toggleAccordion(index)}
                                aria-expanded={openIndex === index}
                            >
                                <span>{item.question}</span>
                                <span className="faq-icon">
                                    {openIndex === index ? (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10"></circle>
                                            <line x1="8" y1="12" x2="16" y2="12"></line>
                                        </svg>
                                    ) : (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10"></circle>
                                            <line x1="12" y1="8" x2="12" y2="16"></line>
                                            <line x1="8" y1="12" x2="16" y2="12"></line>
                                        </svg>
                                    )}
                                </span>
                            </button>

                            <div
                                className="faq-answer-wrapper"
                                style={{
                                    gridTemplateRows: openIndex === index ? '1fr' : '0fr',
                                    paddingTop: openIndex === index ? '10px' : '0px'
                                }}
                            >
                                <div className="faq-answer-inner">
                                    <p className="faq-answer-text">{item.answer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Faq;
