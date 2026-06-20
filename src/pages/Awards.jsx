import React from 'react';
import { Award, Shield, Star, Users } from 'lucide-react';

export default function Awards() {
  const awardsList = [
    {
      icon: <Award size={32} />,
      title: "iDART Outstanding Member Award",
      desc: "Recognizing individual researchers and academicians who have contributed significant patents, journal papers, or curriculum changes."
    },
    {
      icon: <Star size={32} />,
      title: "Industrial Innovation Fellowship",
      desc: "Awarded to technologists and start-up founders whose engineering systems have driven optimization in factories or supply chains."
    },
    {
      icon: <Shield size={32} />,
      title: "Young Engineering Researcher Medal",
      desc: "Encouraging early-career postgraduates or research assistants demonstrating promising breakthroughs in computer science or mechanical design."
    },
    {
      icon: <Users size={32} />,
      title: "Institutional Academic Leader Shield",
      desc: "Honoring universities and laboratories who facilitate active industry linkages, internships, and data-sharing agreements."
    }
  ];

  return (
    <div className="container fade-in" style={{ padding: '40px 24px 100px', textAlign: 'left' }}>
      {/* Breadcrumbs */}
      <div className="breadcrumbs-banner">
        <div className="breadcrumbs">
          <span>Home</span>
          <span>&gt;</span>
          <span>Awards</span>
        </div>
      </div>

      <div className="text-left mb-8">
        <div className="badge">Accolades & Recognition</div>
        <h1>Awards & Fellowships</h1>
        <p style={{ fontSize: '1.1rem', maxWidth: '750px', marginTop: '10px' }}>
          SPIDER institutes awards programs to honor researchers and industrial organizations whose innovations have significantly contributed to society and engineering advancements.
        </p>
      </div>

      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.01)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--border-radius-lg)',
        padding: '40px',
        marginBottom: '48px'
      }}>
        <div className="badge badge-purple">Motivating Excellence</div>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>iDART Recognition Initiative</h2>
        <p style={{ maxWidth: '800px', fontSize: '1rem', lineHeight: '1.7' }}>
          By creating special accolades dedicated to iDART registry members, SPIDER highlights key accomplishments in research, patent design, and community guidance. These rewards serve as professional motivators and showcase scientific models that can be scaled worldwide.
        </p>
      </div>

      <div className="grid-cols-2" style={{ gap: '24px' }}>
        {awardsList.map((award, index) => (
          <div key={index} className="card">
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: 'var(--border-radius-md)',
              backgroundColor: 'rgba(255, 92, 0, 0.05)',
              border: '1px solid rgba(255, 92, 0, 0.1)',
              color: 'var(--secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '24px'
            }}>
              {award.icon}
            </div>
            <h3 className="card-title" style={{ fontSize: '1.25rem' }}>{award.title}</h3>
            <p style={{ fontSize: '0.92rem' }}>{award.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
