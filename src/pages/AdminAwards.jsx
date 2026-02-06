import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Award as AwardIcon, Image as ImageIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useData } from '../context/DataContext';
import Button from '../components/Button';

const AdminAwards = () => {
    const { awards, setAwards } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentAward, setCurrentAward] = useState(null);

    const handleDelete = (id) => {
        if (window.confirm('Remove this award?')) {
            const newAwards = awards.filter(a => a.id !== id);
            setAwards(newAwards);
            toast.success('Award removed');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const awardData = {
            id: currentAward?.id || `award_${Date.now()}`,
            title: formData.get('title'),
            description: formData.get('description'),
            year: formData.get('year'),
            image: currentAward?.image || 'https://images.unsplash.com/photo-1579546673283-49a8c3c5dfe0?auto=format&fit=crop&q=80&w=400'
        };

        if (currentAward) {
            setAwards(awards.map(a => a.id === currentAward.id ? awardData : a));
            toast.success('Award updated');
        } else {
            setAwards([...awards, awardData]);
            toast.success('Award added');
        }

        setIsModalOpen(false);
        setCurrentAward(null);
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Awards & Recognition</h1>
                    <p className="text-gray-500">Showcase clinic achievements and certifications.</p>
                </div>
                <Button onClick={() => { setCurrentAward(null); setIsModalOpen(true); }} variant="secondary" className="flex items-center gap-2">
                    <Plus size={20} /> Add New Award
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {awards.map((award) => (
                    <motion.div
                        layout
                        key={award.id}
                        className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
                    >
                        <div className="h-40 bg-medical-blue/10 flex items-center justify-center p-4">
                            {award.image ? (
                                <img src={award.image} alt={award.title} className="max-h-full object-contain mix-blend-multiply" />
                            ) : (
                                <AwardIcon size={48} className="text-primary opacity-20" />
                            )}
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-lg text-gray-900 leading-tight">{award.title}</h3>
                                <span className="text-xs font-bold text-primary bg-blue-50 px-2 py-1 rounded-lg">{award.year}</span>
                            </div>
                            <p className="text-sm text-gray-500 mb-6 line-clamp-2">{award.description}</p>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => { setCurrentAward(award); setIsModalOpen(true); }}
                                    className="flex-grow py-2 text-xs font-bold text-primary bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(award.id)}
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
                            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
                        >
                            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                                <h3 className="text-xl font-bold text-primary">{currentAward ? 'Edit Award' : 'Add New Award'}</h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                                    <X size={24} />
                                </button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-8 space-y-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Award Title</label>
                                    <input name="title" defaultValue={currentAward?.title} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" placeholder="e.g. Best Skin Clinic 2026" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Year</label>
                                    <input name="year" type="number" defaultValue={currentAward?.year} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" placeholder="2026" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
                                    <textarea name="description" defaultValue={currentAward?.description} rows="3" required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" placeholder="Brief details about the recognition..."></textarea>
                                </div>
                                <div className="pt-4 flex gap-4">
                                    <Button type="button" onClick={() => setIsModalOpen(false)} variant="ghost" className="flex-grow">Cancel</Button>
                                    <Button type="submit" variant="primary" className="flex-grow uppercase tracking-widest text-xs font-bold">Save Award</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminAwards;
