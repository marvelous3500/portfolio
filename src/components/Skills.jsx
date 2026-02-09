import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { CheckCircle2 } from 'lucide-react';

const Skills = () => {
    const { skills } = portfolioData;
    const categories = Object.keys(skills);

    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Core Skills
                </motion.h2>

                <div className="skills-grid">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category}
                            className="skill-card"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <h3 className="skill-category">{category}</h3>
                            <ul className="skill-list">
                                {skills[category].map((skill, i) => (
                                    <li key={i}>
                                        <CheckCircle2 size={14} className="text-gold" />
                                        <span>{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
