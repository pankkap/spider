import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Globe, Users, Shield, Cpu, Database, Award, ArrowRight, Share2 } from 'lucide-react';
import publicationsHeader from '../assets/publications-header.png';

export default function Publications() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTabQuery = searchParams.get('tab') || 'air';
  const [activeTab, setActiveTab] = useState(activeTabQuery);

  useEffect(() => {
    if ([
      'air', 'tiger', 'conferences', 'books', 'papers', 'ipr-workshops', 'patents', 'datasets'
    ].includes(activeTabQuery)) {
      setActiveTab(activeTabQuery);
    }
  }, [activeTabQuery]);

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setSearchParams({ tab: tabName });
  };

  return (
    <div className="container fade-in" style={{ padding: '40px 24px 100px' }}>
      {/* Breadcrumbs */}
      <div className="breadcrumbs-banner text-left">
        <div className="breadcrumbs">
          <span>Home</span>
          <span>&gt;</span>
          <span>Publications Hub</span>
          <span>&gt;</span>
          <span>{activeTab.toUpperCase()}</span>
        </div>
      </div>

      <div className="grid-cols-2" style={{ gap: '48px', alignItems: 'center', marginBottom: '40px' }}>
        <div className="text-left">
          <div className="badge badge-purple">Research & Libraries</div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Publications & IPR Portal</h1>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--foreground-muted)' }}>
            Explore our peer-reviewed journals, book publishing pipelines, conference organizing frameworks, and Intellectual Property filing advisories.
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img 
            src={publicationsHeader} 
            alt="Publications and Research Library" 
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
        {/* Tab List */}
        <div className="tabs-list">
          <div className="sidebar-heading">
            Scholarly Journals
          </div>
          <button
            className={`tab-btn ${activeTab === 'air' ? 'active' : ''}`}
            onClick={() => handleTabChange('air')}
          >
            <span>AIR Journal</span>
            <Cpu size={16} />
          </button>
          <button
            className={`tab-btn ${activeTab === 'tiger' ? 'active' : ''}`}
            onClick={() => handleTabChange('tiger')}
          >
            <span>TIGER Journal</span>
            <Globe size={16} />
          </button>

          <div className="sidebar-heading">
            Compilations & Papers
          </div>
          <button
            className={`tab-btn ${activeTab === 'conferences' ? 'active' : ''}`}
            onClick={() => handleTabChange('conferences')}
          >
            <span>Conferences</span>
            <Users size={16} />
          </button>
          <button
            className={`tab-btn ${activeTab === 'books' ? 'active' : ''}`}
            onClick={() => handleTabChange('books')}
          >
            <span>Authored & Edited Books</span>
            <BookOpen size={16} />
          </button>
          <button
            className={`tab-btn ${activeTab === 'papers' ? 'active' : ''}`}
            onClick={() => handleTabChange('papers')}
          >
            <span>White & Tech Papers</span>
            <Share2 size={16} />
          </button>

          <div className="sidebar-heading">
            IP & Assets
          </div>
          <button
            className={`tab-btn ${activeTab === 'ipr-workshops' ? 'active' : ''}`}
            onClick={() => handleTabChange('ipr-workshops')}
          >
            <span>IPR Workshops</span>
            <Shield size={16} />
          </button>
          <button
            className={`tab-btn ${activeTab === 'patents' ? 'active' : ''}`}
            onClick={() => handleTabChange('patents')}
          >
            <span>Patents Advisory</span>
            <Award size={16} />
          </button>
          <button
            className={`tab-btn ${activeTab === 'datasets' ? 'active' : ''}`}
            onClick={() => handleTabChange('datasets')}
          >
            <span>Dataset Platform</span>
            <Database size={16} />
          </button>
        </div>

        {/* Tab Panels */}
        <div className="tab-content-panel text-left">
          <AnimatePresence mode="wait">
            {activeTab === 'air' && (
              <motion.div
                key="air"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge badge-purple">Open Access Computer Science Journal</div>
                <h2 style={{ marginBottom: '16px' }}>AIR: Artificial Intelligence Research Journal</h2>
                <p style={{ marginBottom: '24px' }}>
                  Artificial Intelligence Research (AIR) is a peer-reviewed, open-access journal focusing on AI models, theories, and real-world applications. The journal is committed to reproducible science, encouraging authors to share datasets and code libraries.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', fontSize: '0.9rem' }}>
                  <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: 'var(--border-radius-md)', backgroundColor: 'rgba(255,255,255,0.01)' }}>
                    <h4 style={{ color: 'var(--primary)', marginBottom: '8px' }}>Research Scope</h4>
                    <p style={{ fontSize: '0.85rem' }}>Original papers on machine learning models, evolutionary algorithms, robotics path-finding, computer vision neural layers, NLP parameters, and cognitive science models.</p>
                  </div>
                  <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: 'var(--border-radius-md)', backgroundColor: 'rgba(255,255,255,0.01)' }}>
                    <h4 style={{ color: 'var(--primary)', marginBottom: '8px' }}>Empirical Application Studies</h4>
                    <p style={{ fontSize: '0.85rem' }}>Evaluating AI deployment in diagnostics healthcare pipelines, predictive economic trading, logistics vehicle control, and automated cybersecurity threats prevention.</p>
                  </div>
                  <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: 'var(--border-radius-md)', backgroundColor: 'rgba(255,255,255,0.01)' }}>
                    <h4 style={{ color: 'var(--primary)', marginBottom: '8px' }}>Reviews & Surveys</h4>
                    <p style={{ fontSize: '0.85rem' }}>Authoritative meta-reviews outlining theoretical paradigms, compiler performance logs, and future avenues in compute-constrained learning settings.</p>
                  </div>
                  <div style={{ padding: '20px', border: '1px solid var(--border)', borderRadius: 'var(--border-radius-md)', backgroundColor: 'rgba(255,255,255,0.01)' }}>
                    <h4 style={{ color: 'var(--primary)', marginBottom: '8px' }}>Technical Communications</h4>
                    <p style={{ fontSize: '0.85rem' }}>Compact papers documenting dataset compilations, benchmark suites, and training hyperparameter grids for quick dissemination.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'tiger' && (
              <motion.div
                key="tiger"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge">Developmental Economics Journal</div>
                <h2 style={{ marginBottom: '16px' }}>TIGER: The Indian & Global Economic Review</h2>
                <p style={{ marginBottom: '24px' }}>
                  TIGER is a research journal analyzing economic shifts and policy implementations, with specific emphasis on the Indian economy's integration into global supply chains.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ borderLeft: '3px solid var(--secondary)', paddingLeft: '16px' }}>
                    <h4 style={{ color: 'var(--foreground)' }}>Quantitative & Econometric Analyses</h4>
                    <p style={{ fontSize: '0.88rem' }}>Publishing rigorous empirical models mapping agricultural yields, interest rate policies, trade volume dependencies, and consumer price indices.</p>
                  </div>
                  <div style={{ borderLeft: '3px solid var(--primary)', paddingLeft: '16px' }}>
                    <h4 style={{ color: 'var(--foreground)' }}>Sectoral Reform Studies</h4>
                    <p style={{ fontSize: '0.88rem' }}>Investigating growth inhibitors in manufacturing zones, credit availability across banks, and digital infrastructure adoption in rural networks.</p>
                  </div>
                  <div style={{ borderLeft: '3px solid var(--secondary)', paddingLeft: '16px' }}>
                    <h4 style={{ color: 'var(--foreground)' }}>Inclusive Growth & Disparities</h4>
                    <p style={{ fontSize: '0.88rem' }}>Tracking income distribution indices, basic healthcare delivery metrics, labor force shifts, and sustainable development parameters.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'conferences' && (
              <motion.div
                key="conferences"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge badge-purple">Academic Events Management</div>
                <h2 style={{ marginBottom: '16px' }}>Conferences (IEEE, Springer, etc.)</h2>
                <p style={{ marginBottom: '20px' }}>
                  SPIDER specializes in the planning, logistics, review, and publication coordination of international conferences, symposia, and academic workshops.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '20px', fontSize: '0.92rem' }}>
                  <li><strong>Strategic Planning:</strong> Themes definition, budget allocations, paper call timelines.</li>
                  <li><strong>Venue Selection & Logistics:</strong> Virtual grids setup, hall reservations, and AV coordination.</li>
                  <li><strong>Keynote & Speaker Liaison:</strong> Inviting global technocrats, organizing travel itineraries.</li>
                  <li><strong>Sponsorship:</strong> Securing research grants, matching tech sponsors with events.</li>
                  <li><strong>Peer-review workflow:</strong> Setting up double-blind reviewer lists for high-quality proceedings.</li>
                </ul>
              </motion.div>
            )}

            {activeTab === 'books' && (
              <motion.div
                key="books"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge badge-orange">Compilations & Monographs</div>
                <h2 style={{ marginBottom: '16px' }}>Authored & Edited Books support</h2>
                <p style={{ marginBottom: '24px' }}>
                  We facilitate iDART members in writing and editing books detailing contemporary and disruptive technical solutions.
                </p>

                <div className="grid-cols-2" style={{ gap: '20px' }}>
                  <div style={{ padding: '24px', backgroundColor: 'rgba(255,255,255,0.01)', border: '1px solid var(--border)', borderRadius: 'var(--border-radius-md)' }}>
                    <h4 style={{ color: 'var(--foreground)', marginBottom: '8px' }}>Authored Monographs</h4>
                    <p style={{ fontSize: '0.88rem' }}>Books written by a single expert outlining their proprietary algorithms, field theories, or structural engineering manuals.</p>
                  </div>
                  <div style={{ padding: '24px', backgroundColor: 'rgba(255,255,255,0.01)', border: '1px solid var(--border)', borderRadius: 'var(--border-radius-md)' }}>
                    <h4 style={{ color: 'var(--foreground)', marginBottom: '8px' }}>Edited Compilations</h4>
                    <p style={{ fontSize: '0.88rem' }}>Curated volumes compiled by one or more editors who coordinate research chapters from diverse international authors surrounding a tech vertical.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'papers' && (
              <motion.div
                key="papers"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge">Standards Development</div>
                <h2 style={{ marginBottom: '16px' }}>White Papers & Technical Papers</h2>
                <p style={{ marginBottom: '20px' }}>
                  SPIDER supports members in draft coordination and layout polishing for two key document classifications:
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '20px', fontSize: '0.92rem' }}>
                  <li><strong>White Papers:</strong> Authoritative briefings analyzing key industrial challenges (e.g., cloud security protocols, factory automation standards) and proposing strategic solutions.</li>
                  <li><strong>Technical Papers:</strong> Detailed scientific reports presenting structural calculations, mathematical proofs, simulation code results, or hardware benchmark results.</li>
                </ul>
              </motion.div>
            )}

            {activeTab === 'ipr-workshops' && (
              <motion.div
                key="ipr-workshops"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge badge-purple">Intellectual Property Education</div>
                <h2 style={{ marginBottom: '16px' }}>IPR Workshops</h2>
                <p>
                  SPIDER, in coordination with legal panels, organizes Intellectual Property Rights (IPR) workshops. These training bootcamps are designed to build a culture of innovation respect, helping technocrats understand the legal mechanisms to defend and commercialize their creations.
                </p>
              </motion.div>
            )}

            {activeTab === 'patents' && (
              <motion.div
                key="patents"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge badge-orange">Asset Protection</div>
                <h2 style={{ marginBottom: '16px' }}>Patents Advisory Services</h2>
                <p style={{ marginBottom: '24px' }}>
                  We advise iDART members on the filing, documentation, and coordination of national, regional, and international patents:
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.92rem' }}>
                  <div style={{ padding: '16px', border: '1px solid var(--border)', borderRadius: 'var(--border-radius-md)' }}>
                    <strong>Application Prep:</strong> Guidance on drafting patent claims, explaining technical utility, and creating design figures.
                  </div>
                  <div style={{ padding: '16px', border: '1px solid var(--border)', borderRadius: 'var(--border-radius-md)' }}>
                    <strong>Patent Cooperation Treaty (PCT):</strong> Streamlining filings to protect your technology in multiple countries with a single unified initial application.
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'datasets' && (
              <motion.div
                key="datasets"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="badge">Data Architectures</div>
                <h2 style={{ marginBottom: '16px' }}>Data Set Platform</h2>
                <p style={{ marginBottom: '20px' }}>
                  We advise research teams on formatting, publishing, and preprocessing datasets to facilitate collaborative empirical research. We encourage hosting open-source datasets in public repositories.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingLeft: '20px', fontSize: '0.92rem' }}>
                  <li><strong>Dataset Preprocessing:</strong> Guidelines for cleaning duplicate cells, normalizing metrics, scaling variables, and managing missing values.</li>
                  <li><strong>Structure Formats:</strong> Categorizing and compiling structured (CSV, JSON) and unstructured (raw texts, spectrograms, image grids) data.</li>
                  <li><strong>Compliance & Privacy:</strong> Ensuring anonymization and obtaining institutional permissions prior to open release.</li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
