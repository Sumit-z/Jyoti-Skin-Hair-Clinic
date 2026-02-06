import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Search, X, Award, Clock } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useData } from '../context/DataContext';
import Button from '../components/Button';

const AdminDoctors = () => {
    const { doctors, setDoctors } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentDoctor, setCurrentDoctor] = useState(null);

    const filteredDoctors = doctors.filter(d =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.specialization.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to remove this doctor?')) {
            const newDoctors = doctors.filter(d => d.id !== id);
            setDoctors(newDoctors);
            toast.success('Doctor removed successfully');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const doctorData = {
            id: currentDoctor?.id || `doc_${Date.now()}`,
            name: formData.get('name'),
            qualification: formData.get('qualification'),
            specialization: formData.get('specialization'),
            experience: Number(formData.get('experience')),
            bio: formData.get('bio'),
            certifications: formData.get('certifications').split(',').map(c => c.trim()),
            photo: currentDoctor?.photo || 'https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=400',
            availability: currentDoctor?.availability || []
        };

        if (currentDoctor) {
            setDoctors(doctors.map(d => d.id === currentDoctor.id ? doctorData : d));
            toast.success('Doctor updated successfully');
        } else {
            setDoctors([...doctors, doctorData]);
            toast.success('Doctor added successfully');
        }

        setIsModalOpen(false);
        setCurrentDoctor(null);
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Doctors Management</h1>
                    <p className="text-gray-500">Manage medical staff and their profiles.</p>
                </div>
                <Button onClick={() => { setCurrentDoctor(null); setIsModalOpen(true); }} variant="secondary" className="flex items-center gap-2">
                    <Plus size={20} /> Add New Doctor
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredDoctors.map((doctor) => (
                    <motion.div
                        layout
                        key={doctor.id}
                        className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group"
                    >
                        <div className="h-48 relative overflow-hidden">
                            <img src={doctor.photo} alt={doctor.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div className="absolute bottom-4 left-4 text-white">
                                <h3 className="font-bold text-lg leading-tight">{doctor.name}</h3>
                                <p className="text-xs opacity-80">{doctor.specialization}</p>
                            </div>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Experience</span>
                                    <span className="text-sm font-bold text-primary">{doctor.experience} Years</span>
                                </div>
                                <div className="w-px h-8 bg-gray-100"></div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Qualification</span>
                                    <span className="text-sm font-bold text-primary">{doctor.qualification.split(',')[0]}</span>
                                </div>
                            </div>
                            <div className="space-y-2 mb-8">
                                <h4 className="text-xs font-bold text-gray-400 uppercase">Certifications</h4>
                                <div className="flex flex-wrap gap-2">
                                    {doctor.certifications.slice(0, 3).map((cert, i) => (
                                        <span key={i} className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-lg truncate max-w-[120px]">
                                            {cert}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    className="flex-grow py-2 text-xs"
                                    onClick={() => { setCurrentDoctor(doctor); setIsModalOpen(true); }}
                                >
                                    Edit Profile
                                </Button>
                                <button
                                    onClick={() => handleDelete(doctor.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-xl border border-red-100"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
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
                            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden overflow-y-auto max-h-[90vh] no-scrollbar"
                        >
                            <div className="p-8 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                                <h3 className="text-xl font-bold text-primary">{currentDoctor ? 'Edit Doctor Profile' : 'Add New Doctor'}</h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                                    <X size={24} />
                                </button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-400 uppercase">Full Name</label>
                                        <input name="name" defaultValue={currentDoctor?.name} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-400 uppercase">Specialization</label>
                                        <input name="specialization" defaultValue={currentDoctor?.specialization} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-400 uppercase">Qualification</label>
                                        <input name="qualification" defaultValue={currentDoctor?.qualification} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" placeholder="MD, Dermatology" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-400 uppercase">Experience (Years)</label>
                                        <input name="experience" type="number" defaultValue={currentDoctor?.experience} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Certifications (comma separated)</label>
                                    <input name="certifications" defaultValue={currentDoctor?.certifications?.join(', ')} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" placeholder="Board Certified, Specialist, etc." />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Bio</label>
                                    <textarea name="bio" defaultValue={currentDoctor?.bio} rows="4" required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none"></textarea>
                                </div>
                                <div className="pt-4 flex gap-4">
                                    <Button type="button" onClick={() => setIsModalOpen(false)} variant="ghost" className="flex-grow">Cancel</Button>
                                    <Button type="submit" variant="primary" className="flex-grow uppercase tracking-widest text-xs font-bold">Save Profile</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminDoctors;
