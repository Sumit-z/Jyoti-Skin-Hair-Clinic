import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    UserRound,
    Stethoscope,
    CalendarCheck,
    Users,
    CreditCard,
    Award,
    MessageSquare,
    Settings,
    LogOut
} from 'lucide-react';
import { useData } from '../context/DataContext';

const AdminSidebar = () => {
    const location = useLocation();
    const { logout, clinicSettings } = useData();

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
        { name: 'Appointments', icon: CalendarCheck, path: '/admin/appointments' },
        { name: 'Services', icon: Stethoscope, path: '/admin/services' },
        { name: 'Doctors', icon: UserRound, path: '/admin/doctors' },
        { name: 'Patients', icon: Users, path: '/admin/patients' },
        { name: 'Payments', icon: CreditCard, path: '/admin/payments' },
        { name: 'Awards', icon: Award, path: '/admin/awards' },
        { name: 'Testimonials', icon: MessageSquare, path: '/admin/testimonials' },
        { name: 'Settings', icon: Settings, path: '/admin/settings' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <div className="w-64 bg-medical-text text-white flex flex-col h-screen sticky top-0">
            <div className="p-8 border-b border-white/10">
                <Link to="/" className="flex flex-col">
                    <span className="text-xl font-bold leading-tight">{clinicSettings.name}</span>
                    <span className="text-secondary text-xs uppercase tracking-widest font-bold mt-1">Admin Dashboard</span>
                </Link>
            </div>

            <nav className="flex-grow py-8 px-4 space-y-2 overflow-y-auto no-scrollbar">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive(item.path)
                                ? 'bg-primary text-white shadow-lg'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                            }`}
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.name}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-white/10">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 px-4 py-3 w-full text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default AdminSidebar;
