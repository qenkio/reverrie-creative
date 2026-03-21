"use client";

import React from 'react';
import Image from 'next/image';
import './about.css';

const About = () => {
    return (
        <section className="about-section" id="about">
            <div className="about-container">
                {/* Left Column */}
                <div className="about-left">
                    <div className="about-logo">
                        <span className="logo-text">REVERRIE</span>
                        <span className="logo-tm">TM</span>
                    </div>

                    <div className="about-stats">
                        <h2 className="stats-number">10+</h2>
                        <p className="stats-text">Successful Projects</p>
                    </div>
                </div>

                {/* Right Column */}
                <div className="about-right">
                    <div className="about-heading-wrapper">
                        {/* Badges */}
                        <div className="about-badge badge-strategy-about">Strategy</div>
                        <div className="about-badge badge-success-about">Proven Success</div>

                        <h2 className="about-main-heading">
                            <span className="heading-line">WE ARE FULL SERVICE DIGITAL AGENCY</span>
                            <span className="heading-line">
                                HELPING BRANDS GROW CONNECT
                                <span className="inline-image-wrapper">
                                    <Image
                                        src="/person-placeholder.png"
                                        alt="Person image"
                                        fill
                                        style={{ objectFit: 'cover' }}
                                    />
                                </span>
                                TO HELP
                            </span>
                            <span className="heading-line">
                                YOUR COMPANY TO <span className="heading-highlight">LEAD THROUGH TAILORED</span>
                            </span>
                            <span className="heading-line">
                                <span className="heading-highlight">STRATEGIES</span> BLENDING THE CREATIVITY.
                            </span>
                        </h2>

                        <div className="about-badge badge-marketing-about">Marketing</div>
                    </div>

                    <div className="about-content">
                        <div className="about-text-column">
                            <p>
                                A Sukabumi-based creative agency pushing brands beyond boundaries — through design, storytelling, and strategy. We are a multidisciplinary design studio rooted in the cultural heart of Sukabumi. Our passion is to craft visionary solutions for ambitious brands. Yogyakarta-based creative agency pushing brands beyond boundaries — through design,
                            </p>
                        </div>
                        <div className="about-text-column">
                            <p>
                                We're a multidisciplinary agency rooted in Sukabumi, creating expressive, strategy-driven work that helps brands stand out, connect deeply, and grow with purpose.
                            </p>
                        </div>
                    </div>

                    <button className="about-cta-button">
                        More About Us <span className="cta-arrow">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default About;
