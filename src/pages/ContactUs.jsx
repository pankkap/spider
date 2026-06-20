import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, CheckCircle } from 'lucide-react';

export default function ContactUs() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert('Please fill out Name and Email.');
      return;
    }
    setFormSubmitted(true);
  };

  return (
    <div className="container fade-in" style={{ padding: '40px 24px 100px', textAlign: 'left' }}>
      {/* Breadcrumbs */}
      <div className="breadcrumbs-banner">
        <div className="breadcrumbs">
          <span>Home</span>
          <span>&gt;</span>
          <span>Contact Us</span>
        </div>
      </div>

      <div className="text-left mb-8">
        <div className="badge badge-orange">Get In Touch</div>
        <h1>Contact SPIDER Advisory</h1>
        <p style={{ fontSize: '1.1rem', maxWidth: '750px', marginTop: '10px' }}>
          Have questions about memberships, journal submissions, or conference planning? Contact our team.
        </p>
      </div>

      <div className="grid-cols-2" style={{ gap: '48px', alignItems: 'start' }}>
        {/* Office Details */}
        <div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '24px' }}>Our Offices</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--border-radius-sm)',
                backgroundColor: 'rgba(0, 240, 255, 0.05)',
                border: '1px solid rgba(0, 240, 255, 0.1)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <MapPin size={22} />
              </div>
              <div>
                <h4 style={{ color: 'var(--foreground)', marginBottom: '6px' }}>Greater Noida Office (HQ)</h4>
                <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                  H-41, London Square, Ajnara Panorama, GH-04, Sec-22A, <br />
                  Yamuna Expressway, Near Dankaur, <br />
                  Greater Noida, Uttar Pradesh 203201 INDIA
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--border-radius-sm)',
                backgroundColor: 'rgba(255, 92, 0, 0.05)',
                border: '1px solid rgba(255, 92, 0, 0.1)',
                color: 'var(--secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <MapPin size={22} />
              </div>
              <div>
                <h4 style={{ color: 'var(--foreground)', marginBottom: '6px' }}>Meerut Office</h4>
                <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                  C-40 Saraswati Lok Delhi Road, <br />
                  Meerut, Uttar Pradesh 250002 INDIA
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--border-radius-sm)',
                backgroundColor: 'rgba(0, 240, 255, 0.05)',
                border: '1px solid rgba(0, 240, 255, 0.1)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Mail size={22} />
              </div>
              <div>
                <h4 style={{ color: 'var(--foreground)', marginBottom: '6px' }}>Email Support</h4>
                <p style={{ fontSize: '0.9rem' }}>info@sfive.co.in</p>
                <p style={{ fontSize: '0.85rem' }}>For editorial inquiries: editor@sfive.co.in</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="card">
          <div className="badge badge-purple mb-4">Query Submission</div>
          <h3 style={{ marginBottom: '20px' }}>Send Us a Message</h3>
          
          {formSubmitted ? (
            <div style={{
              backgroundColor: 'rgba(16, 185, 129, 0.05)',
              border: '1px solid var(--success)',
              borderRadius: 'var(--border-radius-md)',
              padding: '32px',
              textAlign: 'center'
            }}>
              <CheckCircle size={44} color="var(--success)" style={{ marginBottom: '16px' }} />
              <h4 style={{ color: 'var(--foreground)', marginBottom: '6px' }}>Message Dispatched</h4>
              <p style={{ fontSize: '0.88rem' }}>
                We have logged your query parameters. An advisor will contact you within 24 hours.
              </p>
              <button
                className="btn btn-secondary mt-6"
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({ name: '', email: '', subject: '', message: '' });
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="you@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., Membership Fee, AIR Submission"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message Details</label>
                <textarea
                  className="form-control"
                  placeholder="Briefly state your requirements or questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-full mt-4">
                Submit Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
