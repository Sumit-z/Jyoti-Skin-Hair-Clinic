const STORAGE_KEYS = {
    CLINIC_SETTINGS: 'jyoti_clinic_settings',
    SERVICES: 'jyoti_services',
    DOCTORS: 'jyoti_doctors',
    APPOINTMENTS: 'jyoti_appointments',
    PATIENTS: 'jyoti_patients',
    PAYMENTS: 'jyoti_payments',
    AWARDS: 'jyoti_awards',
    TESTIMONIALS: 'jyoti_testimonials',
    ADMIN: 'jyoti_admin',
};

export const getFromLS = (key, defaultValue = null) => {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error(`Error reading from LocalStorage key "${key}":`, error);
        return defaultValue;
    }
};

export const saveToLS = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(`Error saving to LocalStorage key "${key}":`, error);
    }
};

export const initializeLS = (initialData) => {
    Object.entries(initialData).forEach(([key, value]) => {
        if (!localStorage.getItem(STORAGE_KEYS[key])) {
            saveToLS(STORAGE_KEYS[key], value);
        }
    });
};

export { STORAGE_KEYS };
