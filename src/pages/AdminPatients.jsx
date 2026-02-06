import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, User, Phone, Mail, Calendar, ChevronRight } from 'lucide-react';
import { useData } from '../context/DataContext';

const AdminPatients = () => {
    const { patients, appointments } = useData();
    const [searchTerm, setSearchTerm] = useState('');

    // Fallback for demo if no patients in LS
    const displayPatients = patients.length > 0 ? patients : [
        { id: 'pat_1', name: 'Rajesh Kumar', phone: '9876543210', email: 'rajesh@example.com', registeredDate: '2026-01-10' },
        { id: 'pat_2', name: 'Amit Sharma', phone: '9988776655', email: 'amit@example.com', registeredDate: '2026-02-01' },
    ];

    const filteredPatients = displayPatients.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.phone.includes(searchTerm)
    );

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Patient Database</h1>
                    <p className="text-gray-500">View and manage clinical records for all patients.</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50">
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name or phone..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-400 text-xs uppercase font-bold">
                            <tr>
                                <th className="px-8 py-4">Patient Name</th>
                                <th className="px-8 py-4">Contact Details</th>
                                <th className="px-8 py-4">Registered On</th>
                                <th className="px-8 py-4">Last Visit</th>
                                <th className="px-8 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 text-sm">
                            {filteredPatients.map((patient) => (
                                <tr key={patient.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-[#08aeb0]/10 text-[#08aeb0] flex items-center justify-center font-bold">
                                                {patient.name.charAt(0)}
                                            </div>
                                            <span className="font-bold text-gray-900">{patient.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Phone size={14} className="text-gray-400" /> {patient.phone}
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Mail size={14} className="text-gray-400" /> {patient.email}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-gray-500">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={14} /> {patient.registeredDate}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-gray-500">
                                        {appointments.find(a => a.patientName === patient.name)?.date || 'N/A'}
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button className="text-primary font-bold hover:underline flex items-center gap-1 ml-auto">
                                            View Records <ChevronRight size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPatients;
