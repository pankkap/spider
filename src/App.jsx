import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CyberStripe from './components/CyberStripe';
import './App.css';

// Pages
import Home from './pages/Home';
import Memberships from './pages/Memberships';
import Idart from './pages/Idart';
import Publications from './pages/Publications';
import Awards from './pages/Awards';
import ContactUs from './pages/ContactUs';
import Payment from './pages/Payment';

// Scroll to top helper to trigger on route changes
function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]); // Re-run when path or tab query shifts

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        <Navbar />
        <main style={{ marginTop: '180px', flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/memberships" element={<Memberships />} />
            <Route path="/idart" element={<Idart />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/awards" element={<Awards />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/payment" element={<Payment />} />
            
            {/* Catch-all fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <CyberStripe />
        <Footer />
      </div>
    </Router>
  );
}
