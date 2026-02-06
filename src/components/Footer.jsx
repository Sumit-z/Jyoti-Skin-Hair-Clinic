import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin, ChevronRight } from 'lucide-react';
import { useData } from '../context/DataContext';
import Logo from './Logo';

const Footer = () => {
    const { clinicSettings } = useData();

    return (
        <footer className="bg-[#08aeb0] text-white pt-20 pb-10">
            <div className="max-container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Clinic Brand */}
                    <div className="space-y-6">
                        <Link to="/" className="inline-block p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                            <Logo className="h-12" />
                        </Link>
                        <p className="text-white/80 text-sm leading-relaxed max-w-xs">
                            Your trusted partner for expert dermatology and trichology care. Board-certified specialists delivering proven results.
                        </p>
                        <div className="flex space-x-3">
                            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 hover:bg-[#08aeb0] transition-all duration-300">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-extrabold mb-8 tracking-tight">Quick Links</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'Services', path: '#services' },
                                { name: 'Doctors', path: '#doctors' },
                                { name: 'Testimonials', path: '#testimonials' },
                                { name: 'Contact and Location', path: '#contact' },
                                { name: 'Book Appointment', path: '#booking' },
                            ].map((link) => (
                                <li key={link.name}>
                                    {link.path.startsWith('#') ? (
                                        <a
                                            href={link.path}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                document.querySelector(link.path)?.scrollIntoView({ behavior: 'smooth' });
                                            }}
                                            className="text-white/80 hover:text-white transition-all flex items-center group font-medium"
                                        >
                                            <ChevronRight size={14} className="mr-2 text-white/50 group-hover:translate-x-1 transition-transform" />
                                            {link.name}
                                        </a>
                                    ) : (
                                        <Link to={link.path} className="text-white/80 hover:text-white transition-all flex items-center group font-medium">
                                            <ChevronRight size={14} className="mr-2 text-white/50 group-hover:translate-x-1 transition-transform" />
                                            {link.name}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Our Services */}
                    <div>
                        <h4 className="text-xl font-extrabold mb-8 tracking-tight">Our Services</h4>
                        <ul className="space-y-4">
                            {[
                                'Skin Care Treatments',
                                'Hair Restoration',
                                'Cosmetic Procedures',
                                'Scalp Treatments',
                                'Medical Dermatology',
                                'Book Appointment'
                            ].map((service) => (
                                <li key={service}>
                                    <a
                                        href="#services"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="text-white hover:text-white/80 transition-all flex items-center group font-medium"
                                    >
                                        <ChevronRight size={14} className="mr-2 text-white/50 group-hover:translate-x-1 transition-transform" />
                                        {service}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-xl font-extrabold mb-8 tracking-tight">Contact Us</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 text-white shadow-sm border border-white/10">
                                    <MapPin size={20} />
                                </div>
                                <span className="text-white/90 text-sm leading-relaxed">
                                    {clinicSettings.address}
                                </span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 text-white shadow-sm border border-white/10">
                                    <Phone size={20} />
                                </div>
                                <div className="text-white/90 text-sm font-medium">
                                    <p>{clinicSettings.phone}</p>
                                    <p>+91 9967333870</p>
                                </div>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 text-white shadow-sm border border-white/10">
                                    <Mail size={20} />
                                </div>
                                <a href={`mailto:${clinicSettings.email}`} className="text-white/90 hover:text-white transition-colors text-sm font-medium">
                                    {clinicSettings.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-white/60 text-xs">
                        © {new Date().getFullYear()} {clinicSettings.name}. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-xs text-white/60">
                        <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link to="/" className="hover:text-white transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
