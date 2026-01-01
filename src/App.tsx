import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/layout/Layout';
import AdminLayout from './components/admin/AdminLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import PricingPage from './pages/PricingPage';
import TrackPage from './pages/TrackPage';
import FAQPage from './pages/FAQPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import UnsubscribePage from './pages/UnsubscribePage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ShipmentsPage from './pages/admin/ShipmentsPage';
import NewShipment from './pages/admin/NewShipment';
import ShipmentDetail from './pages/admin/ShipmentDetail';
import ImportOrdersPage from './pages/admin/ImportOrdersPage';
import QuotesPage from './pages/admin/QuotesPage';
import ContactsPage from './pages/admin/ContactsPage';
import NewsletterPage from './pages/admin/NewsletterPage';
import EmailManagementPage from './pages/admin/EmailManagementPage';
import ScrollToTop from './components/utils/ScrollToTop';

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="track" element={<TrackPage />} />
            <Route path="faq" element={<FAQPage />} />
            <Route path="privacy" element={<PrivacyPolicyPage />} />
            <Route path="terms" element={<TermsOfServicePage />} />
            <Route path="cookies" element={<CookiePolicyPage />} />
          </Route>
          <Route path="/unsubscribe" element={<UnsubscribePage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="shipments" element={<ShipmentsPage />} />
            <Route path="shipments/new" element={<NewShipment />} />
            <Route path="shipments/import" element={<ImportOrdersPage />} />
            <Route path="shipments/:id" element={<ShipmentDetail />} />
            <Route path="quotes" element={<QuotesPage />} />
            <Route path="contacts" element={<ContactsPage />} />
            <Route path="newsletter" element={<NewsletterPage />} />
            <Route path="emails" element={<EmailManagementPage />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
