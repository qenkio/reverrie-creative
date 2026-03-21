"use client";

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import './footer.css';

const Footer = () => {
    const containerRef = useRef(null);
    const badgeStrategyRef = useRef(null);
    const badgeMarketingRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const badges = [
            { ref: badgeStrategyRef, speed: 20 },
            { ref: badgeMarketingRef, speed: 15 }
        ];

        const handleMouseMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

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
        <footer className="footer-section" ref={containerRef}>
            <div className="footer-container">

                {/* Top Section */}
                <div className="footer-top">
                    <div className="footer-top-left">
                        <h2 className="footer-headline">FIND SOLUTIONS<br />THAT FIT YOUR NEEDS</h2>

                        {/* Floating Accents */}
                        <div className="footer-badge badge-strategy" ref={badgeStrategyRef}>Strategy</div>
                        <div className="footer-badge badge-marketing" ref={badgeMarketingRef}>Marketing</div>
                    </div>

                    <div className="footer-top-right">
                        <p className="footer-description">
                            From SEO and paid ads to social media, branding, and web design — we offer everything you need to grow and succeed online.
                        </p>
                        <form className="footer-newsletter" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Enter your email" required />
                            <button type="submit" aria-label="Subscribe">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14"></path>
                                    <path d="M12 5l7 7-7 7"></path>
                                </svg>
                            </button>
                        </form>
                    </div>
                </div>

                {/* Middle Section */}
                <div className="footer-middle">
                    <div className="footer-logo-col">
                        <div className="footer-logo-wrapper">
                            {/* Dynamically pulling the reverrie navbar logo */}
                            <Image
                                src="/logo.png"
                                alt="Reverrie"
                                fill
                                className="footer-logo-img"
                            />
                        </div>
                    </div>

                    <div className="footer-links-col">
                        <div className="footer-link-group">
                            <h4 className="footer-link-title">MAIN PAGES</h4>
                            <ul className="footer-link-list">
                                <li><a href="#" className="footer-link-active">Home</a></li>
                                <li><a href="#">About Us</a></li>
                                <li><a href="#">Projects</a></li>
                                <li><a href="#">Blog</a></li>
                                <li><a href="#">Contact</a></li>
                            </ul>
                        </div>

                        <div className="footer-link-group">
                            <h4 className="footer-link-title">INNER PAGES</h4>
                            <ul className="footer-link-list">
                                <li><a href="#">Project Details</a></li>
                                <li><a href="#">Blog Details</a></li>
                                <li><a href="#">Career</a></li>
                                <li><a href="#">FAQ</a></li>
                            </ul>
                        </div>

                        <div className="footer-link-group">
                            <h4 className="footer-link-title">UTILITY PAGES</h4>
                            <ul className="footer-link-list">
                                <li><a href="#">Changelog</a></li>
                                <li><a href="#">License</a></li>
                                <li><a href="#">404</a></li>
                            </ul>
                        </div>

                        <div className="footer-link-group">
                            <h4 className="footer-link-title">SOCIAL</h4>
                            <ul className="footer-link-list">
                                <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a></li>
                                <li><a href="https://www.instagram.com/reverrie.creative/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                                <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">Linkedin</a></li>
                                <li><a href="https://behance.net" target="_blank" rel="noopener noreferrer">Behance</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="footer-bottom">
                    <p>©2026 All Rights Reserved - Designed & Developed by Reverrie Creative</p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
