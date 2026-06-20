import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Settings, Users, Video, Calendar, Shield, Search, CheckCircle } from 'lucide-react';
import idartHeader from '../assets/idart-header.png';

export default function Idart() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTabQuery = searchParams.get('tab') || 'registration';
  const [activeTab, setActiveTab] = useState(activeTabQuery);

  // Form State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    emailAddress: '',
    discipline: '',
    affiliation: '',
    researchKeywords: '',
    bioSummary: ''
  });

  useEffect(() => {
    if ([
      'registration', 'services', 'expert-talks', 'guest-lecture', 'reviewers', 'webinar', 'workshops'
    ].includes(activeTabQuery)) {
      setActiveTab(activeTabQuery);
    }
  }, [activeTabQuery]);

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setSearchParams({ tab: tabName });
    // Reset form submission view if switching back
    if (tabName === 'registration') {
      setFormSubmitted(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.emailAddress || !formData.discipline) {
      alert('Please fill in Name, Email, and Discipline.');
      return;
    }
    setFormSubmitted(true);
  };

  return (
    <div className="container fade-in" style={{ padding: '40px 24px 100px' }}>
      {/* Breadcrumbs */}
      <div className="breadcrumbs-banner text-left">
        <div className="breadcrumbs">
          <span>Home</span>
          <span>&gt;</span>
          <span>iDART Registry</span>
          <span>&gt;</span>
          <span>{activeTab.replace('-', ' ')}</span>
        </div>
      </div>

      <div className="grid-cols-2" style={{ gap: '48px', alignItems: 'center', marginBottom: '40px' }}>
        <div className="text-left">
          <div className="badge badge-purple">International Registry</div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>iDART Hub</h1>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--foreground-muted)' }}>
            International Directory of Academicians, Researchers, and Technocrats. Register your professional profile and participate in global expert panels.
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img 
            src={idartHeader} 
            alt="iDART Global Academic Network" 
            style={{ 
              width: '100%', 
              maxWidth: '480px', 
              height: 'auto', 
              borderRadius: 'var(--border-radius-lg)', 
              boxShadow: 'var(--shadow-md)',
              border: '1.5px solid var(--border)'
            }} 
          />
        </div>
      </div>

      <div className="tabs-container">
        {/* Tab Selection */}
        <div className="tabs-list">
          <button
            className={`tab-btn ${activeTab === 'registration' ? 'active' : ''}`}
            onClick={() => handleTabChange('registration')}
          >
            <span>iDART Registration</span>
            <FileText size={16} />
          </button>
          <button
            className={`tab-btn ${activeTab === 'services' ? 'active' : ''}`}
            onClick={() => handleTabChange('services')}
          >
            <span>Member Services</span>
            <Settings size={16} />
          </button>
          
          <div className="sidebar-heading">
            Engagements
          </div>

          <button
            className={`tab-btn ${activeTab === 'expert-talks' ? 'active' : ''}`}
            onClick={() => handleTabChange('expert-talks')}
          >
            <span>Expert Talks</span>
            <Users size={16} />
          </button>
          <button
            className={`tab-btn ${activeTab === 'guest-lecture' ? 'active' : ''}`}
            onClick={() => handleTabChange('guest-lecture')}
          >
            <span>Guest Lecture</span>
            <Shield size={16} />
          </button>
          <button
            className={`tab-btn ${activeTab === 'reviewers' ? 'active' : ''}`}
            onClick={() => handleTabChange('reviewers')}
          >
            <span>Reviewers Panel</span>
            <Search size={16} />
          </button>
          <button
            className={`tab-btn ${activeTab === 'webinar' ? 'active' : ''}`}
            onClick={() => handleTabChange('webinar')}
          >
            <span>Webinars</span>
            <Video size={16} />
          </button>
          <button
            className={`tab-btn ${activeTab === 'workshops' ? 'active' : ''}`}
            onClick={() => handleTabChange('workshops')}
          >
            <span>Workshops</span>
            <Calendar size={16} />
          </button>
        </div>

        {/* Tab Panels */}
        <div className="tab-content-panel text-left">
          <AnimatePresence mode="wait">
            {activeTab === 'registration' && (
              <motion.div
                key="registration"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge">Registry Registration</div>
                <h2 style={{ marginBottom: '16px' }}>Register in iDART</h2>
                <p style={{ marginBottom: '28px' }}>
                  iDART acts as a comprehensive database cataloging research backgrounds, patent lists, and profile logs. Once approved, you can coordinate collaborative R&D bids and review peer articles.
                </p>

                {formSubmitted ? (
                  <div style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.05)',
                    border: '1.5px solid var(--success)',
                    borderRadius: 'var(--border-radius-lg)',
                    padding: '40px',
                    textAlign: 'center'
                  }}>
                    <CheckCircle size={48} color="var(--success)" style={{ marginBottom: '16px' }} />
                    <h3 style={{ color: 'var(--foreground)', marginBottom: '8px' }}>Profile Submitted Successfully</h3>
                    <p style={{ maxWidth: '500px', margin: '0 auto' }}>
                      Thank you for submitting your directory credentials. The SPIDER registration panel will review your publications and affiliate details within 3-5 business days.
                    </p>
                    <button
                      className="btn btn-secondary mt-6"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({ fullName: '', emailAddress: '', discipline: '', affiliation: '', researchKeywords: '', bioSummary: '' });
                      }}
                    >
                      Register Another Profile
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} style={{
                    backgroundColor: 'rgba(255,255,255,0.01)',
                    padding: '32px',
                    borderRadius: 'var(--border-radius-lg)',
                    border: '1px solid var(--border)'
                  }}>
                    <div className="grid-cols-2">
                      <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Dr. / Prof. / Er. Name"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="work@university.edu"
                          value={formData.emailAddress}
                          onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid-cols-2">
                      <div className="form-group">
                        <label className="form-label">Primary Discipline</label>
                        <select
                          className="form-control"
                          value={formData.discipline}
                          onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                          required
                        >
                          <option value="">Select Academic Branch</option>
                          <option value="Computer Science">Computer Science & AI</option>
                          <option value="Electrical Engineering">Electrical & Electronics</option>
                          <option value="Mechanical Engineering">Mechanical & Industrial</option>
                          <option value="Civil Engineering">Civil & Structural</option>
                          <option value="Bio-engineering">Bio-engineering & Healthcare</option>
                          <option value="Economics">Economics & Development</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Current Affiliation</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Institution or University name"
                          value={formData.affiliation}
                          onChange={(e) => setFormData({ ...formData, affiliation: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Research Keywords</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g., Deep Learning, Smart Grids, Fluid Dynamics, Materials Science"
                        value={formData.researchKeywords}
                        onChange={(e) => setFormData({ ...formData, researchKeywords: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Profile Biography / Abstract</label>
                      <textarea
                        className="form-control"
                        placeholder="Provide a brief summary of your patents, research publications, or industrial achievements..."
                        value={formData.bioSummary}
                        onChange={(e) => setFormData({ ...formData, bioSummary: e.target.value })}
                      ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary w-full mt-4">
                      Submit Directory Registration
                    </button>
                  </form>
                )}
              </motion.div>
            )}

            {activeTab === 'services' && (
              <motion.div
                key="services"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge badge-orange">Expertise Sourcing</div>
                <h2 style={{ marginBottom: '16px' }}>iDART Member Services</h2>
                <p style={{ marginBottom: '24px' }}>
                  Our registry directory goes beyond simple listings, coordinating several active services for registered researchers and industry stakeholders:
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ borderLeft: '3px solid var(--primary)', paddingLeft: '20px' }}>
                    <h4 style={{ color: 'var(--foreground)' }}>1. Expertise Identification</h4>
                    <p style={{ fontSize: '0.92rem' }}>We connect industrialists looking for engineering consultants with researchers specializing in those fields. This ensures rapid project scoping and technical resolution.</p>
                  </div>
                  <div style={{ borderLeft: '3px solid var(--secondary)', paddingLeft: '20px' }}>
                    <h4 style={{ color: 'var(--foreground)' }}>2. Resource and Lab Sharing</h4>
                    <p style={{ fontSize: '0.92rem' }}>Connecting members with testing laboratories, high-tech spectrometers, or academic computing grids hosted by other institutional members of the SPIDER network.</p>
                  </div>
                  <div style={{ borderLeft: '3px solid var(--primary)', paddingLeft: '20px' }}>
                    <h4 style={{ color: 'var(--foreground)' }}>3. International Grant Advisories</h4>
                    <p style={{ fontSize: '0.92rem' }}>Guiding technocrats through research funding processes, assisting with joint application filings, and advising on multi-national cooperation parameters.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'expert-talks' && (
              <motion.div
                key="expert-talks"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge badge-purple">Scientific Dissemination</div>
                <h2 style={{ marginBottom: '16px' }}>Expert Talks</h2>
                <p>
                  iDART members deliver expert talks focused on explaining contemporary cutting-edge scientific paradigms. Hosted by educational centers or research clusters, these lectures share deep theoretical advancements and practical applications, providing high-quality professional development.
                </p>
              </motion.div>
            )}

            {activeTab === 'guest-lecture' && (
              <motion.div
                key="guest-lecture"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge">University Linkages</div>
                <h2 style={{ marginBottom: '16px' }}>Guest Lectures</h2>
                <p>
                  We coordinate distinguished academicians and industry professionals from our iDART registry to deliver custom guest lectures in universities. These lectures expose engineering students to real-world deployment challenges, industrial case studies, and modern standards, enhancing traditional classroom education.
                </p>
              </motion.div>
            )}

            {activeTab === 'reviewers' && (
              <motion.div
                key="reviewers"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge badge-orange">Quality Control</div>
                <h2 style={{ marginBottom: '16px' }}>Reviewers Panel</h2>
                <p>
                  iDART experts engage with SPIDER as article referees and peer-reviewers. They assess scientific integrity, experimental setups, and mathematical proofs for research papers submitted to the AIR and TIGER journals, maintaining rigorous academic standards.
                </p>
              </motion.div>
            )}

            {activeTab === 'webinar' && (
              <motion.div
                key="webinar"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge badge-purple">Webcast Seminars</div>
                <h2 style={{ marginBottom: '16px' }}>Webinars</h2>
                <p>
                  Our webinars are live, internet-based seminars presenting breakthroughs in disruptive systems like generative AI, quantum circuits, or clean energy grids. These online sessions allow researchers worldwide to discuss developments, ask questions, and collaborate remotely.
                </p>
              </motion.div>
            )}

            {activeTab === 'workshops' && (
              <motion.div
                key="workshops"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge">Practical Training</div>
                <h2 style={{ marginBottom: '16px' }}>Workshops</h2>
                <p>
                  iDART workshops provide practical, hands-on tutorials. Ranging from statistical modeling to hardware interfacing, these sessions emphasize active skills development, coding exercises, and machinery configurations.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
