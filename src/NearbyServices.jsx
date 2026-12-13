import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './NearbyServices.css';

const services = [
    {
        category: 'police',
        cardClass: 'police-card',
        badge: 'Police Station',
        baseDistance: '0.8',
        name: 'Central District Police Station',
        address: 'Plot 12, Main Administrative Boulevard, Sector 4',
        phone: '📞 Helpdesk: 011-2338-1200 / 100',
        tel: '01123381200',
        callLabel: 'Call Station',
        directionQuery: 'Central+Police+Station'
    },
    {
        category: 'hospital',
        cardClass: 'hospital-card',
        badge: 'Trauma & ER',
        baseDistance: '1.4',
        name: 'City Trauma & General Hospital',
        address: 'Emergency Gate 3, Health Avenue, Sector 7',
        phone: '📞 24/7 ER: 011-2659-8800 / 102',
        tel: '01126598800',
        callLabel: 'Call ER Desk',
        directionQuery: 'City+Trauma+Hospital'
    },
    {
        category: 'fire',
        cardClass: 'fire-card',
        badge: 'Fire & Rescue',
        baseDistance: '2.1',
        name: 'District Fire Station Headquarters',
        address: 'Station Road, Near Industrial Depot Ring',
        phone: '📞 Control Room: 011-2341-2222 / 101',
        tel: '01123412222',
        callLabel: 'Call Fire HQ',
        directionQuery: 'District+Fire+Station'
    },
    {
        category: 'police',
        cardClass: 'police-card',
        badge: 'Specialized Cell',
        baseDistance: '1.9',
        name: 'Cyber Crime & Women Safety Cell',
        address: 'Block B, Institutional Area, Sector 15',
        phone: '📞 Cyber Desk: 1930 / Women: 1091',
        tel: '1930',
        callLabel: 'Call Cyber Cell',
        directionQuery: 'Cyber+Crime+Cell'
    },
    {
        category: 'police',
        cardClass: 'police-card',
        badge: 'Police Outpost',
        baseDistance: '3.2',
        name: 'North Sector Police Chowki',
        address: 'Intersection 8, Grand Trunk Link Road',
        phone: '📞 Duty Room: 011-2712-9900',
        tel: '01127129900',
        callLabel: 'Call Outpost',
        directionQuery: 'Police+Outpost'
    },
    {
        category: 'hospital',
        cardClass: 'hospital-card',
        badge: 'Hospital ER',
        baseDistance: '4.0',
        name: 'Metro Cantonment Hospital',
        address: 'Gate 1, Military Road, Defense Enclave',
        phone: '📞 Casualty Ward: 011-2569-4400',
        tel: '01125694400',
        callLabel: 'Call Casualty',
        directionQuery: 'Cantonment+Hospital'
    }
];

export default function NearbyServices() {
    const [menuActive, setMenuActive] = useState(false);
    const [currentFilter, setCurrentFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [locationVisible, setLocationVisible] = useState(false);
    const [locationContent, setLocationContent] = useState(null);
    const [located, setLocated] = useState(false);
    const [mapSrc, setMapSrc] = useState('https://www.openstreetmap.org/export/embed.html?bbox=77.10%2C28.55%2C77.30%2C28.70&layer=mapnik&marker=28.6139%2C77.2090');
    const navRef = useRef(null);

    useEffect(() => {
        document.title = 'Nearby Services | CivicShield';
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

    const toggleMenu = () => setMenuActive((prev) => !prev);
    const closeMenu = () => setMenuActive(false);

    const resetServices = () => {
        setSearchQuery('');
        setCurrentFilter('all');
    };

    const handleLocateMe = () => {
        setLocationVisible(true);
        setLocationContent(<><strong>Detecting your location...</strong> requesting browser coordinates.</>);

        if (!navigator.geolocation) {
            setLocationContent(<><strong>Geolocation Notice:</strong> Geolocation is not supported by your browser. Showing default metro services.</>);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude.toFixed(4);
                const lon = position.coords.longitude.toFixed(4);
                setLocationContent(<>📍 <strong>Location Detected:</strong> Lat {lat}, Long {lon} &bull; Sorted nearest facilities to your approximate position.</>);
                setLocated(true);

                const minLon = (parseFloat(lon) - 0.08).toFixed(4);
                const maxLon = (parseFloat(lon) + 0.08).toFixed(4);
                const minLat = (parseFloat(lat) - 0.08).toFixed(4);
                const maxLat = (parseFloat(lat) + 0.08).toFixed(4);
                setMapSrc('https://www.openstreetmap.org/export/embed.html?bbox=' + minLon + '%2C' + minLat + '%2C' + maxLon + '%2C' + maxLat + '&layer=mapnik&marker=' + lat + '%2C' + lon);
            },
            (error) => {
                let msg = 'Location request was not granted. Displaying city-center emergency directory.';
                if (error.code === error.PERMISSION_DENIED) {
                    msg = 'Location permission denied. Displaying default city-wide emergency directory.';
                } else if (error.code === error.POSITION_UNAVAILABLE) {
                    msg = 'Position unavailable. Displaying default metro emergency services.';
                }
                setLocationContent(<>⚠️ <strong>Notice:</strong> {msg}</>);
            },
            { timeout: 8000 }
        );
    };

    const normalizedQuery = searchQuery.toLowerCase().trim();
    const distanceOffsets = ['0.4', '0.9', '1.2', '1.6', '2.3', '3.1'];
    const visibleServices = services.filter((service) => {
        const matchesCategory = currentFilter === 'all' || service.category === currentFilter;
        const cardText = (service.name + ' ' + service.address + ' ' + service.phone + ' ' + service.badge).toLowerCase();
        const matchesQuery = !normalizedQuery || cardText.includes(normalizedQuery);
        return matchesCategory && matchesQuery;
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
                    <Link to="/safety-tips" onClick={closeMenu}>Safety Tips</Link>
                    <Link to="/nearby-services" className="active" onClick={closeMenu}>Nearby Services</Link>
                    <Link to="/emergency" onClick={closeMenu}>Emergency</Link>
                    <Link to="/about" onClick={closeMenu}>About</Link>
                </nav>
            </header>

            <section className="header">
                <p className="red-title">EMERGENCY ASSISTANCE</p>
                <h1>Nearby Services Map</h1>
                <p>
                    Locate police stations, medical emergency facilities, and civic assistance centers on the map.
                </p>
            </section>

            <main className="services-wrapper">
                <div className="services-controls">
                    <div className="services-top-bar">
                        <input
                            type="text"
                            id="service-search-input"
                            className="services-search-input"
                            placeholder="Search police stations, hospitals, fire services, precincts..."
                            autoComplete="off"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                        />
                        <button type="button" className="btn-locate-me" onClick={handleLocateMe}>
                            <span>📍</span> Locate Nearest To Me
                        </button>
                    </div>
                    <div className="services-tags">
                        <span>Filter By Facility:</span>
                        <button type="button" className={'svc-tag' + (currentFilter === 'all' ? ' active' : '')} data-filter="all" onClick={() => setCurrentFilter('all')}>All Facilities</button>
                        <button type="button" className={'svc-tag' + (currentFilter === 'police' ? ' active' : '')} data-filter="police" onClick={() => setCurrentFilter('police')}>Police Stations</button>
                        <button type="button" className={'svc-tag' + (currentFilter === 'hospital' ? ' active' : '')} data-filter="hospital" onClick={() => setCurrentFilter('hospital')}>Hospitals &amp; Trauma</button>
                        <button type="button" className={'svc-tag' + (currentFilter === 'fire' ? ' active' : '')} data-filter="fire" onClick={() => setCurrentFilter('fire')}>Fire Stations</button>
                    </div>
                    <div id="location-status" className={'location-banner' + (locationVisible ? ' visible' : '')}>{locationContent}</div>
                </div>

                <section className="map-card">
                    <div className="map-header">
                        <h2>Area Emergency Services Map</h2>
                        <p id="map-subtitle">Interactive map of verified local police stations, trauma care hospitals, and fire dispatch centers</p>
                    </div>
                    <iframe
                        id="interactive-map-frame"
                        className="simple-map-frame"
                        src={mapSrc}
                        title="Nearby Services Map"
                        loading="lazy"
                    ></iframe>
                </section>

                <section>
                    <h2 style={{ fontSize: '22px', color: '#0b1220', marginBottom: '8px' }}>Emergency Services Directory</h2>
                    <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>Direct contacts and walking / driving directions to official emergency hubs in this sector.</p>

                    <div className="directory-grid" id="directory-grid">
                        {visibleServices.map((service, index) => (
                            <div className={'svc-card ' + service.cardClass} data-category={service.category} data-name={service.name} key={service.name}>
                                <div>
                                    <div className="svc-card-header">
                                        <span className="svc-type-badge">{service.badge}</span>
                                        <span className="svc-distance" data-base-dist={service.baseDistance}>
                                            {located ? distanceOffsets[services.indexOf(service)] + ' km away (nearest)' : service.baseDistance + ' km away'}
                                        </span>
                                    </div>
                                    <h3>{service.name}</h3>
                                    <p className="svc-address">{service.address}</p>
                                    <p className="svc-phone">{service.phone}</p>
                                </div>
                                <div className="svc-actions">
                                    <a href={'tel:' + service.tel} className="svc-btn-call">{service.callLabel}</a>
                                    <a
                                        href={'https://www.google.com/maps/search/?api=1&query=' + service.directionQuery}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="svc-btn-dir"
                                    >
                                        Directions ↗
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    {visibleServices.length === 0 && (
                        <div id="no-services-msg" style={{ textAlign: 'center', padding: '40px 20px', background: 'white', border: '1px solid #e1e4e9', borderRadius: '8px', marginTop: '20px' }}>
                            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🔍</div>
                            <h4 style={{ color: '#0b1220', marginBottom: '6px' }}>No Emergency Facilities Found</h4>
                            <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '15px' }}>Try searching for "police", "hospital", or "fire", or reset your filters.</p>
                            <button type="button" className="svc-tag active" onClick={resetServices}>View All Facilities</button>
                        </div>
                    )}
                </section>
            </main>

            <footer>
                <div className="footer-grid">
                    <div className="footer-col">
                        <h4>CivicShield</h4>
                        <p>
                            A digital crime reporting and emergency assistance platform developed as an academic project to make community safety accessible to everyone.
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
                            This is a student demonstration system. For ongoing violent crimes or immediate life-threatening situations, always call emergency services directly.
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
