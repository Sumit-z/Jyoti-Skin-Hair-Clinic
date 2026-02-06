import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { DataProvider } from './context/DataContext';
import Home from './pages/Home';
import Services from './pages/Services';
import Doctors from './pages/Doctors';
import BookAppointment from './pages/BookAppointment';
import Awards from './pages/Awards';
import Contact from './pages/Contact';
import MyAppointments from './pages/MyAppointments';
import HairCalculator from './pages/HairCalculator';
import Testimonials from './pages/Testimonials';
import AdminLogin from './pages/AdminLogin';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/AdminDashboard';
import AdminServices from './pages/AdminServices';
import AdminAppointments from './pages/AdminAppointments';
import AdminDoctors from './pages/AdminDoctors';
import AdminPatients from './pages/AdminPatients';
import AdminTestimonials from './pages/AdminTestimonials';
import AdminAwards from './pages/AdminAwards';
import AdminSettings from './pages/AdminSettings';
import AdminPayments from './pages/AdminPayments';

function App() {
    return (
        <DataProvider>
            <Router>
                <Toaster position="top-center" />
                <div className="min-h-screen">
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<Home />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/doctors" element={<Doctors />} />
                        <Route path="/book-appointment" element={<BookAppointment />} />
                        <Route path="/awards" element={<Awards />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/my-appointments" element={<MyAppointments />} />
                        <Route path="/calculator" element={<HairCalculator />} />
                        <Route path="/testimonials" element={<Testimonials />} />

                        {/* Admin Routes */}
                        <Route path="/admin/login" element={<AdminLogin />} />
                        <Route path="/admin/dashboard" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <AdminDashboard />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />
                        <Route path="/admin/services" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <AdminServices />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />
                        <Route path="/admin/appointments" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <AdminAppointments />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />
                        <Route path="/admin/doctors" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <AdminDoctors />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />
                        <Route path="/admin/patients" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <AdminPatients />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />
                        <Route path="/admin/testimonials" element={
                            <ProtectedRoute>
                                <AdminLayout>
                                    <AdminTestimonials />
                                </AdminLayout>
                            </ProtectedRoute>
                        } />
                    </Routes>
                </div>
            </Router>
        </DataProvider>
    );
}

export default App;
