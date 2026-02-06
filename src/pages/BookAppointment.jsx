import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { CheckCircle, ArrowLeft, ArrowRight, Calendar, User, ClipboardList, Clock } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useData } from '../context/DataContext';
import Layout from '../layouts/Layout';
import Button from '../components/Button';

const schema = yup.object().shape({
    patientName: yup.string().required('Name is required'),
    phone: yup.string().required('Phone number is required').matches(/^[0-9]{10}$/, 'Must be a valid 10-digit number'),
    email: yup.string().email('Invalid email').required('Email is required'),
    serviceId: yup.string().required('Please select a service'),
    doctorId: yup.string().required('Please select a doctor'),
    date: yup.string().required('Please select a date'),
    time: yup.string().required('Please select a time slot'),
    baldnessLevel: yup.string().when('serviceId', {
        is: (val) => val === 'srv_002',
        then: () => yup.string().required('Please select baldness level'),
        otherwise: () => yup.string().notRequired(),
    }),
});

const steps = [
    { id: 1, name: 'Personal Information', icon: User },
    { id: 2, name: 'Select Service', icon: ClipboardList },
    { id: 3, name: 'Choose Doctor', icon: User },
    { id: 4, name: 'Date & Time', icon: Calendar },
    { id: 5, name: 'Review & Confirm', icon: CheckCircle },
];

const BookAppointment = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const { services, doctors, addAppointment } = useData();
    const [isSubmitted, setIsSubmitted] = useState(false);

    const { register, handleSubmit, watch, setValue, formState: { errors, isValid } } = useForm({
        resolver: yupResolver(schema),
        mode: 'onChange',
        defaultValues: {
            serviceId: '',
            doctorId: '',
            date: '',
            time: '',
        }
    });

    const selectedServiceId = watch('serviceId');
    const selectedService = services.find(s => s.id === selectedServiceId);
    const formData = watch();

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const onSubmit = (data) => {
        addAppointment(data);
        setIsSubmitted(true);
        toast.success('Appointment booked successfully!');
    };

    if (isSubmitted) {
        return (
            <Layout>
                <div className="max-container flex flex-col items-center justify-center py-20 text-center">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8"
                    >
                        <CheckCircle size={64} />
                    </motion.div>
                    <h1 className="text-4xl font-bold text-primary mb-4">Appointment Confirmed!</h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-lg">
                        Thank you, {formData.patientName}. Your appointment for {selectedService?.name} is scheduled. We have sent a confirmation email to {formData.email}.
                    </p>
                    <div className="bg-medical-gray p-8 rounded-2xl w-full max-w-md text-left mb-12">
                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-gray-500 font-medium">Doctor:</span>
                                <span className="font-bold">{doctors.find(d => d.id === formData.doctorId)?.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500 font-medium">Date:</span>
                                <span className="font-bold">{formData.date}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500 font-medium">Time:</span>
                                <span className="font-bold">{formData.time}</span>
                            </div>
                        </div>
                    </div>
                    <Button onClick={() => window.location.href = '/'} variant="primary">
                        Back to Home
                    </Button>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <section className="py-20 bg-medical-gray">
                <div className="max-container px-4 md:px-0">
                    <div className="max-w-4xl mx-auto">
                        {/* Progress Bar */}
                        <div className="mb-12">
                            <div className="flex items-center justify-between relative">
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-gray-200 w-full -z-10"></div>
                                <div
                                    className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-secondary transition-all duration-500 -z-10"
                                    style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                                ></div>
                                {steps.map((step) => (
                                    <div key={step.id} className="flex flex-col items-center">
                                        <div
                                            className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${currentStep >= step.id ? 'bg-secondary border-secondary text-white shadow-lg' : 'bg-white border-gray-300 text-gray-400'
                                                }`}
                                        >
                                            <step.icon size={18} />
                                        </div>
                                        <span className={`text-xs font-bold mt-2 uppercase tracking-tighter hidden md:block ${currentStep >= step.id ? 'text-secondary' : 'text-gray-400'
                                            }`}>
                                            {step.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-3xl shadow-xl overflow-hidden">
                            <div className="p-8 md:p-12">
                                <AnimatePresence mode="wait">
                                    {/* Step 1: Personal Info */}
                                    {currentStep === 1 && (
                                        <motion.div
                                            key="step1"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="space-y-6"
                                        >
                                            <h2 className="text-2xl font-bold text-primary mb-8">Personal Information</h2>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label className="text-sm font-bold text-gray-700">Full Name</label>
                                                    <input
                                                        {...register('patientName')}
                                                        placeholder="John Doe"
                                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                                                    />
                                                    {errors.patientName && <p className="text-red-500 text-xs mt-1">{errors.patientName.message}</p>}
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-bold text-gray-700">Phone Number</label>
                                                    <input
                                                        {...register('phone')}
                                                        placeholder="9876543210"
                                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                                                    />
                                                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                                                </div>
                                                <div className="space-y-2 md:col-span-2">
                                                    <label className="text-sm font-bold text-gray-700">Email Address</label>
                                                    <input
                                                        {...register('email')}
                                                        placeholder="john@example.com"
                                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                                                    />
                                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* Step 2: Service Selection */}
                                    {currentStep === 2 && (
                                        <motion.div
                                            key="step2"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="space-y-6"
                                        >
                                            <h2 className="text-2xl font-bold text-primary mb-8">Select Treatment</h2>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {services.map(service => (
                                                    <div
                                                        key={service.id}
                                                        onClick={() => setValue('serviceId', service.id, { shouldValidate: true })}
                                                        className={`p-6 border-2 rounded-2xl cursor-pointer transition-all ${selectedServiceId === service.id ? 'border-primary bg-blue-50' : 'border-gray-100 hover:border-gray-300'
                                                            }`}
                                                    >
                                                        <h4 className="font-bold text-primary">{service.name}</h4>
                                                        <p className="text-xs text-gray-500 mt-1">{service.category}</p>
                                                    </div>
                                                ))}
                                            </div>
                                            {errors.serviceId && <p className="text-red-500 text-xs mt-1">{errors.serviceId.message}</p>}

                                            {selectedServiceId === 'srv_002' && (
                                                <div className="mt-8">
                                                    <label className="text-sm font-bold text-gray-700 mb-4 block">Baldness Level (Hamilton-Norwood Scale)</label>
                                                    <div className="flex flex-wrap gap-2">
                                                        {['G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7'].map(level => (
                                                            <button
                                                                key={level}
                                                                type="button"
                                                                onClick={() => setValue('baldnessLevel', level, { shouldValidate: true })}
                                                                className={`px-4 py-2 border rounded-lg transition-all ${formData.baldnessLevel === level ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                                                    }`}
                                                            >
                                                                {level}
                                                            </button>
                                                        ))}
                                                    </div>
                                                    {errors.baldnessLevel && <p className="text-red-500 text-xs mt-1">{errors.baldnessLevel.message}</p>}
                                                </div>
                                            )}
                                        </motion.div>
                                    )}

                                    {/* Step 3: Doctor Selection */}
                                    {currentStep === 3 && (
                                        <motion.div
                                            key="step3"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="space-y-6"
                                        >
                                            <h2 className="text-2xl font-bold text-primary mb-8">Choose Doctor</h2>
                                            <div className="space-y-4">
                                                {doctors.map(doctor => (
                                                    <div
                                                        key={doctor.id}
                                                        onClick={() => setValue('doctorId', doctor.id, { shouldValidate: true })}
                                                        className={`flex items-center gap-6 p-6 border-2 rounded-2xl cursor-pointer transition-all ${formData.doctorId === doctor.id ? 'border-primary bg-blue-50' : 'border-gray-100 hover:border-gray-300'
                                                            }`}
                                                    >
                                                        <img src={doctor.photo} alt={doctor.name} className="w-16 h-16 rounded-full object-cover" />
                                                        <div>
                                                            <h4 className="font-bold text-primary">{doctor.name}</h4>
                                                            <p className="text-sm text-gray-500">{doctor.specialization}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            {errors.doctorId && <p className="text-red-500 text-xs mt-1">{errors.doctorId.message}</p>}
                                        </motion.div>
                                    )}

                                    {/* Step 4: Time Slot */}
                                    {currentStep === 4 && (
                                        <motion.div
                                            key="step4"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="space-y-6"
                                        >
                                            <h2 className="text-2xl font-bold text-primary mb-8">Schedule Appointment</h2>
                                            <div className="space-y-6">
                                                <div>
                                                    <label className="text-sm font-bold text-gray-700 block mb-2">Select Date</label>
                                                    <input
                                                        type="date"
                                                        {...register('date')}
                                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
                                                        min={new Date().toISOString().split('T')[0]}
                                                    />
                                                    {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
                                                </div>
                                                <div>
                                                    <label className="text-sm font-bold text-gray-700 block mb-4">Available Slots</label>
                                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                                        {['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'].map(slot => (
                                                            <button
                                                                key={slot}
                                                                type="button"
                                                                onClick={() => setValue('time', slot, { shouldValidate: true })}
                                                                className={`py-3 border rounded-xl text-sm font-bold transition-all ${formData.time === slot ? 'bg-primary text-white border-primary shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                                                    }`}
                                                            >
                                                                {slot}
                                                            </button>
                                                        ))}
                                                    </div>
                                                    {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* Step 5: Review */}
                                    {currentStep === 5 && (
                                        <motion.div
                                            key="step5"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="space-y-8"
                                        >
                                            <h2 className="text-2xl font-bold text-primary">Review Details</h2>
                                            <div className="bg-medical-gray rounded-2xl p-6 space-y-4">
                                                <div className="flex justify-between border-b border-gray-200 pb-4">
                                                    <span className="text-gray-500">Service</span>
                                                    <span className="font-bold text-primary">{selectedService?.name}</span>
                                                </div>
                                                <div className="flex justify-between border-b border-gray-200 pb-4">
                                                    <span className="text-gray-500">Doctor</span>
                                                    <span className="font-bold text-primary">{doctors.find(d => d.id === formData.doctorId)?.name}</span>
                                                </div>
                                                <div className="flex justify-between border-b border-gray-200 pb-4">
                                                    <span className="text-gray-500">Date & Time</span>
                                                    <span className="font-bold text-primary">{formData.date} at {formData.time}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-gray-500">Total Consultation Fee</span>
                                                    <span className="font-bold text-secondary text-xl">₹{selectedService?.price}</span>
                                                </div>
                                            </div>
                                            <div className="p-4 bg-yellow-50 rounded-xl text-yellow-800 text-sm">
                                                <p><strong>Note:</strong> Please arrive 15 minutes before your scheduled time slot.</p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Navigation */}
                            <div className="p-8 border-t border-gray-100 bg-gray-50 flex justify-between">
                                <Button
                                    onClick={prevStep}
                                    disabled={currentStep === 1}
                                    variant="outline"
                                    className="flex items-center gap-2"
                                >
                                    <ArrowLeft size={18} /> Back
                                </Button>

                                {currentStep < steps.length ? (
                                    <Button
                                        onClick={nextStep}
                                        variant="primary"
                                        className="flex items-center gap-2"
                                    >
                                        Next Step <ArrowRight size={18} />
                                    </Button>
                                ) : (
                                    <Button
                                        type="submit"
                                        variant="secondary"
                                        className="px-12 flex items-center gap-2"
                                    >
                                        Confirm Appointment <CheckCircle size={18} />
                                    </Button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default BookAppointment;
