"use client";

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import ContactModal from '../../components/modal/modal';
import './home.css';

const HomePage = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const containerRef = useRef(null);
    const badgeStrategyRef = useRef(null);
    const badgeSuccessRef = useRef(null);
    const badgeMarketingRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const badges = [
            { ref: badgeStrategyRef, speed: 20 },
            { ref: badgeSuccessRef, speed: -25 },
            { ref: badgeMarketingRef, speed: 15 }
        ];

        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
            const y = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1

            badges.forEach(({ ref, speed }) => {
                if (ref.current) {
                    gsap.to(ref.current, {
                        x: x * speed,
                        y: y * speed,
                        duration: 1,
                        ease: "power2.out"
                    });
                }
            });
        };

        if (container) {
            window.addEventListener('mousemove', handleMouseMove);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <section className="home-container" ref={containerRef}>
            <div className="home-content">
                <span className="subtitle">Creativity was obsessed with us</span>

                <div className="hero-title-wrapper">
                    <div className="badge badge-strategy" ref={badgeStrategyRef}>Strategy</div>
                    <div className="badge badge-success" ref={badgeSuccessRef}>Proven Success</div>

                    <h1 className="hero-title">
                        <span className="block-text">TRANSFORMING</span>
                        <span className="block-text">IDEAS INTO REAL WORLD</span>
                        <span className="block-text highlight-row">
                            <span className="image-inline">
                                <img
                                    src="/person-placeholder.png"
                                    alt="Professional Result"
                                    className="person-image-inline"
                                />
                            </span>
                            <span className="highlight-text">RESULTS</span>
                            <div className="badge badge-marketing" ref={badgeMarketingRef}>Marketing</div>
                        </span>
                    </h1>
                </div>

                <p className="description">
                    From strategy to execution — we handle everything from SEO to paid ads, social media, web design, and beyond.
                </p>

                <button onClick={() => setIsModalOpen(true)} className="cta-button-main" style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                    Book A Call <span className="arrow">→</span>
                </button>
            </div>

            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </section>
    );
};

export default HomePage;
