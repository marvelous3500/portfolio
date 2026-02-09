import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const About = () => {
    const { personalInfo } = portfolioData;

    return (
        <section id="about" className="section about-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="about-content"
                >
                    <h2 className="section-title">About Me</h2>
                    <div className="about-text">
                        <p>
                            I am an {personalInfo.summary}
                        </p>
                        <p style={{ marginTop: '1rem' }}>
                            With a strong foundation in both backend and frontend technologies, I specialize in building robust banking systems and seamless user experiences.
                            I am passionate about leveraging modern technology to solve complex financial challenges.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
