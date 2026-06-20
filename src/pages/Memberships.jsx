import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Users, CheckCircle, Network, Award, Shield, FileText, Gift, Heart } from 'lucide-react';

export default function Memberships() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTabQuery = searchParams.get('tab') || 'institutional';
  const [activeTab, setActiveTab] = useState(activeTabQuery);

  useEffect(() => {
    if (activeTabQuery === 'institutional' || activeTabQuery === 'professional') {
      setActiveTab(activeTabQuery);
    }
  }, [activeTabQuery]);

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setSearchParams({ tab: tabName });
  };

  const institutionalBenefits = [
    {
      icon: <BookOpen size={20} />,
      title: "Benefits and Services",
      desc: "Access to research databases, journals, publications, and registration discounts on training sessions."
    },
    {
      icon: <Network size={20} />,
      title: "Networking and Collaboration",
      desc: "Joint research projects, student exchange pathways, and shared knowledge databases with international universities."
    },
    {
      icon: <Users size={20} />,
      title: "Professional Development",
      desc: "Continuing education credits, curriculum design advice, and workshops for university faculty and researchers."
    },
    {
      icon: <Shield size={20} />,
      title: "Advocacy and Representation",
      desc: "Advocating for institutional interests on tech policy, funding boards, and governmental research mandates."
    },
    {
      icon: <FileText size={20} />,
      title: "Resource Access",
      desc: "Exclusive access to specialized tools, computer simulators, and high-performance computing clusters."
    },
    {
      icon: <Award size={20} />,
      title: "Recognition and Visibility",
      desc: "Enhanced global profile for your institution through listings, speaking opportunities, and research citations."
    }
  ];

  const professionalBenefits = [
    {
      icon: <Network size={20} />,
      title: "Global Networking",
      desc: "Access to a global directory of technocrats, researchers, and academic peers sharing your vertical focus."
    },
    {
      icon: <Users size={20} />,
      title: "Skill Enhancement",
      desc: "Priority slots in webinars, technical bootcamps, and certifications under contemporary engineering stacks."
    },
    {
      icon: <FileText size={20} />,
      title: "Publications and Reviewing",
      desc: "Guaranteed subscription to journals, with pathways to join editorial review boards or submit technical manuscripts."
    },
    {
      icon: <Shield size={20} />,
      title: "Advocacy & Standards",
      desc: "Lobbying for tech job creation and engineering compliance models, plus guidelines for ethical engineering practices."
    },
    {
      icon: <Gift size={20} />,
      title: "Career & Software Discounts",
      desc: "Member-only discounts on software toolkits, professional liability insurance, and international conferences."
    },
    {
      icon: <Heart size={20} />,
      title: "Community Committees",
      desc: "Participate in task force committees, mentor younger engineers, and direct local student chapters."
    }
  ];

  return (
    <div className="container fade-in" style={{ padding: '40px 24px 100px' }}>
      {/* Breadcrumbs */}
      <div className="breadcrumbs-banner text-left">
        <div className="breadcrumbs">
          <span>Home</span>
          <span>&gt;</span>
          <span>Memberships</span>
          <span>&gt;</span>
          <span>{activeTab === 'institutional' ? 'Institutional Program' : 'Professional Program'}</span>
        </div>
      </div>

      <div className="text-left mb-8">
        <div className="badge badge-orange">SPIDER Memberships</div>
        <h1>Membership Directories</h1>
        <p style={{ fontSize: '1.1rem', maxWidth: '750px', marginTop: '10px' }}>
          Affiliate your university, research lab, or individual profile to expand your network, access leading journals, and join global engineering initiatives.
        </p>
      </div>

      <div className="tabs-container">
        {/* Tab List */}
        <div className="tabs-list">
          <button
            className={`tab-btn ${activeTab === 'institutional' ? 'active' : ''}`}
            onClick={() => handleTabChange('institutional')}
          >
            <span>Institutional Membership</span>
            <Users size={16} />
          </button>
          <button
            className={`tab-btn ${activeTab === 'professional' ? 'active' : ''}`}
            onClick={() => handleTabChange('professional')}
          >
            <span>Professional Membership</span>
            <BookOpen size={16} />
          </button>

          {/* Call to action card */}
          <div className="card text-left mt-6" style={{ padding: '24px', borderStyle: 'dashed' }}>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '8px', color: 'var(--primary)' }}>Ready to Apply?</h4>
            <p style={{ fontSize: '0.88rem', marginBottom: '16px' }}>
              Submit your credentials via our iDART registry portal.
            </p>
            <Link to="/idart?tab=registration" className="btn btn-primary w-full" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
              Register Profile
            </Link>
          </div>
        </div>

        {/* Tab Content Panels */}
        <div className="tab-content-panel text-left">
          <AnimatePresence mode="wait">
            {activeTab === 'institutional' ? (
              <motion.div
                key="institutional"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge badge-purple">Academic & Corporate Affiliation</div>
                <h2 style={{ marginBottom: '16px', fontSize: '1.8rem' }}>Institutional Membership</h2>
                <p style={{ marginBottom: '32px' }}>
                  Institutional membership establishes a formal structural relationship between a university, R&D organization, or industry body and the SPIDER network. It enables cross-border collaboration and provides resource access that would otherwise be cost-prohibitive.
                </p>

                <div className="grid-cols-2" style={{ gap: '24px' }}>
                  {institutionalBenefits.map((item, idx) => (
                    <div key={idx} style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--border-radius-md)',
                      padding: '24px',
                      display: 'flex',
                      gap: '16px'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: 'var(--border-radius-sm)',
                        backgroundColor: 'rgba(0, 240, 255, 0.05)',
                        border: '1px solid rgba(0, 240, 255, 0.1)',
                        color: 'var(--primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        {item.icon}
                      </div>
                      <div>
                        <h4 style={{ fontSize: '1.05rem', color: 'var(--foreground)', marginBottom: '6px' }}>{item.title}</h4>
                        <p style={{ fontSize: '0.88rem' }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="professional"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge">Individual Technocrats & Researchers</div>
                <h2 style={{ marginBottom: '16px', fontSize: '1.8rem' }}>Professional Membership</h2>
                <p style={{ marginBottom: '32px' }}>
                  Professional membership coordinates career support and research placement for individual engineers, researchers, and technocrats. Directed through iDART, this membership grants you access to an elite professional community.
                </p>

                <div className="grid-cols-2" style={{ gap: '24px' }}>
                  {professionalBenefits.map((item, idx) => (
                    <div key={idx} style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--border-radius-md)',
                      padding: '24px',
                      display: 'flex',
                      gap: '16px'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: 'var(--border-radius-sm)',
                        backgroundColor: 'rgba(255, 92, 0, 0.05)',
                        border: '1px solid rgba(255, 92, 0, 0.1)',
                        color: 'var(--secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        {item.icon}
                      </div>
                      <div>
                        <h4 style={{ fontSize: '1.05rem', color: 'var(--foreground)', marginBottom: '6px' }}>{item.title}</h4>
                        <p style={{ fontSize: '0.88rem' }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
