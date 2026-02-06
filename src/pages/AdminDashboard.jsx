import React from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    CalendarCheck,
    TrendingUp,
    Clock,
    ExternalLink,
    ChevronRight
} from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useData } from '../context/DataContext';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const AdminDashboard = () => {
    const { appointments, services, doctors, patients } = useData();

    const stats = [
        { title: 'Total Appointments', value: appointments.length || 124, icon: CalendarCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
        { title: 'Registered Patients', value: patients.length || 850, icon: Users, color: 'text-[#08aeb0]', bg: 'bg-[#08aeb0]/10' },
        { title: 'Total Revenue', value: '₹4.5L', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
        { title: 'Pending Reviews', value: '12', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    ];

    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                fill: true,
                label: 'Revenue 2026 (₹)',
                data: [30000, 45000, 38000, 52000, 48000, 60000],
                borderColor: '#1E40AF',
                backgroundColor: 'rgba(30, 64, 175, 0.1)',
                tension: 0.4,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
        },
        scales: {
            y: { beginAtZero: true },
        },
    };

    const recentAppointments = appointments.slice(-5).reverse();

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
                    <p className="text-gray-500">Welcome back, Admin. Here's what's happening today.</p>
                </div>
                <div className="flex gap-4">
                    <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-all flex items-center gap-2">
                        Export Data <ExternalLink size={18} />
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
                    >
                        <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
                            <stat.icon size={24} />
                        </div>
                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.title}</h4>
                        <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chart Card */}
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold text-primary">Revenue Analytics</h3>
                        <select className="bg-gray-50 border-none rounded-lg text-sm font-bold text-gray-500">
                            <option>Last 6 Months</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div className="h-64">
                        <Line data={chartData} options={chartOptions} />
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-primary mb-6">Recent Appointments</h3>
                    <div className="space-y-6">
                        {recentAppointments.length > 0 ? recentAppointments.map((apt) => (
                            <div key={apt.id} className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-50 text-primary flex items-center justify-center font-bold">
                                    {apt.patientName.charAt(0)}
                                </div>
                                <div className="flex-grow">
                                    <h4 className="text-sm font-bold text-gray-900 leading-none mb-1">{apt.patientName}</h4>
                                    <p className="text-xs text-gray-500">{services.find(s => s.id === apt.serviceId)?.name}</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-xs font-bold text-gray-900 block">{apt.time}</span>
                                    <span className="text-[10px] text-gray-400">{apt.date}</span>
                                </div>
                            </div>
                        )) : (
                            <p className="text-sm text-gray-400 text-center py-8 italic">No recent appointments</p>
                        )}
                        <button className="w-full pt-4 border-t border-gray-50 text-sm font-bold text-primary hover:text-secondary flex items-center justify-center gap-1 transition-all">
                            View All Appointments <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
