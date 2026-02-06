import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Clock, Tag } from 'lucide-react';
import { useData } from '../context/DataContext';
import Layout from '../layouts/Layout';
import Button from '../components/Button';

const Services = () => {
    const { services } = useData();
    const [filter, setFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = ['All', ...new Set(services.map(s => s.category))];

    const filteredServices = services.filter(service => {
        const matchesFilter = filter === 'All' || service.category === filter;
        const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            service.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <Layout>
            <section className="pt-32 pb-20 md:pt-48 md:pb-20 bg-primary text-white">
                <div className="max-container px-4 md:px-0 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Our Specialized Treatments
                    </motion.h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                        Comprehensive dermatological and trichological solutions tailored to your unique needs using state-of-the-art technology.
                    </p>
                </div>
            </section>

            <section className="py-12 bg-white sticky top-[72px] z-30 border-b border-gray-100 shadow-sm">
                <div className="max-container px-4 md:px-0">
                    <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                        {/* Categories */}
                        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setFilter(cat)}
                                    className={`px-6 py-2 rounded-full whitespace-nowrap transition-all font-medium ${filter === cat
                                        ? 'bg-primary text-white shadow-md'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Search */}
                        <div className="relative w-full md:w-80">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search treatments..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-medical-gray min-h-[60vh]">
                <div className="max-container px-4 md:px-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence mode="popLayout">
                            {filteredServices.map((service) => (
                                <motion.div
                                    layout
                                    key={service.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
                                >
                                    <div className="h-56 overflow-hidden relative">
                                        <img
                                            src={service.image}
                                            alt={service.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute top-4 left-4">
                                            <span className="bg-white/90 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                                {service.category}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-8">
                                        <h3 className="text-2xl font-bold text-primary mb-3">{service.name}</h3>
                                        <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                                            {service.description}
                                        </p>
                                        <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                                            <div className="flex flex-col">
                                                <span className="text-sm text-gray-400 uppercase tracking-wider font-bold">Price Range</span>
                                                <span className="text-xl font-bold text-secondary">₹{service.price}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-500 text-sm">
                                                <Clock size={16} />
                                                <span>{service.duration} mins</span>
                                            </div>
                                        </div>
                                        <Button variant="primary" className="w-full mt-8">
                                            Book This Treatment
                                        </Button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {filteredServices.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-xl text-gray-500">No services found matching your criteria.</p>
                            <button
                                onClick={() => { setFilter('All'); setSearchQuery(''); }}
                                className="text-primary font-bold mt-4 hover:underline"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </Layout>
    );
};

export default Services;
