import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Search, X, Check } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useData } from '../context/DataContext';
import Button from '../components/Button';

const AdminServices = () => {
    const { services, setServices } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentService, setCurrentService] = useState(null);

    const filteredServices = services.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this service?')) {
            const newServices = services.filter(s => s.id !== id);
            setServices(newServices);
            toast.success('Service deleted successfully');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const serviceData = {
            id: currentService?.id || `srv_${Date.now()}`,
            name: formData.get('name'),
            category: formData.get('category'),
            price: Number(formData.get('price')),
            duration: Number(formData.get('duration')),
            description: formData.get('description'),
            image: currentService?.image || 'https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=400'
        };

        if (currentService) {
            setServices(services.map(s => s.id === currentService.id ? serviceData : s));
            toast.success('Service updated successfully');
        } else {
            setServices([...services, serviceData]);
            toast.success('Service added successfully');
        }

        setIsModalOpen(false);
        setCurrentService(null);
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Services Management</h1>
                    <p className="text-gray-500">Add, edit or remove clinic services.</p>
                </div>
                <Button onClick={() => { setCurrentService(null); setIsModalOpen(true); }} variant="secondary" className="flex items-center gap-2">
                    <Plus size={20} /> Add New Service
                </Button>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                    <div className="relative w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search services..."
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
                                <th className="px-8 py-4">Service Name</th>
                                <th className="px-8 py-4">Category</th>
                                <th className="px-8 py-4">Price</th>
                                <th className="px-8 py-4">Duration</th>
                                <th className="px-8 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredServices.map((service) => (
                                <tr key={service.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <img src={service.image} alt={service.name} className="w-10 h-10 rounded-lg object-cover" />
                                            <span className="font-bold text-gray-900">{service.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="px-3 py-1 bg-blue-50 text-primary text-xs font-bold rounded-full">{service.category}</span>
                                    </td>
                                    <td className="px-8 py-6 font-bold text-gray-900">₹{service.price}</td>
                                    <td className="px-8 py-6 text-gray-500">{service.duration} mins</td>
                                    <td className="px-8 py-6 text-right space-x-2">
                                        <button
                                            onClick={() => { setCurrentService(service); setIsModalOpen(true); }}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        >
                                            <Edit2 size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(service.id)}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-medical-text/60 backdrop-blur-sm"
                        ></motion.div>
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
                        >
                            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                                <h3 className="text-xl font-bold text-primary">{currentService ? 'Edit Service' : 'Add New Service'}</h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                                    <X size={24} />
                                </button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-8 space-y-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Service Name</label>
                                    <input name="name" defaultValue={currentService?.name} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-400 uppercase">Category</label>
                                        <select name="category" defaultValue={currentService?.category} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20">
                                            <option>Skin Care</option>
                                            <option>Hair Treatment</option>
                                            <option>Cosmetic Procedure</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-400 uppercase">Price (₹)</label>
                                        <input name="price" type="number" defaultValue={currentService?.price} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Duration (mins)</label>
                                    <input name="duration" type="number" defaultValue={currentService?.duration} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
                                    <textarea name="description" defaultValue={currentService?.description} rows="3" required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20"></textarea>
                                </div>
                                <div className="pt-4 flex gap-4">
                                    <Button type="button" onClick={() => setIsModalOpen(false)} variant="ghost" className="flex-grow">Cancel</Button>
                                    <Button type="submit" variant="primary" className="flex-grow uppercase tracking-widest text-xs font-bold">Save Service</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminServices;
