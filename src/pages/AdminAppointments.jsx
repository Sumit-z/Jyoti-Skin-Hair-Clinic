import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Search, Filter, MessageSquare, ExternalLink } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useData } from '../context/DataContext';

const AdminAppointments = () => {
    const { appointments, updateAppointmentStatus, services, doctors } = useData();
    const [filter, setFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredAppointments = appointments.filter(apt => {
        const matchesFilter = filter === 'All' || apt.status === filter.toLowerCase();
        const matchesSearch = apt.patientName.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const getStatusStyle = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-green-100 text-green-700';
            case 'pending': return 'bg-amber-100 text-amber-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const handleStatusChange = (id, status) => {
        updateAppointmentStatus(id, status);
        toast.success(`Appointment ${status} successfully`);
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Appointments</h1>
                    <p className="text-gray-500">Manage patient bookings and schedules.</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row gap-6 items-center justify-between">
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by patient name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </div>
                    <div className="flex gap-2">
                        {['All', 'Pending', 'Confirmed', 'Cancelled'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === f ? 'bg-primary text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-400 text-xs uppercase font-bold">
                            <tr>
                                <th className="px-8 py-4">Patient</th>
                                <th className="px-8 py-4">Treatment</th>
                                <th className="px-8 py-4">Doctor</th>
                                <th className="px-8 py-4">Date/Time</th>
                                <th className="px-8 py-4">Status</th>
                                <th className="px-8 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 text-sm">
                            {filteredAppointments.map((apt) => (
                                <tr key={apt.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-8 py-6">
                                        <div>
                                            <h4 className="font-bold text-gray-900">{apt.patientName}</h4>
                                            <p className="text-xs text-gray-500">{apt.phone}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="font-medium text-gray-700">{services.find(s => s.id === apt.serviceId)?.name}</span>
                                    </td>
                                    <td className="px-8 py-6 text-gray-500">{doctors.find(d => d.id === apt.doctorId)?.name}</td>
                                    <td className="px-8 py-6">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-gray-900">{apt.date}</span>
                                            <span className="text-gray-400">{apt.time}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(apt.status || 'pending')}`}>
                                            {apt.status || 'pending'}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => handleStatusChange(apt.id, 'confirmed')}
                                                title="Confirm"
                                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors border border-green-100"
                                            >
                                                <Check size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleStatusChange(apt.id, 'cancelled')}
                                                title="Cancel"
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-100"
                                            >
                                                <X size={18} />
                                            </button>
                                            <a
                                                href={`https://wa.me/${apt.phone.replace('+', '')}?text=Hello ${apt.patientName}, your appointment at Jyoti Clinic is confirmed for ${apt.date} at ${apt.time}.`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="p-2 text-primary hover:bg-blue-50 rounded-lg transition-colors border border-blue-100"
                                            >
                                                <MessageSquare size={18} />
                                            </a>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredAppointments.length === 0 && (
                        <div className="py-20 text-center text-gray-400">
                            No appointments found.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminAppointments;
