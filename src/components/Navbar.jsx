import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, ChevronRight, Shield } from 'lucide-react';
import './Navbar.css';
import spiderLogo from '../assets/spider-logo.jpg';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [closedMenus, setClosedMenus] = useState({});

  const handleNavbarClick = (e) => {
    const anchor = e.target.closest('a');
    if (anchor) {
      anchor.blur();
    }
  };

  const handleLinkClick = (menuName) => {
    if (menuName) {
      setClosedMenus((prev) => ({ ...prev, [menuName]: true }));
    }
    document.activeElement?.blur();
  };

  const handleMouseLeave = (menuName) => {
    setClosedMenus((prev) => ({ ...prev, [menuName]: false }));
  };

  return (
    <div className="header-wrapper">
      {/* Top Brand Banner */}
      <div className="top-brand-banner">
        <div className="container top-banner-container">
          <Link to="/" className="top-banner-logo-link">
            <img src={spiderLogo} alt="SPIDER Logo" className="top-banner-logo" />
          </Link>
          <div className="top-banner-text-block">
            <div className="top-banner-title">
              Society for Promotion of Industrial Development and
            </div>
            <div className="top-banner-subtitle">
              Engineering Research
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <header className="navbar-header">
        <div className="container">
          <div className="navbar-container" onClick={handleNavbarClick}>
            {/* Left spacer for centering nav-links */}
            <div className="navbar-spacer"></div>

            {/* Navigation Links */}
            <nav>
            <ul className="nav-links">
              <li className="nav-item">
                <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                  About Spider
                </NavLink>
              </li>

              <li 
                className="nav-item"
                onMouseLeave={() => handleMouseLeave('memberships')}
              >
                <span className="nav-link">
                  Memberships <ChevronDown size={14} />
                </span>
                <ul className={`nav-dropdown ${closedMenus['memberships'] ? 'force-closed' : ''}`}>
                  <li>
                    <Link 
                      to="/memberships?tab=institutional" 
                      className="dropdown-link"
                      onClick={() => handleLinkClick('memberships')}
                    >
                      Institutional Membership
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/memberships?tab=professional" 
                      className="dropdown-link"
                      onClick={() => handleLinkClick('memberships')}
                    >
                      Professional Membership
                    </Link>
                  </li>
                </ul>
              </li>

              <li 
                className="nav-item"
                onMouseLeave={() => handleMouseLeave('idart')}
              >
                <span className="nav-link">
                  iDART <ChevronDown size={14} />
                </span>
                <ul className={`nav-dropdown ${closedMenus['idart'] ? 'force-closed' : ''}`}>
                  <li>
                    <Link 
                      to="/idart?tab=registration" 
                      className="dropdown-link"
                      onClick={() => handleLinkClick('idart')}
                    >
                      iDART Registration
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/idart?tab=services" 
                      className="dropdown-link"
                      onClick={() => handleLinkClick('idart')}
                    >
                      iDART Member Services
                    </Link>
                  </li>
                  <li className="sub-dropdown-item">
                    <span className="dropdown-link" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      iDART Engagements <ChevronRight size={12} />
                    </span>
                    <ul className="sub-dropdown-menu">
                      <li>
                        <Link to="/idart?tab=expert-talks" className="dropdown-link" onClick={() => handleLinkClick('idart')}>Expert Talks</Link>
                      </li>
                      <li>
                        <Link to="/idart?tab=guest-lecture" className="dropdown-link" onClick={() => handleLinkClick('idart')}>Guest Lecture</Link>
                      </li>
                      <li>
                        <Link to="/idart?tab=reviewers" className="dropdown-link" onClick={() => handleLinkClick('idart')}>Reviewers</Link>
                      </li>
                      <li>
                        <Link to="/idart?tab=webinar" className="dropdown-link" onClick={() => handleLinkClick('idart')}>Webinar</Link>
                      </li>
                      <li>
                        <Link to="/idart?tab=workshops" className="dropdown-link" onClick={() => handleLinkClick('idart')}>WorkShops</Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>

              <li 
                className="nav-item"
                onMouseLeave={() => handleMouseLeave('publications')}
              >
                <span className="nav-link">
                  Publications <ChevronDown size={14} />
                </span>
                <ul className={`nav-dropdown ${closedMenus['publications'] ? 'force-closed' : ''}`}>
                  <li className="sub-dropdown-item">
                    <span className="dropdown-link" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      Journals <ChevronRight size={12} />
                    </span>
                    <ul className="sub-dropdown-menu">
                      <li>
                        <Link to="/publications?tab=air" className="dropdown-link" onClick={() => handleLinkClick('publications')}>AIR Journal</Link>
                      </li>
                      <li>
                        <Link to="/publications?tab=tiger" className="dropdown-link" onClick={() => handleLinkClick('publications')}>TIGER Journal</Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link to="/publications?tab=conferences" className="dropdown-link" onClick={() => handleLinkClick('publications')}>Conferences</Link>
                  </li>
                  <li>
                    <Link to="/publications?tab=books" className="dropdown-link" onClick={() => handleLinkClick('publications')}>Authored & Edited Books</Link>
                  </li>
                  <li>
                    <Link to="/publications?tab=papers" className="dropdown-link" onClick={() => handleLinkClick('publications')}>White & Technical Papers</Link>
                  </li>
                  <li className="sub-dropdown-item">
                    <span className="dropdown-link" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      IPR <ChevronRight size={12} />
                    </span>
                    <ul className="sub-dropdown-menu">
                      <li>
                        <Link to="/publications?tab=ipr-workshops" className="dropdown-link" onClick={() => handleLinkClick('publications')}>Workshops</Link>
                      </li>
                      <li>
                        <Link to="/publications?tab=patents" className="dropdown-link" onClick={() => handleLinkClick('publications')}>Patents</Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link to="/publications?tab=datasets" className="dropdown-link" onClick={() => handleLinkClick('publications')}>Data Set Platform</Link>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <NavLink to="/awards" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                  Awards
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink to="/contact-us" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                  Contact US
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="navbar-ctas">
            <Link to="/payment" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
              Make Payment
            </Link>
          </div>
        </div>
      </div>
    </header>
    </div>
  );
}
