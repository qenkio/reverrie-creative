"use client";

import React, { useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import ContactModal from "../modal/modal";
import "./navbar.css";

const Navbar = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Image
                    src="/logo.png"
                    alt="Mariq Logo"
                    width={120}
                    height={40}
                    className="logo-image"
                    priority
                />
            </div>

            {/* <div className="navbar-links">
                <Link href="/" className="nav-link">
                    Home
                </Link>
                <Link href="/about" className="nav-link">
                    About
                </Link>
                <Link href="/blog" className="nav-link">
                    Services
                </Link>
                <Link href="/project" className="nav-link active-project">
                    <span className="dot">•</span> Project
                </Link>
            </div> */}

            <div className="navbar-cta">
                <button onClick={() => setIsModalOpen(true)} className="cta-button" style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                    Let's Talk
                </button>
            </div>

            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </nav>
    );
};

export default Navbar;
