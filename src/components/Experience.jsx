import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
    const { experience } = portfolioData;

    return (
        <section id="experience" className="section experience-section">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Professional Experience
                </motion.h2>

                <div className="experience-list">
                    {experience.map((job, index) => (
                        <motion.div
                            key={index}
                            className="job-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="job-header">
                                <div>
                                    <h3 className="job-role">{job.role}</h3>
                                    <div className="job-company">
                                        <Briefcase size={16} />
                                        <span>{job.company}</span>
                                    </div>
                                </div>
                                <div className="job-meta">
                                    <div className="job-date">
                                        <Calendar size={16} />
                                        <span>{job.date}</span>
                                    </div>
                                    <div className="job-location">
                                        <MapPin size={16} />
                                        <span>{job.location}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="job-products">
                                <strong>Key Products:</strong> {job.products}
                            </div>

                            <ul className="job-achievements">
                                {job.achievements.map((achievement, i) => (
                                    <li key={i}>{achievement}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
