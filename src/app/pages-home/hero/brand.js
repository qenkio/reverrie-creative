"use client";

import React from 'react';
import './brand.css';

const HeroBrand = () => {
    const brands = [
        { name: 'Google', src: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
        { name: 'Microsoft', src: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
        { name: 'Amazon', src: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
        { name: 'Spotify', src: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg' },
        { name: 'Meta', src: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg' },
        { name: 'Netflix', src: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg' },
        { name: 'Samsung', src: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
        { name: 'Adobe', src: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Adobe_Systems_logo_and_wordmark.svg' },
    ];

    return (
        <section className="hero-brand-section">
            <div className="brand-container">
                <h6 className="brand-title">Collaborating with global industry leaders</h6>

                <div className="marquee">
                    <div className="marquee-content">
                        {brands.map((brand, index) => (
                            <div key={`brand-${index}`} className="brand-item">
                                <img
                                    src={brand.src}
                                    alt={brand.name}
                                    onError={(e) => {
                                        e.currentTarget.src = `https://via.placeholder.com/150x60/333/fff?text=${brand.name}`;
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                    {/* Duplicate for seamless loop */}
                    <div className="marquee-content" aria-hidden="true">
                        {brands.map((brand, index) => (
                            <div key={`brand-dup-${index}`} className="brand-item">
                                <img
                                    src={brand.src}
                                    alt={brand.name}
                                    onError={(e) => {
                                        e.currentTarget.src = `https://via.placeholder.com/150x60/333/fff?text=${brand.name}`;
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroBrand;
