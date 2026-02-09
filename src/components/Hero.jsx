import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Hero = () => {
    const { personalInfo } = portfolioData;

    return (
        <section id="hero" className="hero-section">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="greeting">Hello, I'm</h2>
                    <h1 className="name">{personalInfo.name}</h1>
                    <h3 className="role text-gold">{personalInfo.role}</h3>
                    <p className="summary">{personalInfo.summary}</p>

                    <div className="hero-actions">
                        <a href="#contact" className="btn">Get in Touch</a>
                        <a href="#experience" className="btn btn-outline">View Work</a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-image"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="img-wrapper">
                        {/* Using a placeholder text if image fails to load or acts as fallback */}
                        {personalInfo.profileImage ? (
                            <img src={personalInfo.profileImage} alt={personalInfo.name} />
                        ) : (
                            <div className="placeholder-img">
                                {personalInfo.name.split(' ').map(n => n[0]).join('')}
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
