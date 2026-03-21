"use client";

import React, { useEffect } from 'react';
import './modal.css';

const ContactModal = ({ isOpen, onClose }) => {
    // Prevent background scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        // Cleanup function for unmount
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                {/* Close Button UI */}
                <button className="modal-close" onClick={onClose} aria-label="Close modal">
                    &times;
                </button>

                <div className="modal-header">
                    <h2>CURIOUS IF WE'RE THE RIGHT FIT? LET'S FIND OUT.</h2>
                    <p>
                        Tell us a bit about you. Schedule a free intro call and let's chat about how we can collaborate and create something meaningful.
                    </p>
                </div>

                <form className="modal-form" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
                    <div className="modal-input-group">
                        <label>FULL NAME</label>
                        <input type="text" placeholder="Jane Doe" required />
                    </div>

                    <div className="modal-input-group">
                        <label>EMAIL ADDRESS</label>
                        <input type="email" placeholder="you@email.com" required />
                    </div>

                    <div className="modal-input-group">
                        <label>BUSINESS/PROJECT NAME</label>
                        <input type="text" placeholder="What are you working on?" required />
                    </div>

                    <div className="modal-input-group">
                        <label>CONTACT NUMBER</label>
                        <input type="tel" placeholder="contact number" required />
                    </div>

                    <button type="submit" className="modal-submit-btn">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ContactModal;
