import React from 'react';
import { motion } from 'framer-motion';
import { Save, Globe, Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useData } from '../context/DataContext';
import Button from '../components/Button';

const AdminSettings = () => {
    const { clinicSettings, setClinicSettings } = useData();

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const updatedSettings = {
            ...clinicSettings,
            name: formData.get('name'),
            tagline: formData.get('tagline'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            address: formData.get('address'),
            googleMapUrl: formData.get('googleMapUrl'),
            whatsapp: formData.get('whatsapp'),
            social: {
                facebook: formData.get('facebook'),
                instagram: formData.get('instagram'),
                twitter: formData.get('twitter')
            }
        };

        setClinicSettings(updatedSettings);
        toast.success('Clinic settings updated successfully');
    };

    return (
        <div className="p-8 max-w-4xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Clinic Settings</h1>
                    <p className="text-gray-500">Manage your clinic's public information and contact details.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Branding Section */}
                <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                        <Globe size={20} /> Clinic Branding
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase">Clinic Name</label>
                            <input name="name" defaultValue={clinicSettings.name} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase">Tagline</label>
                            <input name="tagline" defaultValue={clinicSettings.tagline} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                        </div>
                    </div>
                </section>

                {/* Contact Info */}
                <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                        <Phone size={20} /> Contact Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase">Phone Number</label>
                            <input name="phone" defaultValue={clinicSettings.phone} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase">Email Address</label>
                            <input name="email" type="email" defaultValue={clinicSettings.email} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase"> WhatsApp Number</label>
                            <input name="whatsapp" defaultValue={clinicSettings.whatsapp} required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                        </div>
                    </div>
                    <div className="mt-4 space-y-1">
                        <label className="text-xs font-bold text-gray-400 uppercase">Clinic Address</label>
                        <textarea name="address" defaultValue={clinicSettings.address} rows="2" required className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none"></textarea>
                    </div>
                </section>

                {/* Social Links */}
                <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                        <Instagram size={20} /> Social Media Links
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase flex items-center gap-1">
                                <Facebook size={12} /> Facebook
                            </label>
                            <input name="facebook" defaultValue={clinicSettings.social.facebook} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase flex items-center gap-1">
                                <Instagram size={12} /> Instagram
                            </label>
                            <input name="instagram" defaultValue={clinicSettings.social.instagram} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase flex items-center gap-1">
                                <Twitter size={12} /> Twitter (X)
                            </label>
                            <input name="twitter" defaultValue={clinicSettings.social.twitter} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                        </div>
                    </div>
                </section>

                <div className="flex justify-end">
                    <Button type="submit" variant="primary" className="flex items-center gap-2 px-10 py-4 uppercase tracking-widest text-xs font-bold">
                        <Save size={18} /> Save Settings
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default AdminSettings;
