import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Calendar, Star, Linkedin, Mail } from 'lucide-react';
import { useData } from '../context/DataContext';
import Layout from '../layouts/Layout';
import Button from '../components/Button';

const Doctors = () => {
    const { doctors, clinicSettings } = useData();

    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 }
    };

    return (
        <Layout>
            <section className="pt-32 pb-20 md:pt-48 md:pb-20 bg-primary text-white">
                <div className="max-container px-4 md:px-0 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Meet Our Experts
                    </motion.h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                        Our team of highly qualified and experienced dermatologists is dedicated to providing you with the highest standard of care.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-container px-4 md:px-0">
                    <div className="space-y-24">
                        {doctors.map((doctor, index) => (
                            <div key={doctor.id} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
                                {/* Image side */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    className="w-full md:w-1/2"
                                >
                                    <div className="relative group">
                                        <div className="absolute -inset-4 bg-primary/10 rounded-[2rem] -z-10 group-hover:scale-105 transition-transform duration-500"></div>
                                        <img
                                            src={doctor.photo}
                                            alt={doctor.name}
                                            className="w-full aspect-[4/5] object-cover rounded-3xl shadow-2xl"
                                        />
                                        <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm font-bold text-secondary uppercase italic">{doctor.specialization}</span>
                                                <div className="flex items-center gap-1 text-primary">
                                                    <Star size={16} className="fill-primary" />
                                                    <span className="font-bold">4.9</span>
                                                </div>
                                            </div>
                                            <h3 className="text-2xl font-bold text-primary">{doctor.name}</h3>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Content side */}
                                <motion.div
                                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="w-full md:w-1/2"
                                >
                                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-primary rounded-full text-sm font-bold mb-6">
                                        <Award size={18} />
                                        <span>{doctor.experience}+ Years of Experience</span>
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{doctor.qualification}</h2>
                                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                        {doctor.bio}
                                    </p>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                                        <div>
                                            <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                                                <CheckCircle2 size={20} className="text-secondary" />
                                                Expertise
                                            </h4>
                                            <ul className="space-y-2 text-gray-600">
                                                {doctor.certifications.map((cert, i) => (
                                                    <li key={i} className="flex items-center gap-2 text-sm">
                                                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                                        {cert}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                                                <Calendar size={20} className="text-secondary" />
                                                Availability
                                            </h4>
                                            <ul className="space-y-2 text-gray-600">
                                                {doctor.availability.map((av, i) => (
                                                    <li key={i} className="flex items-center gap-2 text-sm">
                                                        <span className="capitalize w-20 font-medium">{av.day}:</span>
                                                        <span>{av.slots[0]} - {av.slots[av.slots.length - 1]}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <Button variant="secondary" className="px-8 flex items-center gap-2">
                                            Book Consultation <Calendar size={18} />
                                        </Button>
                                        <div className="flex gap-2">
                                            <a href="#" className="p-3 bg-gray-100 rounded-lg text-gray-600 hover:bg-primary hover:text-white transition-all">
                                                <Linkedin size={20} />
                                            </a>
                                            <a href="#" className="p-3 bg-gray-100 rounded-lg text-gray-600 hover:bg-primary hover:text-white transition-all">
                                                <Mail size={20} />
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-medical-gray">
                <div className="max-container px-4 md:px-0">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">2500+</div>
                            <div className="text-gray-500 uppercase tracking-wider text-sm font-medium">Procedures Done</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">99%</div>
                            <div className="text-gray-500 uppercase tracking-wider text-sm font-medium">Success Rate</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">15k+</div>
                            <div className="text-gray-500 uppercase tracking-wider text-sm font-medium">Happy Patients</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">12+</div>
                            <div className="text-gray-500 uppercase tracking-wider text-sm font-medium">Global Awards</div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Doctors;
