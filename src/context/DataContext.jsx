import React, { createContext, useContext, useState, useEffect } from 'react';
import { getFromLS, saveToLS, initializeLS, STORAGE_KEYS } from '../utils/localStorage';
import { initialData } from '../utils/seedData';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [clinicSettings, setClinicSettings] = useState(() => getFromLS(STORAGE_KEYS.CLINIC_SETTINGS, initialData.CLINIC_SETTINGS));
    const [services, setServices] = useState(() => getFromLS(STORAGE_KEYS.SERVICES, initialData.SERVICES));
    const [doctors, setDoctors] = useState(() => getFromLS(STORAGE_KEYS.DOCTORS, initialData.DOCTORS));
    const [appointments, setAppointments] = useState(() => getFromLS(STORAGE_KEYS.APPOINTMENTS, initialData.APPOINTMENTS));
    const [patients, setPatients] = useState(() => getFromLS(STORAGE_KEYS.PATIENTS, initialData.PATIENTS));
    const [payments, setPayments] = useState(() => getFromLS(STORAGE_KEYS.PAYMENTS, initialData.PAYMENTS));
    const [awards, setAwards] = useState(() => getFromLS(STORAGE_KEYS.AWARDS, initialData.AWARDS));
    const [testimonials, setTestimonials] = useState(() => getFromLS(STORAGE_KEYS.TESTIMONIALS, initialData.TESTIMONIALS));
    const [admin, setAdmin] = useState(() => getFromLS(STORAGE_KEYS.ADMIN, initialData.ADMIN));
    const [user, setUser] = useState(null); // For admin session

    useEffect(() => {
        initializeLS(initialData);

        // Force update doctors data to sync with new seedData (Dr. Srivastava)
        if (doctors[0]?.name !== initialData.DOCTORS[0].name || doctors[0]?.photo !== initialData.DOCTORS[0].photo) {
            setDoctors(initialData.DOCTORS);
            saveToLS(STORAGE_KEYS.DOCTORS, initialData.DOCTORS);
        }

        // Force update clinic settings
        if (clinicSettings.name !== initialData.CLINIC_SETTINGS.name) {
            setClinicSettings(initialData.CLINIC_SETTINGS);
            saveToLS(STORAGE_KEYS.CLINIC_SETTINGS, initialData.CLINIC_SETTINGS);
        }
    }, []);

    // Generic update function to sync state and LS
    const syncUpdate = (setter, key, newData) => {
        setter(newData);
        saveToLS(key, newData);
    };

    // Appointments
    const addAppointment = (appointment) => {
        const newAppointments = [...appointments, { ...appointment, id: `apt_${Date.now()}`, createdAt: new Date().toISOString() }];
        syncUpdate(setAppointments, STORAGE_KEYS.APPOINTMENTS, newAppointments);
        return appointment.id;
    };

    const updateAppointmentStatus = (id, status) => {
        const newAppointments = appointments.map(apt => apt.id === id ? { ...apt, status } : apt);
        syncUpdate(setAppointments, STORAGE_KEYS.APPOINTMENTS, newAppointments);
    };

    // Auth
    const login = (email, password) => {
        if (admin.email === email && admin.password === password) {
            const session = { email, token: 'mock-token-' + Date.now() };
            setUser(session);
            return true;
        }
        return false;
    };

    const logout = () => setUser(null);

    const value = {
        clinicSettings,
        services,
        doctors,
        appointments,
        patients,
        payments,
        awards,
        testimonials,
        admin,
        user,
        setClinicSettings: (data) => syncUpdate(setClinicSettings, STORAGE_KEYS.CLINIC_SETTINGS, data),
        setServices: (data) => syncUpdate(setServices, STORAGE_KEYS.SERVICES, data),
        setDoctors: (data) => syncUpdate(setDoctors, STORAGE_KEYS.DOCTORS, data),
        addAppointment,
        updateAppointmentStatus,
        login,
        logout
    };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) throw new Error('useData must be used within a DataProvider');
    return context;
};
