export const initialData = {
    CLINIC_SETTINGS: {
        name: "Jyoti Skin & Hair Clinic",
        tagline: "ज्योति स्किन & हेयर क्लिनिक",
        address: "Church Rd, Civil Lines, Prem Nagar, Sitapur, Uttar Pradesh 261001",
        location: "Located in: Central Methodist Church",
        phone: "+91 9967333879",
        email: "info@jyoticlinic.com",
        whatsapp: "+919967333879",
        hours: {
            monday: { open: "09:00", close: "21:00" },
            tuesday: { open: "09:00", close: "21:00" },
            wednesday: { open: "09:00", close: "21:00" },
            thursday: { open: "09:00", close: "21:00" },
            friday: { open: "09:00", close: "21:00" },
            saturday: { open: "09:00", close: "21:00" },
            sunday: { open: "09:00", close: "21:00" }
        },
        rating: 4.8,
        totalReviews: 65
    },
    SERVICES: [
        {
            id: "srv_001",
            name: "Acne Treatment",
            category: "Skin Care",
            description: "Advanced acne treatment for clear skin including chemical peels and extractions.",
            price: 2500,
            duration: 45,
            image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=600"
        },
        {
            id: "srv_002",
            name: "Hair Loss Treatment",
            category: "Hair Treatment",
            description: "Comprehensive hair regrowth therapy using PRP and advanced topical treatments.",
            price: 3500,
            duration: 60,
            image: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&q=80&w=600"
        }
    ],
    DOCTORS: [
        {
            id: "doc_001",
            name: "Dr. A. K. Srivastava",
            qualification: "B.Sc., B.A.M.S., D.C.A.M., Mumbai",
            specialization: "Dermatologist & Cosmetologist",
            experience: 10,
            bio: "Specialist in skin diseases, sexual/venereal diseases, hair loss (baldness), and cosmetic treatments. Graduate from International Cosmetology Academy.",
            certifications: ["International Cosmetology Academy", "Dermatologist & Cosmetologist", "Specialist in Hair Loss Treatment"],
            photo: "/dr-srivastava.jpg",
            availability: [
                { day: "Monday", time: "09:00 - 16:00" },
                { day: "Wednesday", time: "09:00 - 16:00" }
            ]
        }
    ],
    ADMIN: {
        email: "admin@jyoticlinic.com",
        password: "Admin@123",
        sessionToken: null,
        sessionExpiry: null
    },
    APPOINTMENTS: [],
    PATIENTS: [],
    PAYMENTS: [],
    AWARDS: [
        {
            id: "awd_001",
            title: "Best in Hair Transplant Award",
            description: "Healthcare Excellence Award 2024",
            image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=400",
            year: 2024
        }
    ],
    TESTIMONIALS: [
        {
            id: "test_001",
            patientName: "Rajesh Kumar",
            rating: 5,
            review: "Excellent treatment and professional staff. My skin has never looked better.",
            treatmentType: "Acne Treatment",
            photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
            approved: true,
            date: "2026-01-15"
        }
    ]
};
