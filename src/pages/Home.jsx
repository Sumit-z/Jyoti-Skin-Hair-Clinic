import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    CheckCircle2,
    Award,
    Stethoscope,
    Users,
    Plus,
    Zap,
    Target,
    ShieldCheck,
    Calendar,
    MessageCircle,
    PhoneCall,
    Droplets,
    Scissors,
    Sparkles,
    Search,
    MessageSquare,
    ChevronRight,
    Headset,
    Star,
    MapPin,
    Clock,
    Phone,
    Share2,
    Mail,
    Send,
    Quote,
    Heart,
    Linkedin,
    Tag
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import Layout from '../layouts/Layout';
import Button from '../components/Button';

const Home = () => {
    const { services, clinicSettings, doctors, testimonials } = useData();

    const fadeIn = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: "easeOut" }
    };

    const serviceHighlights = [
        { title: 'Skin Care Treatments', icon: Droplets, color: 'bg-[#08aeb0]', desc: 'Acne treatment, pigmentation correction, anti-aging therapies, chemical peels, laser treatments.' },
        { title: 'Hair Restoration', icon: Scissors, color: 'bg-orange-500', desc: 'Hair loss treatment, PRP therapy, hair transplant, scalp treatments, dandruff solutions.' },
        { title: 'Cosmetic Procedures', icon: Sparkles, color: 'bg-emerald-500', desc: 'Laser treatments, botox, fillers, scar reduction, skin tightening, and advanced aesthetic procedures.' },
        { title: 'Scalp Treatments', icon: Zap, color: 'bg-[#08aeb0]', desc: 'Specialized scalp care, seborrheic dermatitis treatment, psoriasis management.' },
        { title: 'Medical Dermatology', icon: Stethoscope, color: 'bg-rose-500', desc: 'Eczema treatment, rosacea care, vitiligo management, mole removal, and comprehensive diagnostics.' },
        { title: 'Consultation & Assessment', icon: Search, color: 'bg-cyan-500', desc: 'Comprehensive skin and hair analysis, personalized treatment planning.' },
    ];

    const whyChooseUs = [
        { title: "Board-Certified Specialists", icon: Users, desc: "Our MD-qualified dermatologists and trichologists bring decades of combined expertise." },
        { title: "Advanced Medical Technology", icon: Zap, desc: "State-of-the-art equipment and cutting-edge treatment protocols backed by research." },
        { title: "Personalized Treatment Plans", icon: Target, desc: "Every patient receives a customized care plan based on comprehensive assessment." },
        { title: "Proven Track Record", icon: Award, desc: "Over 2,500 successful procedures with 98% patient satisfaction rate." },
        { title: "Safe & Hygienic Environment", icon: ShieldCheck, desc: "Strict sterilization protocols, international safety standards, and comfortable facilities." },
    ];

    const steps = [
        { number: 1, title: "Initial Consultation", desc: "Comprehensive assessment with our specialists to understand your concerns and medical history." },
        { number: 2, title: "Diagnostic Testing", desc: "Advanced diagnostics and scalp/skin analysis to identify root causes and optimal solutions." },
        { number: 3, title: "Customized Treatment Plan", desc: "Personalized protocol designed specifically for your condition, lifestyle, and goals." },
    ];

    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#009698]">
                <div className="max-container flex flex-col md:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="w-full md:w-1/2 relative z-10"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold mb-6 border border-green-100">
                            <Award size={14} />
                            <span>Certified Dermatology & Trichology Specialists</span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                            Get Radiant Skin & <br />
                            <span className="text-white">Healthy Hair</span> Without <br />
                            Trial & Error
                        </h1>
                        <p className="text-white/80 text-lg mb-8 max-w-lg leading-relaxed">
                            Expert dermatology and trichology care with proven medical treatments. Board-certified doctors, personalized treatment plans, and 2500+ successful procedures.
                        </p>

                        <div className="grid grid-cols-2 gap-y-4 mb-10">
                            {[
                                { t: "Board-Certified Experts", s: "MD qualified specialists" },
                                { t: "Advanced Treatments", s: "Latest medical technology" },
                                { t: "Personalized Care", s: "Custom treatment plans" },
                                { t: "Proven Results", s: "2500+ procedures done" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <CheckCircle2 className="text-green-400 mt-1 shrink-0" size={18} />
                                    <div>
                                        <p className="font-bold text-sm text-white">{item.t}</p>
                                        <p className="text-xs text-white/50">{item.s}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-4 items-center">
                            <a href="#booking">
                                <Button className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-3 rounded-lg flex items-center gap-2 shadow-sm font-medium border border-gray-200">
                                    <Calendar size={18} /> Book Your Consultation
                                </Button>
                            </a>
                            <a href="#services">
                                <Button variant="outline" className="bg-transparent border-2 border-teal-400 text-white px-8 py-3 rounded-lg flex items-center gap-2 hover:bg-teal-400/10 font-medium">
                                    Explore Services <ArrowRight size={18} />
                                </Button>
                            </a>
                        </div>
                        <p className="mt-6 text-xs text-white/50 flex items-center gap-2">
                            <ShieldCheck size={14} className="text-white" /> Free consultation • No obligation • Same-day appointments available
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full md:w-1/2 relative"
                    >
                        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
                            <img
                                src="/hero-banner.jpg"
                                alt="Skin Care Treatment"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Decorative floating elements */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#08aeb0]/5 rounded-full blur-3xl -z-10"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#08aeb0]/10 rounded-full blur-3xl -z-10"></div>
                    </motion.div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="py-24 bg-medical-gray">
                <div className="max-container px-4 md:px-0">
                    <div className="text-center mb-16">
                        <motion.h2 {...fadeIn} className="text-4xl md:text-5xl font-black text-medical-text mb-4">
                            Our Specialized <span className="text-[#08aeb0]">Treatments</span>
                        </motion.h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Comprehensive dermatological and trichological solutions tailored to your unique needs
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.slice(0, 6).map((service, i) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ scale: 1.05, y: -10 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group cursor-pointer"
                            >
                                <div className="h-56 overflow-hidden relative">
                                    <img
                                        src={service.image}
                                        alt={service.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-white/90 backdrop-blur-sm text-[#08aeb0] px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                            {service.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold text-[#08aeb0] mb-3">{service.name}</h3>
                                    <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                                        {service.description}
                                    </p>
                                    <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                                        <div className="flex flex-col">
                                            <span className="text-sm text-gray-400 uppercase tracking-wider font-bold">Price Range</span>
                                            <span className="text-xl font-bold text-[#08aeb0]">₹{service.price}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                                            <Clock size={16} />
                                            <span>{service.duration} mins</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Doctors Section */}
            <section id="doctors" className="py-24 bg-white">
                <div className="max-container px-4 md:px-0">
                    <div className="text-center mb-16">
                        <motion.h2 {...fadeIn} className="text-4xl md:text-5xl font-black text-medical-text mb-4">
                            Meet Our <span className="text-[#08aeb0]">Experts</span>
                        </motion.h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Our team of highly qualified and experienced dermatologists is dedicated to providing you with the highest standard of care
                        </p>
                    </div>

                    <div className="space-y-24">
                        {doctors.map((doctor, index) => (
                            <motion.div
                                key={doctor.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
                            >
                                {/* Image side */}
                                <div className="w-full md:w-1/2">
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 0.3 }}
                                        className="relative group cursor-pointer"
                                    >
                                        <div className="absolute -inset-4 bg-[#08aeb0]/10 rounded-[2rem] -z-10 group-hover:scale-105 transition-transform duration-500"></div>
                                        <img
                                            src={doctor.photo}
                                            alt={doctor.name}
                                            className="w-full aspect-[4/5] object-cover rounded-3xl shadow-2xl"
                                        />
                                        <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm font-bold text-[#08aeb0] uppercase italic">{doctor.specialization}</span>
                                                <div className="flex items-center gap-1 text-[#08aeb0]">
                                                    <Star size={16} className="fill-[#08aeb0]" />
                                                    <span className="font-bold">4.9</span>
                                                </div>
                                            </div>
                                            <h3 className="text-2xl font-bold text-[#08aeb0]">{doctor.name}</h3>
                                        </div>
                                    </motion.div>
                                </div>

                                {/* Content side */}
                                <div className="w-full md:w-1/2">
                                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-[#08aeb0] rounded-full text-sm font-bold mb-6">
                                        <Award size={18} />
                                        <span>{doctor.experience}+ Years of Experience</span>
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{doctor.qualification}</h2>
                                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                        {doctor.bio}
                                    </p>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                                        <div>
                                            <h4 className="font-bold text-[#08aeb0] mb-4 flex items-center gap-2">
                                                <CheckCircle2 size={20} className="text-[#08aeb0]" />
                                                Expertise
                                            </h4>
                                            <ul className="space-y-2 text-gray-600">
                                                {doctor.certifications.map((cert, i) => (
                                                    <li key={i} className="flex items-center gap-2 text-sm">
                                                        <div className="w-1.5 h-1.5 bg-[#08aeb0] rounded-full"></div>
                                                        {cert}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[#08aeb0] mb-4 flex items-center gap-2">
                                                <Calendar size={20} className="text-[#08aeb0]" />
                                                Availability
                                            </h4>
                                            <ul className="space-y-2 text-gray-600">
                                                {doctor.availability.map((av, i) => (
                                                    <li key={i} className="flex items-center gap-2 text-sm">
                                                        <span className="capitalize w-24 font-medium">{av.day}:</span>
                                                        <span>{av.time}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="py-24 bg-medical-gray">
                <div className="max-container px-4 md:px-0">
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-2 bg-blue-50 text-[#08aeb0] rounded-full text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2 mx-auto w-fit">
                            <Heart size={14} className="fill-[#08aeb0]" /> Patient Love
                        </span>
                        <h2 className="text-4xl md:text-6xl font-black text-medical-text mb-6">
                            Success <span className="text-[#08aeb0]">Stories</span>
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                            Hear directly from hundreds of patients who trusted Jyoti Clinic for their skin and hair transformation journey
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.filter(t => t.approved).map((test, i) => (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ scale: 1.05, y: -10 }}
                                key={test.id}
                                className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 relative group cursor-pointer"
                            >
                                <Quote className="absolute top-8 right-8 text-[#08aeb0] opacity-5 group-hover:opacity-10 transition-opacity" size={60} />

                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#08aeb0]/10">
                                        <img src={test.photo} alt={test.patientName} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 leading-none mb-1">{test.patientName}</h3>
                                        <p className="text-xs font-bold text-[#08aeb0] uppercase tracking-widest">{test.treatmentType}</p>
                                    </div>
                                </div>

                                <div className="flex gap-1 mb-6">
                                    {[...Array(5)].map((_, j) => (
                                        <Star key={j} size={16} className={j < test.rating ? 'text-[#08aeb0] fill-[#08aeb0]' : 'text-gray-200'} />
                                    ))}
                                </div>

                                <p className="text-gray-600 leading-relaxed italic relative z-10">"{test.review}"</p>

                                <div className="mt-8 pt-6 border-t border-gray-50 flex justify-between items-center">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{test.date}</span>
                                    <div className="flex items-center gap-1 text-[#08aeb0] text-[10px] font-bold">
                                        <CheckCircle2 size={12} className="text-green-500" /> Verified Patient
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact & Location Section */}
            <section id="contact" className="py-24 bg-white">
                <div className="max-container px-4 md:px-0">
                    <div className="text-center mb-16">
                        <motion.h2 {...fadeIn} className="text-4xl md:text-5xl font-black text-medical-text mb-4">
                            Get In <span className="text-[#08aeb0]">Touch</span>
                        </motion.h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Have questions? We're here to help you on your journey to healthy skin and hair
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
                        {/* Contact Info */}
                        <div className="lg:col-span-1 space-y-8">
                            {[
                                { icon: Phone, title: 'Call Us', detail: clinicSettings.phone, color: 'bg-[#08aeb0]/10 text-[#08aeb0]' },
                                { icon: Mail, title: 'Email Us', detail: clinicSettings.email, color: 'bg-amber-100 text-amber-600' },
                                { icon: MapPin, title: 'Visit Us', detail: 'Prem Nagar, Sitapur', color: 'bg-green-100 text-green-600' },
                            ].map((opt, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ scale: 1.05 }}
                                    className="flex items-center gap-6 p-6 border-2 border-gray-100 rounded-2xl hover:border-[#08aeb0] transition-all cursor-pointer"
                                >
                                    <div className={`w-14 h-14 rounded-full flex items-center justify-center ${opt.color}`}>
                                        <opt.icon size={28} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">{opt.title}</h4>
                                        <p className="text-lg font-bold text-[#08aeb0]">{opt.detail}</p>
                                    </div>
                                </motion.div>
                            ))}

                            <div className="bg-medical-gray p-8 rounded-3xl">
                                <h4 className="text-xl font-bold text-[#08aeb0] mb-6 flex items-center gap-2">
                                    <Clock size={20} className="text-[#08aeb0]" />
                                    Opening Hours
                                </h4>
                                <div className="space-y-3">
                                    {Object.entries(clinicSettings.hours).map(([day, hrs]) => (
                                        <div key={day} className="flex justify-between text-sm">
                                            <span className="capitalize font-medium text-gray-600">{day}</span>
                                            <span className="font-bold text-[#08aeb0]">{hrs.open} - {hrs.close}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 md:p-12">
                                <h3 className="text-2xl font-bold text-[#08aeb0] mb-8 flex items-center gap-2">
                                    <MessageSquare size={24} className="text-[#08aeb0]" />
                                    Send us a Message
                                </h3>
                                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Your Name</label>
                                        <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700">Phone Number</label>
                                        <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none" placeholder="+91 9876543210" />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-bold text-gray-700">Email Address</label>
                                        <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none" placeholder="john@example.com" />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-bold text-gray-700">Subject</label>
                                        <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none">
                                            <option>General Inquiry</option>
                                            <option>Appointment Issue</option>
                                            <option>Treatment Information</option>
                                            <option>Feedback</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-bold text-gray-700">Message</label>
                                        <textarea rows="5" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none" placeholder="Type your message here..."></textarea>
                                    </div>
                                    <div className="md:col-span-2">
                                        <Button className="w-full py-4 text-lg flex items-center justify-center gap-2 bg-[#08aeb0] hover:bg-[#07999b] text-white">
                                            Send Message <Send size={20} />
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="h-[500px] w-full bg-gray-200 relative rounded-3xl overflow-hidden">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3523.5855029311226!2d80.6698668!3d27.5684714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3998f796dcd37c89%3A0xc3f928e08d6c703d!2sJyoti%20Skin%20%26%20Hair%20Clinic!5e0!3m2!1sen!2sin!4v1707141071071!5m2!1sen!2sin"
                            className="w-full h-full grayscale contrast-125 border-none"
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Clinic Location"
                        ></iframe>
                        <div className="absolute top-8 left-8 bg-[#08aeb0] text-white p-6 rounded-2xl shadow-2xl max-w-sm hidden md:block">
                            <h4 className="font-bold text-xl mb-2">Our Location</h4>
                            <p className="text-white/90 text-sm">{clinicSettings.address}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Booking Section */}
            <section id="booking" className="py-24 bg-medical-gray">
                <div className="max-container px-4 md:px-0">
                    <div className="text-center mb-16">
                        <motion.h2 {...fadeIn} className="text-4xl md:text-5xl font-black text-medical-text mb-4">
                            Book Your <span className="text-[#08aeb0]">Appointment</span>
                        </motion.h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Take the first step towards healthier skin and hair. Schedule your consultation today
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-8 md:p-12">
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Full Name *</label>
                                <input type="text" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none" placeholder="Your full name" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Phone Number *</label>
                                <input type="tel" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none" placeholder="+91 9876543210" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-bold text-gray-700">Email Address</label>
                                <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none" placeholder="your@email.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Preferred Date *</label>
                                <input type="date" required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Preferred Time *</label>
                                <select required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none">
                                    <option value="">Select time</option>
                                    <option>09:00 AM - 10:00 AM</option>
                                    <option>10:00 AM - 11:00 AM</option>
                                    <option>11:00 AM - 12:00 PM</option>
                                    <option>02:00 PM - 03:00 PM</option>
                                    <option>03:00 PM - 04:00 PM</option>
                                    <option>04:00 PM - 05:00 PM</option>
                                </select>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-bold text-gray-700">Treatment Type *</label>
                                <select required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none">
                                    <option value="">Select treatment</option>
                                    <option>Skin Care</option>
                                    <option>Hair Care</option>
                                    <option>Cosmetic Procedure</option>
                                    <option>General Consultation</option>
                                </select>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-bold text-gray-700">Additional Notes</label>
                                <textarea rows="4" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#08aeb0]/20 outline-none" placeholder="Tell us about your concerns..."></textarea>
                            </div>
                            <div className="md:col-span-2">
                                <Button type="submit" className="w-full py-4 text-lg flex items-center justify-center gap-2 bg-[#08aeb0] hover:bg-[#07999b] text-white">
                                    <Calendar size={22} /> Confirm Appointment
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* Why Choose us Section */}
            <section className="py-24 bg-[#08aeb0]/5">
                <div className="max-container flex flex-col lg:flex-row items-center gap-20">
                    <div className="w-full lg:w-1/2 relative">
                        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                                alt="Clinic Interior"
                                className="w-full aspect-[4/3] object-cover"
                            />
                            {/* Overlay Card */}
                            <div className="absolute bottom-10 right-10 bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center">
                                <div className="text-4xl font-black text-secondary">15+</div>
                                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Years of Excellence</div>
                            </div>
                        </div>
                        <div className="absolute -z-10 bg-[#08aeb0]/5 w-64 h-64 rounded-full blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                    </div>

                    <div className="w-full lg:w-1/2 space-y-8">
                        {whyChooseUs.map((item, i) => (
                            <motion.div
                                key={i}
                                {...fadeIn}
                                transition={{ delay: i * 0.1 }}
                                className="flex gap-6 items-start"
                            >
                                <div className="w-12 h-12 rounded-xl bg-cyan-500 text-white flex items-center justify-center shrink-0">
                                    <item.icon size={24} />
                                </div>
                                <div className="space-y-1">
                                    <h4 className="text-lg font-bold text-[#1E293B]">{item.title}</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed max-w-lg">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                        <div className="pt-6">
                            <Link to="/doctors">
                                <Button className="bg-[#08aeb0] hover:bg-[#07999b] text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2">
                                    Meet Our Doctors <ArrowRight size={18} />
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Treatment Process */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="max-container">
                    <div className="flex flex-col lg:flex-row gap-20">
                        <div className="w-full lg:w-1/2">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#08aeb0]/10 text-[#08aeb0] rounded-full text-xs font-bold mb-6 border border-[#08aeb0]/20">
                                <Zap size={14} className="fill-[#08aeb0]" />
                                <span>Treatment Process</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-[#1E293B] mb-8 leading-tight">
                                Your Journey to Beautiful <br /> Skin & Hair
                            </h2>
                            <p className="text-gray-400 text-lg mb-12 max-w-lg">
                                Experience a seamless, patient-first approach designed to deliver visible results with minimal discomfort and maximum care.
                            </p>

                            <div className="space-y-12 relative">
                                <div className="absolute left-[23px] top-4 bottom-4 w-0.5 bg-gray-50 -z-10"></div>
                                {steps.map((step, i) => (
                                    <motion.div
                                        key={i}
                                        {...fadeIn}
                                        className="flex gap-8 items-start relative bg-white"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-[#08aeb0] text-white flex items-center justify-center font-black shrink-0 shadow-lg shadow-[#08aeb0]/20 z-10">
                                            {step.number}
                                        </div>
                                        <div className="space-y-2">
                                            <h4 className="text-xl font-bold text-[#1E293B]">{step.title}</h4>
                                            <p className="text-gray-400 text-sm leading-relaxed max-w-md">{step.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="w-full lg:w-1/2">
                            <div className="grid grid-cols-2 gap-4 h-full">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    className="rounded-3xl overflow-hidden shadow-xl"
                                >
                                    <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400" alt="Process 1" className="w-full h-full object-cover" />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="rounded-3xl overflow-hidden shadow-xl"
                                >
                                    <img src="https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=400" alt="Process 2" className="w-full h-full object-cover" />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    className="rounded-3xl overflow-hidden shadow-xl"
                                >
                                    <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=400" alt="Process 3" className="w-full h-full object-cover" />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="rounded-3xl overflow-hidden shadow-xl"
                                >
                                    <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400" alt="Process 4" className="w-full h-full object-cover" />
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Transform CTA Section */}
            <section className="py-24 max-container px-4 md:px-0">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="relative bg-[#0F172A] rounded-[3rem] overflow-hidden p-12 md:p-24 text-center"
                >
                    {/* Background decoration */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center -z-0 opacity-10 pointer-events-none">
                        <div className="w-[800px] h-[800px] bg-[#08aeb0]/10 rounded-full blur-[150px]"></div>
                    </div>

                    <div className="relative z-10 space-y-10">
                        <div className="w-16 h-16 bg-[#08aeb0]/10 text-[#08aeb0] rounded-2xl flex items-center justify-center mx-auto border border-[#08aeb0]/20 scale-125 mb-10">
                            <Calendar size={32} />
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                            Ready to Transform <br /> Your Skin & Hair?
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                            Book your consultation today and take the first step towards healthier, more beautiful skin and hair with expert medical guidance.
                        </p>

                        <div className="flex flex-col md:flex-row gap-8 justify-center items-center py-6">
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-blue-400">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm">Same-Day Appointments</p>
                                    <p className="text-gray-500 text-xs text-center md:text-left">Available for urgent cases</p>
                                </div>
                            </div>
                            <div className="w-px h-12 bg-white/10 hidden md:block"></div>
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-green-400">
                                    <Droplets size={24} />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm">Free Consultation</p>
                                    <p className="text-gray-500 text-xs text-center md:text-left">No obligation required</p>
                                </div>
                            </div>
                            <div className="w-px h-12 bg-white/10 hidden md:block"></div>
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-emerald-400">
                                    <Headset size={24} />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm">Instant WhatsApp Support</p>
                                    <p className="text-gray-500 text-xs text-center md:text-left">Quick answers to your queries</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                            <Link to="/book-appointment">
                                <Button className="bg-white text-medical-dark hover:bg-gray-100 px-10 py-5 rounded-2xl font-black text-lg flex items-center gap-2 shadow-2xl shadow-white/5">
                                    <Calendar size={22} /> Book My Consultation
                                </Button>
                            </Link>
                            <a
                                href={`https://wa.me/${clinicSettings.whatsapp.replace('+', '')}`}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Button className="bg-[#25D366] hover:bg-[#128C7E] text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center gap-2">
                                    <MessageCircle size={22} className="fill-white" /> Chat on WhatsApp
                                </Button>
                            </a>
                        </div>

                        <p className="pt-8 text-xs text-gray-500 flex items-center justify-center gap-2 uppercase tracking-widest font-bold">
                            <Circle className="fill-green-500 text-green-500" size={8} /> Join 2,500+ satisfied patients who trust us with their skin and hair care
                        </p>
                    </div>
                </motion.div>
            </section>

            {/* Sticky WhatsApp Floating */}
            <a
                href={`https://wa.me/${clinicSettings.whatsapp.replace('+', '')}`}
                target="_blank"
                rel="noreferrer"
                className="fixed bottom-10 right-10 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
            >
                <div className="relative">
                    <MessageCircle size={32} className="fill-current" />
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-white border-2 border-[#25D366]"></span>
                    </span>
                </div>
            </a>
        </Layout >
    );
};

const Circle = ({ className, size }) => (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
    </svg>
)

export default Home;
