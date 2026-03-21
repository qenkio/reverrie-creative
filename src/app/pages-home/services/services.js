"use client";

import React from 'react';
import './services.css';

const OurServices = () => {
    const services = [
        {
            id: 1,
            title: 'SEO MARKETING',
            description: 'We boost your search rankings and draw organic traffic through smart keyword research and providing quality content.',
            color: '#F5E6D3'
        },
        {
            id: 2,
            title: 'FOTO & VIDEOGRAPHY',
            description: 'Capture your brand\'s essence with stunning, high-quality visual content tailored for campaigns and social media.',
            color: '#E8BBE8'
        },
        {
            id: 3,
            title: 'SOCIAL MANAGEMENT',
            description: 'We cultivate your online community with engaging content and strategic management across all the social media platforms.',
            color: '#F5F28F'
        },
        {
            id: 4,
            title: 'BRANDING STRATEGY',
            description: 'We craft your unique brand identity, from logo to messaging, creating a story that resonates with your targeted audience.',
            color: '#B0E0E6'
        },
        {
            id: 5,
            title: 'WEB DEVELOPMENT',
            description: 'Our team creates fast, responsive websites that look great and are optimized for conversions and growth of your business.',
            color: '#D8BFD8'
        },
        {
            id: 6,
            title: 'MINI EVENT ORGANIZER',
            description: 'We plan and execute memorable mini events from product launches to community gatherings with flawless precision.',
            color: '#C7F464'
        }
    ];

    return (
        <section className="services-section">
            <div className="services-container">
                <div className="services-header">
                    <p className="services-label">Our Service</p>
                    <div className="services-content-wrapper">
                        <h2 className="services-title">
                            <span className="title-line">EVERYTHING YOUR</span>
                            <span className="title-line">BRAND NEEDS ONLINE</span>
                        </h2>
                        <p className="services-subtitle">
                            From SEO and paid ads to social media, branding, and web design — we offer everything you need to grow and succeed online.
                        </p>
                    </div>
                </div>

                <div className="services-grid">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="service-card"
                            style={{ backgroundColor: service.color }}
                        >
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OurServices;
