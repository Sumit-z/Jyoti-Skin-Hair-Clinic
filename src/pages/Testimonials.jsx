import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Heart } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import Layout from '../layouts/Layout';

const Testimonials = () => {
    const { testimonials } = useData();
    const approvedTestimonials = testimonials.filter(t => t.approved);

    return (
        <Layout>
            <div className="pt-32 pb-20 md:pt-40 bg-medical-gray">
                <div className="max-container px-4">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-blue-50 text-primary rounded-full text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2 mx-auto w-fit">
                            <Heart size={14} className="fill-primary" /> Patient Love
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-medical-text mb-6">Success <span className="text-primary">Stories</span></h1>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">Hear directly from hundreds of patients who trusted Jyoti Clinic for their skin and hair transformation journey.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {approvedTestimonials.map((test, i) => (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                key={test.id}
                                className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-500 relative group"
                            >
                                <Quote className="absolute top-8 right-8 text-primary opacity-5 group-hover:opacity-10 transition-opacity" size={60} />

                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/10">
                                        <img src={test.photo} alt={test.patientName} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 leading-none mb-1">{test.patientName}</h3>
                                        <p className="text-xs font-bold text-secondary uppercase tracking-widest">{test.treatmentType}</p>
                                    </div>
                                </div>

                                <div className="flex gap-1 mb-6">
                                    {[...Array(5)].map((_, j) => (
                                        <Star key={j} size={16} className={j < test.rating ? 'text-secondary fill-secondary' : 'text-gray-200'} />
                                    ))}
                                </div>

                                <p className="text-gray-600 leading-relaxed italic relative z-10">"{test.review}"</p>

                                <div className="mt-8 pt-6 border-t border-gray-50 flex justify-between items-center">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{test.date}</span>
                                    <div className="flex items-center gap-1 text-primary text-[10px] font-bold">
                                        <Check size={12} className="text-green-500" /> Verified Patient
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-20 bg-primary rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
                        <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                        <h2 className="text-3xl font-bold mb-4 relative z-10">Ready for your own transformation?</h2>
                        <p className="text-white/70 mb-8 max-w-xl mx-auto text-lg">Join 5000+ happy patients who have achieved their best skin and hair at Jyoti Clinic.</p>
                        <Link to="/book-appointment">
                            <Button variant="secondary" className="px-12 py-4 uppercase tracking-widest text-sm font-bold shadow-2xl">Book Your Consultation</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

const Check = ({ size, className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

export default Testimonials;
