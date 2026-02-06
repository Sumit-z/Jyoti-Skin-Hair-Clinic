import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle, XCircle, Trash2, MessageCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useData } from '../context/DataContext';

const AdminTestimonials = () => {
    const { testimonials, setTestimonials } = useData();

    const handleStatusChange = (id, approved) => {
        const newTestimonials = testimonials.map(t => t.id === id ? { ...t, approved } : t);
        setTestimonials(newTestimonials);
        toast.success(approved ? 'Testimonial approved' : 'Testimonial rejected');
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this testimonial?')) {
            const newTestimonials = testimonials.filter(t => t.id !== id);
            setTestimonials(newTestimonials);
            toast.success('Testimonial deleted');
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Patient Testimonials</h1>
                    <p className="text-gray-500">Moderate and manage patient reviews.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {testimonials.map((test) => (
                    <motion.div
                        key={test.id}
                        className={`bg-white p-8 rounded-3xl shadow-sm border-2 ${test.approved ? 'border-green-50' : 'border-amber-50'} relative`}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <img src={test.photo} alt={test.patientName} className="w-12 h-12 rounded-full object-cover" />
                            <div>
                                <h3 className="font-bold text-gray-900">{test.patientName}</h3>
                                <span className="text-xs font-bold text-secondary uppercase tracking-widest">{test.treatmentType}</span>
                            </div>
                            <div className="ml-auto flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} className={i < test.rating ? 'text-secondary fill-secondary' : 'text-gray-200'} />
                                ))}
                            </div>
                        </div>

                        <p className="text-gray-600 italic leading-relaxed mb-8">"{test.review}"</p>

                        <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                            <div className="flex items-center gap-2">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${test.approved ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                                    }`}>
                                    {test.approved ? 'Approved' : 'Pending'}
                                </span>
                                <span className="text-[10px] text-gray-400 font-bold">{test.date}</span>
                            </div>

                            <div className="flex gap-2">
                                {!test.approved && (
                                    <button
                                        onClick={() => handleStatusChange(test.id, true)}
                                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors border border-green-100"
                                    >
                                        <CheckCircle size={18} />
                                    </button>
                                )}
                                {test.approved && (
                                    <button
                                        onClick={() => handleStatusChange(test.id, false)}
                                        className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors border border-amber-100"
                                    >
                                        <XCircle size={18} />
                                    </button>
                                )}
                                <button
                                    onClick={() => handleDelete(test.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-100"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default AdminTestimonials;
