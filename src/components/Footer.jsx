import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';
import spiderLogo from '../assets/spider-logo.jpg';

function TwitterIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
    </svg>
  );
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  );
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <Link to="/" className="logo-block mb-4">
              <img src={spiderLogo} alt="SPIDER" className="logo-img" />
              <span className="logo-text">SPIDER</span>
            </Link>
            <p className="footer-desc mb-6">
              The Society for the Promotion of Industrial Development and Engineering Research (SPIDER) is an international forum focusing on industrial development advancement and academic collaborations.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link"><TwitterIcon /></a>
              <a href="#" className="social-link"><LinkedinIcon /></a>
              <a href="#" className="social-link"><InstagramIcon /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-title">Academic Hub</h4>
            <ul className="footer-links">
              <li><Link to="/memberships" className="footer-link">Institutional Membership</Link></li>
              <li><Link to="/memberships?tab=professional" className="footer-link">Professional Membership</Link></li>
              <li><Link to="/idart?tab=registration" className="footer-link">iDART Registration</Link></li>
              <li><Link to="/publications" className="footer-link">Journals & Research</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="footer-title">Resources</h4>
            <ul className="footer-links">
              <li><Link to="/publications?tab=conferences" className="footer-link">Conferences (IEEE/Springer)</Link></li>
              <li><Link to="/publications?tab=ipr-workshops" className="footer-link">IPR Patents & Workshops</Link></li>
              <li><Link to="/awards" className="footer-link">Awards & Recognition</Link></li>
              <li><Link to="/payment" className="footer-link">Online Fee Payment</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-links footer-contact-info">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>Greater Noida & Meerut, UP, India</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <span>info@sfive.co.in</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>+91-9958043640</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p className="copyright-text">
            Copyright © all rights reserved with Samarth Smart Sustainable Solutions and Services
          </p>
          <a href="https://ahmadwebsolutions.com/" target="_blank" rel="noopener noreferrer" className="designed-by">
            Designed by AWS
          </a>
        </div>
      </div>
    </footer>
  );
}
