import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const faqs = [
    {
        question: 'How is my submitted report processed?',
        content: (
            <>
                When you submit a crime report, it is assigned a unique tracking identifier (e.g., <code>CS-2026-1042</code>) and immediately logged. In this demonstration, reports are saved to your browser&apos;s local database and can be tracked in real-time under the <strong>Track</strong> section.
            </>
        )
    },
    {
        question: 'Can I report an incident anonymously?',
        content: (
            <>
                Yes. The report form includes an <em>&quot;I wish to submit this report anonymously&quot;</em> option. When selected, your personal identification and contact numbers are shielded from public view while still allowing your incident details to be reviewed.
            </>
        )
    },
    {
        question: 'How do I track a complaint without logging in?',
        content: (
            <>
                You only need your unique Report ID. Simply visit the <strong>Track</strong> page or use the quick track search box on the homepage. Enter your ID to view current investigation status, assigned precinct, and progress notes.
            </>
        )
    },
    {
        question: 'Is CivicShield directly connected to emergency police dispatch?',
        content: (
            <>
                CivicShield is a student concept platform designed to showcase digital governance and incident reporting workflows. For real-life active crimes, violence, or medical emergencies, you must immediately dial official helplines such as <strong>112</strong>, <strong>100</strong>, or <strong>102</strong>.
            </>
        )
    },
    {
        question: 'What file types are accepted for evidence uploads?',
        content: (
            <>
                The evidence upload module accepts images and documents (JPG, PNG, WEBP, and PDF) up to 10MB per file with immediate visual preview before submitting.
            </>
        )
    }
];

export default function About() {
    const [menuActive, setMenuActive] = useState(false);
    const [openFaq, setOpenFaq] = useState(0);
    const [toastVisible, setToastVisible] = useState(false);
    const [toastMessage, setToastMessage] = useState('Project link copied to clipboard!');
    const navRef = useRef(null);
    const toastTimerRef = useRef(null);

    useEffect(() => {
        document.title = 'About | CivicShield';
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

    const toggleFaq = (index) => {
        setOpenFaq((current) => current === index ? null : index);
    };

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
            showToast('CivicShield link copied to clipboard!');
        } catch (error) {
            console.warn('Fallback copy failed:', error);
        }
        document.body.removeChild(textarea);
    };

    const copyProjectLink = () => {
        const currentUrl = window.location.origin + '/';
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(currentUrl).then(() => {
                showToast('CivicShield link copied to clipboard!');
            }).catch(() => {
                fallbackCopy(currentUrl);
            });
        } else {
            fallbackCopy(currentUrl);
        }
    };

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
                    <Link to="/safety-tips" onClick={closeMenu}>Safety Tips</Link>
                    <Link to="/nearby-services" onClick={closeMenu}>Nearby Services</Link>
                    <Link to="/emergency" onClick={closeMenu}>Emergency</Link>
                    <Link to="/about" className="active" onClick={closeMenu}>About</Link>
                </nav>
            </header>

            <section className="header">
                <p className="red-title">ABOUT PROJECT</p>
                <h1>About CivicShield</h1>
                <p>
                    CivicShield aims to provide a simple and user-friendly platform where citizens can report incidents, access
                    emergency contacts, and track complaint progress.
                </p>
            </section>

            <main className="main">
                <div className="about-card">
                    <h2>Why CivicShield?</h2>
                    <p>
                        🔹 Easy crime and incident reporting<br />
                        🔹 Quick access to emergency helplines<br />
                        🔹 Complaint tracking and status updates<br />
                        🔹 Clean and beginner-friendly interface<br />
                        🔹 Focus on public awareness and safety
                    </p>
                    <p>
                        In many communities, incident reporting can be confusing or intimidating. CivicShield aims to simplify
                        the entire process by offering a clear interface where anyone can submit a complaint, track progress, or
                        access emergency support numbers without complications.
                    </p>
                </div>

                <div className="grid-info">
                    <div className="info-box">
                        <h3>Clean Code Architecture</h3>
                        <p>Features a modern React-powered homepage with lightweight, responsive native web standards for departmental pages.</p>
                    </div>

                    <div className="info-box">
                        <h3>Fully Responsive</h3>
                        <p>Designed to render cleanly across desktops, tablets, and smartphones with mobile hamburger navigation.</p>
                    </div>

                    <div className="info-box">
                        <h3>Community Safety</h3>
                        <p>Provides emergency contacts, quick crime reporting, and live report status tracking.</p>
                    </div>
                </div>

                <section className="faq-section">
                    <h2>Frequently Asked Questions</h2>
                    <p className="faq-intro">Common questions regarding report logging, confidentiality, and emergency procedures.</p>

                    {faqs.map((faq, index) => (
                        <div className={'faq-item' + (openFaq === index ? ' open' : '')} key={faq.question}>
                            <button type="button" className="faq-header" onClick={() => toggleFaq(index)}>
                                <span>{faq.question}</span>
                                <span className="faq-icon">+</span>
                            </button>
                            <div className="faq-content">
                                {faq.content}
                            </div>
                        </div>
                    ))}
                </section>

                <div className="project-actions-bar">
                    <div>
                        <h3>Share CivicShield Project</h3>
                        <p>Demonstrating community incident reporting &amp; modern digital safety portals.</p>
                    </div>
                    <button type="button" className="btn-share-project" onClick={copyProjectLink}>
                        <span>🔗</span> Copy Project Link
                    </button>
                </div>
            </main>

            <footer>
                <div className="footer-grid">
                    <div className="footer-col">
                        <h4>CivicShield</h4>
                        <p>
                            A digital crime reporting platform concept developed as an academic project to make community safety
                            and incident reporting accessible to everyone.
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
                            This is a student demonstration system. For ongoing violent crimes or life-threatening situations,
                            always call emergency services directly.
                        </p>
                    </div>
                </div>

                <p className="copyright">
                    &copy; 2026 CivicShield | Student Project. All rights reserved.
                </p>
            </footer>

            <div id="about-toast" className={'toast-notify' + (toastVisible ? ' show' : '')}>{toastMessage}</div>
        </div>
    );
}
