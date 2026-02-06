import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Download, Search, CheckCircle, Clock, Filter } from 'lucide-react';
import { useData } from '../context/DataContext';

const AdminPayments = () => {
    const { appointments, services } = useData();

    // Generate mock payments from confirmed appointments
    const payments = appointments.map((apt, i) => ({
        id: `PAY-${1000 + i}`,
        patientName: apt.patientName,
        service: services.find(s => s.id === apt.serviceId)?.name || 'Treatment',
        amount: services.find(s => s.id === apt.serviceId)?.price || 1500,
        date: apt.date,
        status: apt.status === 'confirmed' ? 'Successful' : 'Pending',
        method: i % 2 === 0 ? 'Online Payment' : 'Cash at Clinic'
    })).reverse();

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Payment Transactions</h1>
                    <p className="text-gray-500">Track and manage clinic revenue and patient payments.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Today's Revenue</h4>
                    <p className="text-2xl font-bold text-gray-900">₹12,500</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Pending Payments</h4>
                    <p className="text-2xl font-bold text-amber-600">₹4,200</p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Total Monthly</h4>
                    <p className="text-2xl font-bold text-primary">₹1,45,000</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                    <div className="flex gap-4">
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none" placeholder="Search transactions..." />
                        </div>
                        <button className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-500 flex items-center gap-1 hover:bg-gray-100 transition-colors">
                            <Filter size={14} /> Filter
                        </button>
                    </div>
                    <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                        Download Report <Download size={14} />
                    </button>
                </div>

                <div className="overflow-x-auto text-sm">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-400 text-[10px] uppercase font-bold">
                            <tr>
                                <th className="px-8 py-4">Transaction ID</th>
                                <th className="px-8 py-4">Patient & Treatment</th>
                                <th className="px-8 py-4">Amount</th>
                                <th className="px-8 py-4">Method</th>
                                <th className="px-8 py-4">Date</th>
                                <th className="px-8 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {payments.map((pay) => (
                                <tr key={pay.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-8 py-6 font-mono text-gray-400">{pay.id}</td>
                                    <td className="px-8 py-6">
                                        <div>
                                            <h4 className="font-bold text-gray-900">{pay.patientName}</h4>
                                            <p className="text-xs text-gray-500">{pay.service}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 font-bold text-gray-900">₹{pay.amount}</td>
                                    <td className="px-8 py-6 text-gray-500">{pay.method}</td>
                                    <td className="px-8 py-6 text-gray-500">{pay.date}</td>
                                    <td className="px-8 py-6">
                                        <span className={`px-2 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${pay.status === 'Successful' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                                            }`}>
                                            {pay.status}
                                        </span>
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

export default AdminPayments;
