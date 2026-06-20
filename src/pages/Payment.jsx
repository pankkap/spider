import React, { useState } from 'react';
import { CreditCard, CheckCircle, Smartphone, ShieldCheck, HelpCircle } from 'lucide-react';
import paymentQr from '../assets/payment-img.JPG';

export default function Payment() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    utrId: '',
    amount: '',
    purpose: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.utrId || !formData.amount) {
      alert('Please fill out Name, Email, Transaction ID (UTR), and Amount.');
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
          <span>Payment Portal</span>
        </div>
      </div>

      <div className="text-left mb-8">
        <div className="badge badge-orange">Secure Fee Payment</div>
        <h1>Online Fee Settlement</h1>
        <p style={{ fontSize: '1.1rem', maxWidth: '750px', marginTop: '10px' }}>
          Coordinate membership fees, editorial processing fees, or conference registrations securely using UPI transfers.
        </p>
      </div>

      <div className="grid-cols-2" style={{ gap: '48px', alignItems: 'start' }}>
        {/* UPI Details */}
        <div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '24px' }}>UPI Bank Transfer</h2>
          
          <div style={{
            backgroundColor: 'var(--accents-1)',
            border: '1.5px dashed var(--border)',
            borderRadius: 'var(--border-radius-lg)',
            padding: '32px',
            marginBottom: '32px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <h4 style={{ color: 'var(--foreground-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
              Scan QR Code to Pay
            </h4>
            
            <div style={{
              backgroundColor: '#ffffff',
              padding: '12px',
              borderRadius: 'var(--border-radius-md)',
              border: '1.5px solid var(--border)',
              display: 'inline-flex',
              boxShadow: 'var(--shadow-md)',
              marginBottom: '24px'
            }}>
              <img 
                src={paymentQr} 
                alt="UPI Payment QR Code" 
                style={{
                  width: '200px',
                  height: 'auto',
                  objectFit: 'contain',
                  borderRadius: '8px'
                }} 
              />
            </div>

            <h4 style={{ color: 'var(--foreground-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
              Official HDFC VPA (UPI ID)
            </h4>
            <div style={{
              fontSize: '1.05rem',
              color: 'var(--primary)',
              fontFamily: 'monospace',
              fontWeight: '700',
              wordBreak: 'break-all',
              backgroundColor: 'rgba(9, 14, 26, 0.05)',
              padding: '12px 16px',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid var(--border)',
              width: '100%',
              maxWidth: '380px'
            }}>
              Samarthsmartsustainablesolandservic.123@hdfcbank
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--foreground-muted)', marginTop: '12px' }}>
              Ensure exact spelling or scan the code using GPay, PhonePe, Paytm, BHIM, or any banking app.
            </p>
          </div>

          <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--foreground)' }}>Instructions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '0.92rem' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <Smartphone size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
              <div>
                <strong>Step 1: Open UPI App</strong>
                <p style={{ fontSize: '0.85rem' }}>Open BHIM, GPay, PhonePe, Paytm, or your banking app.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <CreditCard size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
              <div>
                <strong>Step 2: Scan QR or Enter VPA ID</strong>
                <p style={{ fontSize: '0.85rem' }}>Scan the QR code above, or choose to pay via UPI ID and enter the VPA address manually.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <ShieldCheck size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
              <div>
                <strong>Step 3: Transfer & Log</strong>
                <p style={{ fontSize: '0.85rem' }}>Execute transfer, record the UTR (Transaction ID), and log it in the confirmation panel.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Confirmation Form */}
        <div className="card">
          <div className="badge badge-purple mb-4">Transaction Notification</div>
          <h3 style={{ marginBottom: '20px' }}>Log Payment Confirmation</h3>
          
          {formSubmitted ? (
            <div style={{
              backgroundColor: 'rgba(16, 185, 129, 0.05)',
              border: '1px solid var(--success)',
              borderRadius: 'var(--border-radius-md)',
              padding: '32px',
              textAlign: 'center'
            }}>
              <CheckCircle size={44} color="var(--success)" style={{ marginBottom: '16px' }} />
              <h4 style={{ color: 'var(--foreground)', marginBottom: '6px' }}>Receipt Registered</h4>
              <p style={{ fontSize: '0.88rem' }}>
                Thank you for submitting UTR receipt details. Our finance audits panel will reconcile the bank log and send your invoice within 24 hours.
              </p>
              <button
                className="btn btn-secondary mt-6"
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({ name: '', email: '', utrId: '', amount: '', purpose: '' });
                }}
              >
                Log Another Payment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Depositor Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name / Institution Name"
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
                  placeholder="contact@university.edu"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="grid-cols-2">
                <div className="form-group">
                  <label className="form-label">Transaction ID (UTR)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="12-digit Ref Number"
                    value={formData.utrId}
                    onChange={(e) => setFormData({ ...formData, utrId: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Amount Paid (INR)</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="e.g., 5000"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Fee Classification</label>
                <select
                  className="form-control"
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  required
                >
                  <option value="">Select Purpose</option>
                  <option value="Institutional Membership">Institutional Membership Fee</option>
                  <option value="Professional Membership">Professional Membership Fee</option>
                  <option value="AIR Journal Processing">AIR Journal Processing Fee</option>
                  <option value="TIGER Journal Processing">TIGER Journal Processing Fee</option>
                  <option value="Conference Registration">Conference / Symposium Fee</option>
                  <option value="Other">Other Consultancy Fee</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary w-full mt-4">
                Register Payment Receipt
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
