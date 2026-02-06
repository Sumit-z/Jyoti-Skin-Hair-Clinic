import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, ChevronRight, Search, Filter, AlertCircle } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from '../components/Button';

const MyAppointments = () => {
    const { appointments, services, doctors } = useData();
    const [phone, setPhone] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [userAppointments, setUserAppointments] = useState([]);

    const handleSearch = (e) => {
        e.preventDefault();
        setIsSearching(true);
        // Filter appointments by phone number
        const results = appointments.filter(a => a.phone === phone);
        setUserAppointments(results);
        setIsSearching(false);
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'confirmed': return 'text-green-600 bg-green-50';
            case 'cancelled': return 'text-red-600 bg-red-50';
            default: return 'text-amber-600 bg-amber-50';
        }
    };

    return (
        <div className="pt-32 pb-20 min-h-screen bg-medical-gray">
            <div className="max-container px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-12 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">My Appointments</h1>
                        <p className="text-gray-600">Enter your phone number to track your clinical bookings and history.</p>
                    </div>

                    {/* Search Box */}
                    <div className="bg-white p-8 rounded-3xl shadow-xl border border-blue-50 mb-12">
                        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
                            <div className="flex-grow relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="tel"
                                    placeholder="Enter Registered Phone Number (e.g. +91 9876543210)"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-bold"
                                />
                            </div>
                            <Button type="submit" variant="primary" className="px-10 py-4 uppercase tracking-widest text-sm">
                                {isSearching ? 'Searching...' : 'Find Appointments'}
                            </Button>
                        </form>
                    </div>

                    {/* Results Area */}
                    <div className="space-y-6">
                        <AnimatePresence>
                            {userAppointments.length > 0 ? (
                                userAppointments.slice().reverse().map((apt) => (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        key={apt.id}
                                        className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-50 flex flex-col md:flex-row gap-8 items-center"
                                    >
                                        <div className="w-full md:w-32 h-32 bg-medical-blue/5 rounded-2xl flex flex-col items-center justify-center text-primary">
                                            <span className="text-xs font-bold uppercase mb-1">{apt.date.split(' ')[1]}</span>
                                            <span className="text-3xl font-bold leading-none">{apt.date.split(' ')[0]}</span>
                                            <span className="text-xs opacity-60 mt-1">{apt.time}</span>
                                        </div>

                                        <div className="flex-grow text-center md:text-left">
                                            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2 justify-center md:justify-start">
                                                <h3 className="text-xl font-bold text-gray-900">
                                                    {services.find(s => s.id === apt.serviceId)?.name || 'General Consultation'}
                                                </h3>
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(apt.status || 'pending')}`}>
                                                    {apt.status || 'pending'}
                                                </span>
                                            </div>
                                            <p className="text-gray-500 mb-6 flex items-center gap-1 justify-center md:justify-start">
                                                <MapPin size={14} className="text-primary" />
                                                Jyoti Skin & Hair Clinic, Main Center
                                            </p>
                                            <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 rounded-full bg-blue-50 text-primary flex items-center justify-center font-bold text-xs">
                                                        {doctors.find(d => d.id === apt.doctorId)?.name.charAt(0)}
                                                    </div>
                                                    <span className="text-sm font-bold text-gray-700">
                                                        {doctors.find(d => d.id === apt.doctorId)?.name}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-2 w-full md:w-auto">
                                            <Button variant="outline" className="text-xs py-3 px-6">View Instructions</Button>
                                            <Button variant="ghost" className="text-xs py-3 px-6 text-red-500 hover:bg-red-50">Cancel Booking</Button>
                                        </div>
                                    </motion.div>
                                ))
                            ) : phone && !isSearching && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200"
                                >
                                    <AlertCircle size={48} className="mx-auto text-gray-300 mb-4" />
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">No Appointments Found</h3>
                                    <p className="text-gray-500 max-w-sm mx-auto">We couldn't find any records associated with this phone number. Please check the number or book a new appointment.</p>
                                    <Button variant="primary" className="mt-8 px-8 py-3 text-xs uppercase" onClick={() => window.location.href = '/book-appointment'}>Book Now</Button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyAppointments;
