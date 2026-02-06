import React from 'react';
import { motion } from 'framer-motion';
import AdminSidebar from '../components/AdminSidebar';
import { useData } from '../context/DataContext';

const AdminLayout = ({ children }) => {
    const { user } = useData();

    return (
        <div className="flex min-h-screen bg-medical-gray">
            <AdminSidebar />
            <div className="flex-grow flex flex-col h-screen overflow-hidden">
                {/* Admin Header */}
                <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                            {user?.email?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-900 leading-none">{user?.email}</p>
                            <p className="text-xs text-green-500 font-medium">System Online</p>
                        </div>
                    </div>
                </header>

                {/* Admin Content */}
                <motion.main
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex-grow overflow-y-auto no-scrollbar"
                >
                    {children}
                </motion.main>
            </div>
        </div>
    );
};

export default AdminLayout;
