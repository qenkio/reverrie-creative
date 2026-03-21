"use client";

import React from 'react';
import ScrollStack, { ScrollStackItem } from './ScrollStack';
import './project.css';

const projectsData = [
    {
        category: "Product Photography",
        title: "C00GO",
        description: "Showcasing premium culinary products through high-fidelity, vibrant photography that triggers desire.",
        cardClass: "project-card-dynamic",
        imgSrc: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1200&auto=format&fit=crop"
    },
    {
        category: "Web Development",
        title: "E-COMMERCE PLATFORM",
        description: "Streamlined checkout processes and interactive UI resulting in a massive increase in digital conversions.",
        cardClass: "project-card-dynamic",
        imgSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop"
    },
    {
        category: "Event Planning",
        title: "COMMUNITY MINI EVENT",
        description: "Orchestrated an intimate, highly-engaged physical event fostering direct brand-to-consumer loyalty.",
        cardClass: "project-card-dynamic",
        imgSrc: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop"
    }
];

const Project = () => {
    return (
        <section className="projects-section" id="projects">
            <div className="projects-header">
                <span className="projects-subtitle">Our Projects</span>
                <h2 className="projects-title">SHOWCASING WORK<br />THAT DRIVES RESULTS</h2>
            </div>

            <div className="projects-cards-container">
                <ScrollStack
                    useWindowScroll={true}
                    itemDistance={50}
                    itemScale={0.05}
                    itemStackDistance={40}
                    stackPosition="15%"
                    scaleEndPosition="5%"
                    baseScale={0.9}
                >
                    {projectsData.map((project, index) => (
                        <ScrollStackItem key={index} itemClassName={`project-card ${project.cardClass}`}>
                            <div
                                className="project-card-bg"
                                style={{
                                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.8)), url('${project.imgSrc}')`
                                }}
                            />
                            <div className="project-card-content">
                                <span className="project-category">{project.category}</span>
                                <h3 className="project-heading">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                            </div>
                        </ScrollStackItem>
                    ))}
                </ScrollStack>
            </div>
        </section>
    );
};

export default Project;
