import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Globe, User, Menu, X } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from './Button';
import Logo from './Logo';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Services', path: '/services' },
        { name: 'Doctors', path: '/doctors' },
        { name: 'Testimonials', path: '/testimonials' },
        { name: 'Contact and Location', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <>
            <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-white py-4'} top-0`}>
                <div className="max-container flex items-center justify-between">
                    <Link to="/" className="flex items-center">
                        <div className="h-14 flex items-center">
                            <Logo className="h-12" />
                        </div>
                    </Link>

                    {/* Main Navigation */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {[
                            { name: 'Services', path: '#services' },
                            { name: 'Doctors', path: '#doctors' },
                            { name: 'Testimonials', path: '#testimonials' },
                            { name: 'Contact and Location', path: '#contact' }
                        ].map((link) => (
                            <a
                                key={link.name}
                                href={link.path}
                                className="text-gray-700 hover:text-[#08aeb0] transition-colors font-medium text-sm"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.querySelector(link.path)?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a href="#booking">
                            <Button variant="secondary" className="px-6 py-2 rounded-lg text-sm bg-[#08aeb0] hover:bg-[#07999b] text-white">
                                Book My Appointment
                            </Button>
                        </a>
                        <Link to="/admin/login" className="text-gray-400 hover:text-[#08aeb0] transition-colors">
                            <User size={20} />
                        </Link>
                    </nav>

                    {/* Mobile Toggle */}
                    <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-gray-600 p-2">
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, x: '100%' }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: '100%' }}
                            className="fixed inset-0 bg-white z-[60] lg:hidden"
                        >
                            <div className="p-6 flex flex-col h-full">
                                <div className="flex justify-between items-center mb-10">
                                    <Logo className="h-12" />
                                    <button onClick={() => setIsOpen(false)} className="text-gray-600 p-2">
                                        <X size={32} />
                                    </button>
                                </div>
                                <div className="flex flex-col space-y-6">
                                    {[
                                        { name: 'Services', path: '#services' },
                                        { name: 'Doctors', path: '#doctors' },
                                        { name: 'Testimonials', path: '#testimonials' },
                                        { name: 'Contact and Location', path: '#contact' }
                                    ].map((link) => (
                                        <a
                                            key={link.name}
                                            href={link.path}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setIsOpen(false);
                                                setTimeout(() => {
                                                    document.querySelector(link.path)?.scrollIntoView({ behavior: 'smooth' });
                                                }, 300);
                                            }}
                                            className="text-2xl font-bold text-gray-600 hover:text-[#08aeb0]"
                                        >
                                            {link.name}
                                        </a>
                                    ))}
                                    <a
                                        href="#booking"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setIsOpen(false);
                                            setTimeout(() => {
                                                document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
                                            }, 300);
                                        }}
                                    >
                                        <Button variant="secondary" className="w-full py-4 text-xl bg-[#08aeb0] hover:bg-[#07999b] text-white">
                                            Book My Appointment
                                        </Button>
                                    </a>
                                    <Link to="/admin/login" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-gray-600 pt-10">
                                        <User size={24} /> Admin Login
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </>
    );
};

export default Navbar;
