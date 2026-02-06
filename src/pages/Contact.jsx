import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send } from 'lucide-react';
import { useData } from '../context/DataContext';
import Layout from '../layouts/Layout';
import Button from '../components/Button';

const Contact = () => {
    const { clinicSettings } = useData();

    const contactOptions = [
        { icon: Phone, title: 'Call Us', detail: clinicSettings.phone, color: 'bg-blue-100 text-blue-600' },
        { icon: Mail, title: 'Email Us', detail: clinicSettings.email, color: 'bg-amber-100 text-amber-600' },
        { icon: MapPin, title: 'Visit Us', detail: 'Prem Nagar, Sitapur', color: 'bg-green-100 text-green-600' },
    ];

    return (
        <Layout>
            <section className="pt-32 pb-20 md:pt-48 md:pb-20 bg-primary text-white">
                <div className="max-container px-4 md:px-0 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Get In Touch
                    </motion.h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                        Have questions? We're here to help you on your journey to healthy skin and hair.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-container px-4 md:px-0">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Contact Info */}
                        <div className="lg:col-span-1 space-y-8">
                            {contactOptions.map((opt, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-6 p-6 border-2 border-gray-100 rounded-2xl"
                                >
                                    <div className={`w-14 h-14 rounded-full flex items-center justify-center ${opt.color}`}>
                                        <opt.icon size={28} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">{opt.title}</h4>
                                        <p className="text-lg font-bold text-primary">{opt.detail}</p>
                                    </div>
                                </motion.div>
                            ))}

                            <div className="bg-medical-gray p-8 rounded-3xl">
                                <h4 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                                    <Clock size={20} className="text-secondary" />
                                    Opening Hours
                                </h4>
                                <div className="space-y-3">
                                    {Object.entries(clinicSettings.hours).map(([day, hrs]) => (
                                        <div key={day} className="flex justify-between text-sm">
                                            <span className="capitalize font-medium text-gray-600">{day}</span>
                                            <span className="font-bold text-primary">{hrs.open} - {hrs.close}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 md:p-12">
                                <h3 className="text-2xl font-bold text-primary mb-8 flex items-center gap-2">
                                    <MessageSquare size={24} className="text-secondary" />
                                    Send us a Message
                                </h3>
                                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Your Name</label>
                                        <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Phone Number</label>
                                        <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" placeholder="+91 9876543210" />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-bold text-gray-700">Email Address</label>
                                        <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" placeholder="john@example.com" />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-bold text-gray-700">Subject</label>
                                        <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none">
                                            <option>General Inquiry</option>
                                            <option>Appointment Issue</option>
                                            <option>Treatment Information</option>
                                            <option>Feedback</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-bold text-gray-700">Message</label>
                                        <textarea rows="5" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Type your message here..."></textarea>
                                    </div>
                                    <div className="md:col-span-2">
                                        <Button variant="primary" className="w-full py-4 text-lg flex items-center justify-center gap-2">
                                            Send Message <Send size={20} />
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="h-[500px] w-full bg-gray-200 relative">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3523.5855029311226!2d80.6698668!3d27.5684714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3998f796dcd37c89%3A0xc3f928e08d6c703d!2sJyoti%20Skin%20%26%20Hair%20Clinic!5e0!3m2!1sen!2sin!4v1707141071071!5m2!1sen!2sin"
                    className="w-full h-full grayscale contrast-125 border-none"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Clinic Location"
                ></iframe>
                <div className="absolute top-8 left-8 bg-primary text-white p-6 rounded-2xl shadow-2xl max-w-sm hidden md:block">
                    <h4 className="font-bold text-xl mb-2">Our Location</h4>
                    <p className="text-blue-100 text-sm">{clinicSettings.address}</p>
                </div>
            </section>
        </Layout>
    );
};

export default Contact;
