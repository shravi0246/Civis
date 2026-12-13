import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Emergency.css';

const helplines = [
    {
        title: 'Police Control Room',
        badge: 'Urgent',
        description: 'For instant armed police response, theft in progress, violence, or immediate personal safety protection.',
        number: '100',
        label: 'Call 100 / 911',
        copyLabel: 'Police Control Room',
        categories: 'police',
        accent: true
    },
    {
        title: 'Medical Ambulance',
        badge: 'Hospital',
        description: 'For urgent medical emergencies, serious physical injuries, road accidents, and paramedic dispatch.',
        number: '102',
        label: 'Call 102',
        copyLabel: 'Ambulance Helpline',
        categories: 'medical',
        accent: false
    },
    {
        title: 'Women Safety Helpline',
        badge: '24/7 Helpline',
        description: 'Dedicated round-the-clock helpline for women in distress, stalking, harassment, or domestic threat situations.',
        number: '1091',
        label: 'Call 1091',
        copyLabel: 'Women Safety Helpline',
        categories: 'women',
        accent: true
    },
    {
        title: 'National Emergency Number',
        badge: 'Unified 112',
        description: 'Single integrated emergency response system connecting police, fire services, and medical dispatch.',
        number: '112',
        label: 'Call 112',
        copyLabel: 'Unified Emergency 112',
        categories: 'police medical fire',
        accent: false
    },
    {
        title: 'Cyber Crime Helpline',
        badge: 'Financial Fraud',
        description: 'Immediate reporting of unauthorized bank debit, UPI fraud, phishing scams, and digital identity blackmail.',
        number: '1930',
        label: 'Call 1930',
        copyLabel: 'Cyber Crime Helpline',
        categories: 'cyber',
        accent: false
    },
    {
        title: 'Fire & Rescue Services',
        badge: 'Fire Safety',
        description: 'Emergency fire suppression, building rescue, gas leaks, and industrial hazard containment.',
        number: '101',
        label: 'Call 101',
        copyLabel: 'Fire Brigade',
        categories: 'fire',
        accent: false
    },
    {
        title: 'Childline Assistance',
        badge: 'Child Safety',
        description: '24-hour national emergency outreach service for children in need of care, rescue, and protection.',
        number: '1098',
        label: 'Call 1098',
        copyLabel: 'Childline Helpline',
        categories: 'police women',
        accent: false
    },
    {
        title: 'Senior Citizen Support',
        badge: 'Elder Help',
        description: 'Dedicated elder care, distress protection, abuse reporting, and rapid emergency police welfare assistance.',
        number: '14567',
        label: 'Call 14567',
        copyLabel: 'Senior Citizen Helpline',
        categories: 'police',
        accent: false
    }
];

export default function Emergency() {
    const [menuActive, setMenuActive] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [toastVisible, setToastVisible] = useState(false);
    const [toastMessage, setToastMessage] = useState('Helpline number copied to clipboard!');
    const navRef = useRef(null);
    const toastTimerRef = useRef(null);

    useEffect(() => {
        document.title = 'Emergency Helplines | CivicShield';
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuActive && navRef.current &&
                !navRef.current.contains(event.target) &&
                !event.target.closest('.hamburger')) {
                setMenuActive(false);
            }
        };
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setMenuActive(false);
                setModalOpen(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('click', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [menuActive]);

    useEffect(() => {
        return () => {
            if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        };
    }, []);

    const toggleMenu = () => setMenuActive((prev) => !prev);
    const closeMenu = () => setMenuActive(false);

    const showToast = (message) => {
        setToastMessage(message);
        setToastVisible(true);
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        toastTimerRef.current = setTimeout(() => setToastVisible(false), 3000);
    };

    const fallbackCopy = (number, name) => {
        const textarea = document.createElement('textarea');
        textarea.value = number;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            showToast('Copied ' + name + ' (' + number + ') to clipboard!');
        } catch (error) {
            console.warn('Copy fallback failed:', error);
        }
        document.body.removeChild(textarea);
    };

    const copyNumber = (number, name) => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(number).then(() => {
                showToast('Copied ' + name + ' (' + number + ') to clipboard!');
            }).catch(() => fallbackCopy(number, name));
        } else {
            fallbackCopy(number, name);
        }
    };

    const resetHelplines = () => {
        setSearchQuery('');
        setActiveFilter('all');
    };

    const normalizedQuery = searchQuery.toLowerCase().trim();
    const visibleHelplines = helplines.filter((helpline) => {
        const matchesCategory = activeFilter === 'all' || helpline.categories.split(' ').includes(activeFilter);
        const cardText = (helpline.title + ' ' + helpline.badge + ' ' + helpline.description + ' ' + helpline.number).toLowerCase();
        const matchesQuery = !normalizedQuery || cardText.includes(normalizedQuery);
        return matchesCategory && matchesQuery;
    });

    return (
        <div>
            <a
                href="javascript:void(0)"
                className="floating-sos"
                title="Emergency SOS - Click for Immediate Help"
                onClick={(event) => {
                    event.preventDefault();
                    setModalOpen(true);
                }}
            >
                SOS
            </a>

            <header className="navbar" ref={navRef}>
                <Link to="/" className="logo" onClick={closeMenu}>
                    <span className="logo-box">CS</span>
                    CivicShield
                </Link>

                <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu" type="button">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav className={'nav-links' + (menuActive ? ' active' : '')} id="nav-links">
                    <Link to="/" onClick={closeMenu}>Home</Link>
                    <Link to="/report" onClick={closeMenu}>Report</Link>
                    <Link to="/track" onClick={closeMenu}>Track</Link>
                    <Link to="/safety-tips" onClick={closeMenu}>Safety Tips</Link>
                    <Link to="/nearby-services" onClick={closeMenu}>Nearby Services</Link>
                    <Link to="/emergency" className="active" onClick={closeMenu}>Emergency</Link>
                    <Link to="/about" onClick={closeMenu}>About</Link>
                </nav>
            </header>

            <section className="header">
                <p className="red-title">EMERGENCY ASSISTANCE</p>
                <h1>Emergency Helplines</h1>
                <p>
                    If you or someone around you is in immediate danger, please dial an emergency helpline number right away.
                </p>
            </section>

            <main className="main">
                <div className="alert-banner">
                    <strong>Critical Emergency Notice</strong>
                    <p>
                        Online forms are for non-urgent crime reporting and records. For active crimes, violent threats, or medical emergencies, call the numbers below immediately.
                    </p>
                </div>

                <div className="helpline-controls">
                    <input
                        type="text"
                        id="helpline-search"
                        className="helpline-search-input"
                        placeholder="Search helpline (e.g. Police, 100, Cyber, Women, Fire, Child)..."
                        autoComplete="off"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                    />
                    <div className="helpline-quick-tags">
                        <button type="button" className={'h-tag' + (activeFilter === 'all' ? ' active' : '')} data-filter="all" onClick={() => setActiveFilter('all')}>All Services</button>
                        <button type="button" className={'h-tag' + (activeFilter === 'police' ? ' active' : '')} data-filter="police" onClick={() => setActiveFilter('police')}>Police / Dispatch</button>
                        <button type="button" className={'h-tag' + (activeFilter === 'medical' ? ' active' : '')} data-filter="medical" onClick={() => setActiveFilter('medical')}>Medical</button>
                        <button type="button" className={'h-tag' + (activeFilter === 'women' ? ' active' : '')} data-filter="women" onClick={() => setActiveFilter('women')}>Women Safety</button>
                        <button type="button" className={'h-tag' + (activeFilter === 'cyber' ? ' active' : '')} data-filter="cyber" onClick={() => setActiveFilter('cyber')}>Cybercrime</button>
                        <button type="button" className={'h-tag' + (activeFilter === 'fire' ? ' active' : '')} data-filter="fire" onClick={() => setActiveFilter('fire')}>Fire &amp; Rescue</button>
                    </div>
                </div>

                <div className="contacts-grid" id="contacts-grid">
                    {visibleHelplines.map((helpline) => (
                        <div className={'contact-card' + (helpline.accent ? ' emergency-police' : '')} data-category={helpline.categories} data-title={helpline.title} key={helpline.number}>
                            <div>
                                <h3>
                                    {helpline.title}
                                    <span className="card-dept-badge">{helpline.badge}</span>
                                </h3>
                                <p>{helpline.description}</p>
                            </div>
                            <div className="btn-call-group">
                                <a href={'tel:' + helpline.number} className="phone-number">{helpline.label}</a>
                                <button type="button" className="btn-copy-num" onClick={() => copyNumber(helpline.number, helpline.copyLabel)}>
                                    <span>📋</span> Copy {helpline.number}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {visibleHelplines.length === 0 && (
                    <div id="no-contacts-msg" style={{ textAlign: 'center', padding: '40px 20px', background: 'white', border: '1px solid #e1e4e9', borderRadius: '8px', marginTop: '20px' }}>
                        <div style={{ fontSize: '32px', marginBottom: '8px' }}>🔍</div>
                        <h4 style={{ color: '#0b1220', marginBottom: '6px' }}>No Helplines Match Your Search</h4>
                        <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '15px' }}>Please check spelling or dial 112 for universal emergency dispatch.</p>
                        <button type="button" className="h-tag active" onClick={resetHelplines}>Show All Helplines</button>
                    </div>
                )}
            </main>

            <footer>
                <div className="footer-grid">
                    <div className="footer-col">
                        <h4>CivicShield</h4>
                        <p>
                            A digital crime reporting platform concept developed as an academic project to make community safety and incident reporting accessible to everyone.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4>Navigation</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/report">Report Crime</Link></li>
                            <li><Link to="/track">Track Complaint</Link></li>
                            <li><Link to="/safety-tips">Safety Tips</Link></li>
                            <li><Link to="/nearby-services">Nearby Services</Link></li>
                            <li><Link to="/about">About Project</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Emergency Help</h4>
                        <ul>
                            <li><a href="tel:100">Police: 100 / 911</a></li>
                            <li><a href="tel:102">Ambulance: 102</a></li>
                            <li><a href="tel:1091">Women Helpline: 1091</a></li>
                            <li><a href="tel:112">National Helpline: 112</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Notice</h4>
                        <p>
                            This is a student demonstration system. For ongoing violent crimes or life-threatening situations, always call emergency services directly.
                        </p>
                    </div>
                </div>

                <p className="copyright">
                    &copy; 2026 CivicShield | Student Project. All rights reserved.
                </p>
            </footer>

            <div
                id="sos-modal-overlay"
                className={'modal-overlay' + (modalOpen ? ' open' : '')}
                onClick={(event) => {
                    if (event.target === event.currentTarget) setModalOpen(false);
                }}
            >
                <div className="sos-modal-box" onClick={(event) => event.stopPropagation()}>
                    <button type="button" className="modal-close-btn" onClick={() => setModalOpen(false)}>&times;</button>
                    <div style={{ fontSize: '38px', color: '#d62839', marginBottom: '8px' }}>🚨</div>
                    <h2 style={{ color: '#0b1220', fontSize: '22px', marginBottom: '6px' }}>Emergency Quick Dispatch</h2>
                    <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>
                        Choose an emergency action below or click to copy the direct telephone number:
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <a href="tel:112" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#d62839', color: 'white', padding: '12px 18px', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none' }}>
                            <span>📞 Universal Emergency Dispatch</span>
                            <span style={{ fontSize: '18px', letterSpacing: '1px' }}>112</span>
                        </a>
                        <a href="tel:100" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#0b1220', color: 'white', padding: '12px 18px', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none' }}>
                            <span>🚔 Immediate Police Control</span>
                            <span style={{ fontSize: '18px', letterSpacing: '1px' }}>100</span>
                        </a>
                        <a href="tel:102" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#0b1220', color: 'white', padding: '12px 18px', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none' }}>
                            <span>🚑 Medical Ambulance Service</span>
                            <span style={{ fontSize: '18px', letterSpacing: '1px' }}>102</span>
                        </a>
                        <a href="tel:1091" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#0b1220', color: 'white', padding: '12px 18px', borderRadius: '6px', fontWeight: 'bold', textDecoration: 'none' }}>
                            <span>🛡️ Women Safety Helpline</span>
                            <span style={{ fontSize: '18px', letterSpacing: '1px' }}>1091</span>
                        </a>
                    </div>

                    <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '18px', textAlign: 'center' }}>
                        Press Escape or click outside to dismiss this prompt.
                    </p>
                </div>
            </div>

            <div id="emergency-toast" className={'toast-notify' + (toastVisible ? ' show' : '')}>{toastMessage}</div>
        </div>
    );
}
