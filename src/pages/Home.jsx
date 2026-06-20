import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Briefcase, Cpu, School, GraduationCap, Network, Scale, Layers, BookOpen, Award, Globe, ArrowRight
} from 'lucide-react';

export default function Home() {
  const objectives = [
    {
      icon: <Briefcase size={28} />,
      title: "Industrial Development Promotion",
      desc: "Promoting entrepreneurship, facilitating access to funding and investment, and offering business development support to scale operations."
    },
    {
      icon: <Cpu size={28} />,
      title: "Engineering Research Advancement",
      desc: "Supporting engineering research to drive innovation, hosting symposia and seminars, and funding new technology development."
    },
    {
      icon: <School size={28} />,
      title: "Academic Collaboration",
      desc: "Establishing partnerships with universities and laboratories to bridge academic theories with practical industrial applications."
    },
    {
      icon: <GraduationCap size={28} />,
      title: "Professional Training & Workshops",
      desc: "Offering specialized certifications and upskilling training models for engineers to keep pace with disruptive technology waves."
    },
    {
      icon: <Network size={28} />,
      title: "Industry Networking & Events",
      desc: "Organizing networking forums, exhibitions, and conferences to connect researchers, technocrats, and industrialists."
    },
    {
      icon: <Scale size={28} />,
      title: "Policy Advocacy",
      desc: "Engaging with government bodies and associations to build supportive legal policies and structural development frameworks."
    },
    {
      icon: <Layers size={28} />,
      title: "Industrial Consultancy Services",
      desc: "Providing expertise in process optimization, technology adoption, quality assurance systems, and sustainability standards."
    },
    {
      icon: <BookOpen size={28} />,
      title: "Publications & Dissemination",
      desc: "Publishing leading academic research journals, books, technical manuals, and white papers to share critical insights."
    },
    {
      icon: <Award size={28} />,
      title: "Awards & Recognition",
      desc: "Honoring outstanding individual and institutional researchers who push the limits of technology and industrial research."
    },
    {
      icon: <Globe size={28} />,
      title: "International Collaboration",
      desc: "Fostering global partnerships to exchange technical expertise, secure research grants, and expand trade and academic horizons."
    }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section style={{
        padding: '60px 0 40px',
        position: 'relative',
        zIndex: 2,
        textAlign: 'center'
      }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="badge badge-purple" style={{ margin: '0 auto 20px' }}>Society for the Promotion of Industrial Development and Engineering Research</div>
            <h1 style={{ margin: '0 auto 24px', maxWidth: '900px' }}>
              Advancing engineering research. <br />
              <span style={{ color: 'var(--primary)', textShadow: '0 0 15px rgba(0, 240, 255, 0.2)' }}>Empowering industrial growth.</span>
            </h1>
            <p style={{ fontSize: '1.15rem', maxWidth: '750px', margin: '0 auto 40px' }}>
              SPIDER is a global forum coordinating research partnerships, managing journals, planning international conferences, and offering specialized technological consultancy panels for industry sectors.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link to="/memberships" className="btn btn-primary">
                Join As Member <ArrowRight size={16} />
              </Link>
              <Link to="/publications" className="btn btn-secondary">
                Explore Publications
              </Link>
              <Link to="/contact-us" className="btn btn-accent-orange">
                Contact Advisory
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cyber Mesh Stripe */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(90deg, transparent 0%, var(--primary) 50%, transparent 100%)',
        margin: '20px 0 60px'
      }}></div>

      {/* Objectives Section */}
      <section className="section" style={{ padding: '20px 0 100px' }}>
        <div className="container">
          <div className="text-center mb-8">
            <div className="badge">Key Verticals & Activities</div>
            <h2>Tenets of the SPIDER Ecosystem</h2>
            <p style={{ maxWidth: '650px', margin: '12px auto 0' }}>
              Our organization aligns resources, expertise, and policies to bridge academic innovation with industrial implementation.
            </p>
          </div>

          <div className="grid-cols-2" style={{ gap: '30px', marginTop: '48px' }}>
            {objectives.map((item, index) => (
              <motion.div
                key={index}
                className="card text-left"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--border-radius-md)',
                  backgroundColor: 'rgba(0, 240, 255, 0.05)',
                  border: '1.5px solid rgba(0, 240, 255, 0.1)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  boxShadow: '0 0 12px rgba(0, 240, 255, 0.1)'
                }}>
                  {item.icon}
                </div>
                <h3 className="card-title">{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
