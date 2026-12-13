import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import './Track.css';

const sampleDatabase = {
    'CS-2026-1042': {
        id: 'CS-2026-1042',
        statusText: 'UNDER REVIEW',
        statusCode: 'review',
        stepIndex: 2,
        crimeType: 'Theft / Burglary',
        date: 'Oct 24, 2026',
        location: 'Central District, Block 4',
        officer: 'Inspector R. Sharma (Desk Triage)',
        title: 'Your report is currently under review.',
        desc: 'The submitted information is being checked by our desk officer before moving to the local police investigation division.'
    },
    'CS-2026-0819': {
        id: 'CS-2026-0819',
        statusText: 'INSPECTION & INVESTIGATION',
        statusCode: 'investigation',
        stepIndex: 3,
        crimeType: 'Cyber Fraud / Phishing',
        date: 'Oct 21, 2026',
        location: 'Cyber Crime Cell - Unit 3',
        officer: 'Sub-Inspector V. Kulkarni',
        title: 'Active investigation underway.',
        desc: 'Assigned to the Cyber Investigation Cell. Banking transaction logs and IP traces are actively being analyzed.'
    },
    'CS-2026-0150': {
        id: 'CS-2026-0150',
        statusText: 'RESOLVED',
        statusCode: 'resolved',
        stepIndex: 4,
        crimeType: 'Vehicle Theft',
        date: 'Oct 15, 2026',
        location: 'North Precinct',
        officer: 'Inspector A. Verma',
        title: 'Case successfully resolved & closed.',
        desc: 'The recovered vehicle was matched with registration records and handed over to the owner. Final closing report filed.'
    },
    'CS-2026-0044': {
        id: 'CS-2026-0044',
        statusText: 'SUBMITTED',
        statusCode: 'submitted',
        stepIndex: 1,
        crimeType: 'Public Disturbance',
        date: 'Today',
        location: 'East Station Patrol',
        officer: 'Duty Officer Triage',
        title: 'Report received in system.',
        desc: 'Your report has been logged and assigned an incident queue priority. You will receive an SMS update once assigned.'
    }
};

export default function Track() {
    const [searchParams] = useSearchParams();
    const [menuActive, setMenuActive] = useState(false);
    const [trackInput, setTrackInput] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [report, setReport] = useState(sampleDatabase['CS-2026-1042']);
    const [notFoundId, setNotFoundId] = useState('');
    const navRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        document.title = 'Track Report | CivicShield';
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

    const findReport = (queryId) => sampleDatabase[queryId.trim().toUpperCase()] || null;

    const trackReport = (queryValue = trackInput) => {
        setErrorMsg('');
        const query = queryValue.trim();

        if (!query) {
            setErrorMsg('Please enter a valid Report ID (e.g. CS-2026-1042).');
            if (inputRef.current) inputRef.current.focus();
            return;
        }

        const cleanId = query.toUpperCase();
        const reportData = findReport(cleanId);
        if (reportData) {
            setReport(reportData);
            setNotFoundId('');
        } else {
            setReport(null);
            setNotFoundId(cleanId);
        }
    };

    const quickFill = (reportId) => {
        setTrackInput(reportId);
        trackReport(reportId);
    };

    useEffect(() => {
        try {
            const idFromUrl = searchParams.get('id');
            if (idFromUrl) {
                const trimmedId = idFromUrl.trim();
                setTrackInput(trimmedId);
                trackReport(trimmedId);
            }
        } catch (error) {
            console.error('URLSearchParams error:', error);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const toggleMenu = () => setMenuActive((prev) => !prev);
    const closeMenu = () => setMenuActive(false);
    const stepIndex = report ? (report.stepIndex || 2) : 0;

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
                    <Link to="/track" className="active" onClick={closeMenu}>Track</Link>
                    <Link to="/safety-tips" onClick={closeMenu}>Safety Tips</Link>
                    <Link to="/nearby-services" onClick={closeMenu}>Nearby Services</Link>
                    <Link to="/emergency" onClick={closeMenu}>Emergency</Link>
                    <Link to="/about" onClick={closeMenu}>About</Link>
                </nav>
            </header>

            <section className="header">
                <p className="red-title">REPORT STATUS</p>
                <h1>Track your report.</h1>
                <p>
                    Enter your report ID to check its current progress and latest investigation updates.
                </p>
            </section>

            <main className="main">
                <div className="search-box">
                    <label htmlFor="track-input">Report ID</label>
                    <div className="search">
                        <input
                            type="text"
                            id="track-input"
                            ref={inputRef}
                            placeholder="Example: CS-2026-1042"
                            autoComplete="off"
                            value={trackInput}
                            onChange={(event) => setTrackInput(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') {
                                    event.preventDefault();
                                    trackReport();
                                }
                            }}
                        />
                        <button type="button" id="track-btn" onClick={() => trackReport()}>Track</button>
                    </div>
                    <div className="sample-ids">
                        <span>Quick Demo IDs:</span>
                        <button type="button" className="sample-chip" onClick={() => quickFill('CS-2026-1042')}>CS-2026-1042 (Review)</button>
                        <button type="button" className="sample-chip" onClick={() => quickFill('CS-2026-0819')}>CS-2026-0819 (Investigation)</button>
                        <button type="button" className="sample-chip" onClick={() => quickFill('CS-2026-0150')}>CS-2026-0150 (Resolved)</button>
                        <button type="button" className="sample-chip" onClick={() => quickFill('CS-2026-0044')}>CS-2026-0044 (Submitted)</button>
                    </div>
                    <div id="track-error" className={'track-error-msg' + (errorMsg ? ' visible' : '')}>{errorMsg}</div>
                </div>

                {report && (
                    <div className="status-card" id="status-display">
                        <div className="status-top">
                            <div>
                                <span className="status-id">REPORT ID</span>
                                <h3 id="display-id">{report.id}</h3>
                            </div>
                            <span className={'status-badge status-' + (report.statusCode || 'review')} id="display-status">{report.statusText}</span>
                        </div>

                        <div className="report-meta-grid" id="report-meta">
                            <div>
                                <div className="meta-item-label">Incident Type</div>
                                <div className="meta-item-val" id="meta-type">{report.crimeType}</div>
                            </div>
                            <div>
                                <div className="meta-item-label">Date Reported</div>
                                <div className="meta-item-val" id="meta-date">{report.date}</div>
                            </div>
                            <div>
                                <div className="meta-item-label">Location / City</div>
                                <div className="meta-item-val" id="meta-location">{report.location}</div>
                            </div>
                            <div>
                                <div className="meta-item-label">Assigned Officer</div>
                                <div className="meta-item-val" id="meta-officer">{report.officer}</div>
                            </div>
                        </div>

                        <div className="timeline" id="status-timeline">
                            {[1, 2, 3, 4].map((stepNumber) => (
                                <React.Fragment key={stepNumber}>
                                    <div className={'step' + (stepNumber < stepIndex ? ' done' : stepNumber === stepIndex ? ' current' : '')} id={'step-' + stepNumber}>
                                        <div className="circle">{stepNumber < stepIndex ? '\u2713' : '0' + stepNumber}</div>
                                        <span>{stepNumber === 1 ? 'Submitted' : stepNumber === 2 ? 'Under Review' : stepNumber === 3 ? 'Investigation' : 'Resolved'}</span>
                                    </div>
                                    {stepNumber < 4 && <div className={'line' + ' line-' + stepNumber} id={'line-' + stepNumber}></div>}
                                </React.Fragment>
                            ))}
                        </div>

                        <div className="message">
                            <strong id="display-title">{report.title}</strong>
                            <p id="display-desc">{report.desc}</p>
                        </div>
                    </div>
                )}

                {!report && (
                    <div className="status-card not-found-card" id="not-found-card">
                        <div className="not-found-icon">🔍</div>
                        <h3>Report Not Found</h3>
                        <p id="not-found-desc">
                            No report record found for <strong>&quot;{notFoundId}&quot;</strong>. Please check your tracking number or try one of the demo IDs above.
                        </p>
                        <div className="not-found-actions">
                            <button type="button" className="sample-chip" onClick={() => quickFill('CS-2026-1042')}>Try Sample Report (CS-2026-1042)</button>
                            <Link to="/report">File New Report</Link>
                        </div>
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
        </div>
    );
}
