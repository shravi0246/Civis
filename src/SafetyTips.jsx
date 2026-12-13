import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './SafetyTips.css';

const tips = [
    {
        category: 'street',
        title: 'Personal & Street Safety',
        tag: 'Street',
        accent: true,
        items: [
            [ 'Stay Alert:', 'Avoid looking down at your phone while walking through deserted areas at night.' ],
            [ 'Well-Lit Routes:', 'Stick to busy, well-illuminated streets rather than taking isolated shortcuts.' ],
            [ 'Emergency Numbers:', 'Keep primary contacts on speed-dial on your mobile phone.' ],
            [ 'Trust Your Instincts:', 'If you feel uncomfortable or followed, head towards the nearest public store.' ]
        ]
    },
    {
        category: 'cyber',
        title: 'Cybercrime & Online Fraud',
        tag: 'Cyber',
        accent: false,
        items: [
            [ 'Never Share OTP:', 'Police and bank officials will never ask for your confidential one-time passwords.' ],
            [ 'Verify Links:', 'Check URLs before clicking on urgent SMS or email lottery claims.' ],
            [ 'Strong Passwords:', 'Use unique, complex passwords for your bank and email accounts.' ],
            [ 'Immediate Action:', 'Report financial scams within 24 hours to freeze suspicious transactions.' ]
        ]
    },
    {
        category: 'home',
        title: 'Home & Neighborhood Security',
        tag: 'Home',
        accent: false,
        items: [
            [ 'Secure Locks:', 'Double check deadbolts on entry doors and ground-floor windows before sleeping.' ],
            [ 'Adequate Lighting:', 'Maintain bright motion-detector lighting around gates and driveway areas.' ],
            [ 'Know Neighbors:', 'Share contacts with trusted neighbors to watch over homes during vacations.' ],
            [ 'Report Suspicious Persons:', 'Log unknown persons loitering around residential homes on CivicShield.' ]
        ]
    },
    {
        category: 'emergency',
        title: 'Emergency Preparedness',
        tag: 'Emergency',
        accent: true,
        items: [
            [ 'Know Helplines:', 'Memorize Police (100 / 911), Ambulance (102), and Unified Emergency (112).' ],
            [ 'Medical Info:', 'Keep an ID card with your blood group and emergency contact in your wallet.' ],
            [ 'Safe Meeting Point:', 'Agree on a family rendezvous point in case of neighborhood crises.' ],
            [ 'Document Incidents:', 'Note time, vehicle registration numbers, and visual descriptions accurately.' ]
        ]
    }
];

export default function SafetyTips() {
    const [menuActive, setMenuActive] = useState(false);
    const [currentCategory, setCurrentCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [hiddenCards, setHiddenCards] = useState({});
    const [toastVisible, setToastVisible] = useState(false);
    const [toastMessage, setToastMessage] = useState('Safety tips copied to clipboard!');
    const navRef = useRef(null);
    const toastTimerRef = useRef(null);

    useEffect(() => {
        document.title = 'Safety Tips | CivicShield';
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
            if (event.key === 'Escape') setMenuActive(false);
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

    const fallbackCopy = (text) => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            showToast('Safety tips copied to clipboard!');
        } catch (error) {
            console.warn('Copy fallback failed:', error);
        }
        document.body.removeChild(textarea);
    };

    const copyCardTips = (tip) => {
        const textLines = [tip.title + ' (CivicShield Safety Guidelines):'];
        tip.items.forEach((item, index) => {
            textLines.push((index + 1) + '. ' + item[0] + ' ' + item[1]);
        });
        const combinedText = textLines.join('\n');

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(combinedText).then(() => {
                showToast('Copied ' + tip.title + ' to clipboard!');
            }).catch(() => fallbackCopy(combinedText));
        } else {
            fallbackCopy(combinedText);
        }
    };

    const resetFilters = () => {
        setSearchQuery('');
        setCurrentCategory('all');
    };

    const normalizedQuery = searchQuery.toLowerCase().trim();
    const visibleTips = tips.filter((tip) => {
        const matchesCategory = currentCategory === 'all' || tip.category === currentCategory;
        const cardText = (tip.title + ' ' + tip.items.map((item) => item.join(' ')).join(' ')).toLowerCase();
        const matchesSearch = !normalizedQuery || cardText.includes(normalizedQuery);
        return matchesCategory && matchesSearch;
    });

    return (
        <div>
            <Link to="/emergency" className="floating-sos" title="Emergency SOS - Click for Immediate Help">
                SOS
            </Link>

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
                    <Link to="/safety-tips" className="active" onClick={closeMenu}>Safety Tips</Link>
                    <Link to="/nearby-services" onClick={closeMenu}>Nearby Services</Link>
                    <Link to="/emergency" onClick={closeMenu}>Emergency</Link>
                    <Link to="/about" onClick={closeMenu}>About</Link>
                </nav>
            </header>

            <section className="header">
                <p className="red-title">CITIZEN AWARENESS</p>
                <h1>Crime Prevention &amp; Safety Tips</h1>
                <p>
                    Stay aware, secure your surroundings, and know how to protect yourself and your family with these practical safety guidelines.
                </p>
            </section>

            <main className="main">
                <div className="tips-controls">
                    <div className="tips-search-wrap">
                        <input
                            type="text"
                            id="tips-search-input"
                            className="tips-search-input"
                            placeholder="Search safety advice (e.g. passwords, walking, locks, emergency)..."
                            autoComplete="off"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                        />
                    </div>
                    <div className="tips-filter-tags">
                        <span>Filter Category:</span>
                        <button type="button" className={'filter-btn' + (currentCategory === 'all' ? ' active' : '')} data-category="all" onClick={() => setCurrentCategory('all')}>All Tips</button>
                        <button type="button" className={'filter-btn' + (currentCategory === 'street' ? ' active' : '')} data-category="street" onClick={() => setCurrentCategory('street')}>Street Safety</button>
                        <button type="button" className={'filter-btn' + (currentCategory === 'cyber' ? ' active' : '')} data-category="cyber" onClick={() => setCurrentCategory('cyber')}>Cyber &amp; Online Fraud</button>
                        <button type="button" className={'filter-btn' + (currentCategory === 'home' ? ' active' : '')} data-category="home" onClick={() => setCurrentCategory('home')}>Home Security</button>
                        <button type="button" className={'filter-btn' + (currentCategory === 'emergency' ? ' active-emergency' : '')} data-category="emergency" onClick={() => setCurrentCategory('emergency')}>Emergency Ready</button>
                    </div>
                </div>

                <div className="tips-grid" id="tips-grid">
                    {visibleTips.map((tip) => (
                        <div className={'tip-card' + (tip.accent ? ' accent' : '')} data-category={tip.category} data-title={tip.title} key={tip.category}>
                            <div>
                                <div className="tip-card-header">
                                    <h3>{tip.title}</h3>
                                    <span className={'tip-tag' + (tip.accent ? ' tag-accent' : '')}>{tip.tag}</span>
                                </div>
                                <ul className="tip-list" style={{ display: hiddenCards[tip.category] ? 'none' : 'block' }}>
                                    {tip.items.map((item) => (
                                        <li key={item[0]}><strong>{item[0]}</strong> {item[1]}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="tip-actions">
                                <button
                                    type="button"
                                    className="toggle-accordion-btn"
                                    onClick={() => setHiddenCards((prev) => ({ ...prev, [tip.category]: !prev[tip.category] }))}
                                >
                                    {hiddenCards[tip.category] ? 'Show Details' : 'Hide Details'}
                                </button>
                                <button type="button" className="copy-tip-btn" onClick={() => copyCardTips(tip)}>
                                    <span>📋</span> Copy Tips
                                </button>
                            </div>
                        </div>
                    ))}

                    {visibleTips.length === 0 && (
                        <div className="no-tips-found" id="no-tips-msg" style={{ display: 'block' }}>
                            <div style={{ fontSize: '32px', marginBottom: '10px' }}>🔍</div>
                            <h4 style={{ color: '#0b1220', marginBottom: '6px' }}>No Safety Tips Match Your Search</h4>
                            <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '15px' }}>Try searching for different keywords or reset your category filters.</p>
                            <button type="button" className="filter-btn active" onClick={resetFilters}>Reset All Filters</button>
                        </div>
                    )}
                </div>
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

            <div id="safety-toast" className={'toast-notify' + (toastVisible ? ' show' : '')}>{toastMessage}</div>
        </div>
    );
}
