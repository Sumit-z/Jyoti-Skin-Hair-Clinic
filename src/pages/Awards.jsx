import React from 'react';
import { motion } from 'framer-motion';
import { Award, Star, ExternalLink } from 'lucide-react';
import { useData } from '../context/DataContext';
import Layout from '../layouts/Layout';

const Awards = () => {
    const { awards } = useData();

    return (
        <Layout>
            <section className="pt-32 pb-20 md:pt-48 md:pb-20 bg-primary text-white">
                <div className="max-container px-4 md:px-0 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Our Achievements
                    </motion.h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                        Recognized for our dedication to dermatological excellence and patient-centric care.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-container px-4 md:px-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {awards.map((award, index) => (
                            <motion.div
                                key={award.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <div className="relative mb-6 overflow-hidden rounded-3xl aspect-video">
                                    <img
                                        src={award.image}
                                        alt={award.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center text-secondary shadow-lg">
                                        <Award size={24} />
                                    </div>
                                </div>
                                <div className="text-center md:text-left">
                                    <span className="text-sm font-bold text-secondary uppercase tracking-widest">{award.year}</span>
                                    <h3 className="text-2xl font-bold text-primary mt-2 mb-4">{award.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {award.description}
                                    </p>
                                    <button className="mt-6 flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all group-hover:text-secondary">
                                        Learn More <ExternalLink size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Badges */}
            <section className="py-20 bg-medical-gray">
                <div className="max-container px-4 md:px-0 text-center">
                    <h2 className="text-3xl font-bold text-primary mb-12">Certified Excellence</h2>
                    <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        <img src="https://upload.wikimedia.org/wikipedia/en/thumb/5/52/NABH_Logo.png/220px-NABH_Logo.png" alt="NABH" className="h-16 w-auto" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/Joint_Commission_International_%28JCI%29_logo.png" alt="JCI" className="h-16 w-auto" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/ISO_9001-2015_%28Seal%29.svg/1200px-ISO_9001-2015_%28Seal%29.svg.png" alt="ISO" className="h-16 w-auto" />
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Awards;
