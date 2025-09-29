import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';

import HomeView from './views/HomeView';
import PropertiesView from './views/PropertiesView';
import PropertyDetailView from './views/PropertyDetailView';
import AnnounceView from './views/AnnounceView';
import AboutView from './views/AboutView';
import BlogView from './views/BlogView';
import BlogPostView from './views/BlogPostView';
import ContactView from './views/ContactView';
import NotFoundView from './views/NotFoundView';
import LoginView from './views/LoginView';
import AdminDashboardView from './views/AdminDashboardView';
import EditPropertyView from './views/EditPropertyView';
import NewPropertyView from './views/NewPropertyView';


const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
          <Header />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomeView />} />
              <Route path="/imoveis" element={<PropertiesView />} />
              <Route path="/imoveis/:id" element={<PropertyDetailView />} />
              <Route path="/sobre" element={<AboutView />} />
              <Route path="/blog" element={<BlogView />} />
              <Route path="/blog/:id" element={<BlogPostView />} />
              <Route path="/contato" element={<ContactView />} />
              <Route path="/login" element={<LoginView />} />
              <Route path="/anuncie" element={<AnnounceView />} />
              
              {/* Admin Routes */}
              <Route 
                path="/admin/dashboard" 
                element={
                  <ProtectedRoute>
                    <AdminDashboardView />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/imoveis/novo" 
                element={
                  <ProtectedRoute>
                    <NewPropertyView />
                  </ProtectedRoute>
                } 
              />
               <Route 
                path="/admin/imoveis/:id/editar" 
                element={
                  <ProtectedRoute>
                    <EditPropertyView />
                  </ProtectedRoute>
                } 
              />
              
              {/* Not Found */}
              <Route path="*" element={<NotFoundView />} />
            </Routes>
          </main>
          <FloatingWhatsAppButton />
          <Footer />
        </div>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;