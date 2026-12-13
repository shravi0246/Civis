import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Report.css';

const DRAFT_KEY = 'civicshield_report_draft';
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_EXTS = ['jpg', 'jpeg', 'png', 'mp4', 'pdf', 'doc', 'docx'];

export default function Report() {
    const todayStr = new Date().toISOString().split('T')[0];
    const [menuActive, setMenuActive] = useState(false);
    const navRef = useRef(null);
    const fileInputRef = useRef(null);
    const [evidenceFile, setEvidenceFile] = useState(null);
    const [evidenceError, setEvidenceError] = useState('');
    const [evidenceIcon, setEvidenceIcon] = useState('\uD83D\uDCC4');
    const [imagePreview, setImagePreview] = useState('');

    const [values, setValues] = useState(() => {
        const saved = localStorage.getItem(DRAFT_KEY);
        if (!saved) {
            return { type: '', date: '', time: '', location: '', description: '', name: '', phone: '' };
        }
        try {
            const draft = JSON.parse(saved);
            return {
                type: draft.type || '',
                date: draft.date || '',
                time: draft.time || '',
                location: draft.location || '',
                description: draft.description || '',
                name: draft.name || '',
                phone: draft.phone || ''
            };
        } catch (e) {
            console.warn('Could not parse saved draft:', e);
            return { type: '', date: '', time: '', location: '', description: '', name: '', phone: '' };
        }
    });
    const [confirmChecked, setConfirmChecked] = useState(false);
    const [errors, setErrors] = useState({
        type: '',
        date: '',
        location: '',
        description: '',
        name: '',
        phone: '',
        check: '',
        evidence: ''
    });
    const [inputErrors, setInputErrors] = useState({});
    const [dragOver, setDragOver] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successId, setSuccessId] = useState('');
    const [successVisible, setSuccessVisible] = useState(false);
    const skipDraftSaveRef = useRef(false);

    useEffect(() => {
        document.title = 'Report Crime | CivicShield';
    }, []);

    useEffect(() => {
        if (skipDraftSaveRef.current) {
            skipDraftSaveRef.current = false;
            return;
        }
        const draft = {
            type: values.type,
            date: values.date,
            time: values.time,
            location: values.location,
            description: values.description,
            name: values.name,
            phone: values.phone
        };
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    }, [values]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuActive && navRef.current &&
                !navRef.current.contains(e.target) &&
                !e.target.closest('.hamburger')) {
                setMenuActive(false);
            }
        };
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setMenuActive(false);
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

    const clearReportDraft = () => localStorage.removeItem(DRAFT_KEY);

    const removeEvidenceFile = () => {
        if (fileInputRef.current) fileInputRef.current.value = '';
        setEvidenceFile(null);
        setEvidenceIcon('\uD83D\uDCC4');
        setImagePreview('');
        setEvidenceError('');
        setErrors((prev) => ({ ...prev, evidence: '' }));
    };

    const handleEvidenceFile = (file) => {
        if (!file) return;

        if (file.size > MAX_FILE_SIZE) {
            setEvidenceError('File size exceeds 10 MB limit. Please choose a smaller file.');
            setErrors((prev) => ({ ...prev, evidence: 'File size exceeds 10 MB limit. Please choose a smaller file.' }));
            if (fileInputRef.current) fileInputRef.current.value = '';
            return;
        }

        const ext = file.name.split('.').pop().toLowerCase();
        if (!ALLOWED_EXTS.includes(ext)) {
            setEvidenceError('Unsupported format (.' + ext + '). Please upload JPG, PNG, MP4, PDF, or DOC.');
            setErrors((prev) => ({ ...prev, evidence: 'Unsupported format (.' + ext + '). Please upload JPG, PNG, MP4, PDF, or DOC.' }));
            if (fileInputRef.current) fileInputRef.current.value = '';
            return;
        }

        setEvidenceError('');
        setErrors((prev) => ({ ...prev, evidence: '' }));
        setEvidenceFile(file);

        const isImage = ['jpg', 'jpeg', 'png'].includes(ext) || file.type.startsWith('image/');
        const isVideo = ext === 'mp4' || file.type === 'video/mp4';
        const isDoc = ['pdf', 'doc', 'docx'].includes(ext) || file.type.includes('pdf') || file.type.includes('word');

        if (isImage) {
            setEvidenceIcon('\uD83D\uDDBC');
            const reader = new FileReader();
            reader.onload = (e) => setImagePreview(e.target.result);
            reader.readAsDataURL(file);
        } else {
            setImagePreview('');
            if (isVideo) setEvidenceIcon('\uD83C\uDFA6');
            else if (isDoc) setEvidenceIcon('\uD83D\uDCC4');
            else setEvidenceIcon('\uD83D\uDCC2');
        }
    };

    const onEvidenceChange = (e) => {
        const file = e.target.files && e.target.files[0];
        handleEvidenceFile(file);
    };

    const formatFileSize = (size) => {
        const sizeInKB = (size / 1024).toFixed(1);
        return sizeInKB > 1024
            ? (sizeInKB / 1024).toFixed(2) + ' MB'
            : sizeInKB + ' KB';
    };

    const updateValue = (field, value) => {
        if (field === 'phone') value = value.replace(/\D/g, '').slice(0, 10);
        setValues((prev) => ({ ...prev, [field]: value }));

        setErrors((prev) => {
            const next = { ...prev };
            if (field === 'type' && value) { next.type = ''; setInputErrors((p) => ({ ...p, type: false })); }
            if (field === 'location' && value.trim()) { next.location = ''; setInputErrors((p) => ({ ...p, location: false })); }
            if (field === 'description' && value.trim().length >= 10) { next.description = ''; setInputErrors((p) => ({ ...p, description: false })); }
            if (field === 'name' && value.trim()) { next.name = ''; setInputErrors((p) => ({ ...p, name: false })); }
            if (field === 'phone') {
                if (value.length === 10) { next.phone = ''; setInputErrors((p) => ({ ...p, phone: false })); }
                else if (value.length > 0) { next.phone = 'Please enter a valid 10-digit phone number.'; setInputErrors((p) => ({ ...p, phone: true })); }
            }
            return next;
        });

        if (field === 'date') {
            if (value && value > todayStr) {
                setErrors((prev) => ({ ...prev, date: 'Incident date cannot be in the future.' }));
                setInputErrors((prev) => ({ ...prev, date: true }));
            } else {
                setErrors((prev) => ({ ...prev, date: '' }));
                setInputErrors((prev) => ({ ...prev, date: false }));
            }
        }
    };

    const resetForm = () => {
        skipDraftSaveRef.current = true;
        setValues({ type: '', date: '', time: '', location: '', description: '', name: '', phone: '' });
        setConfirmChecked(false);
        removeEvidenceFile();
        clearReportDraft();
        setErrors({ type: '', date: '', location: '', description: '', name: '', phone: '', check: '', evidence: '' });
        setInputErrors({});
        setSuccessVisible(false);
    };

    const submitAnotherReport = () => {
        resetForm();
        window.scrollTo({ top: 300, behavior: 'smooth' });
    };

    const submitForm = (event) => {
        event.preventDefault();
        if (isSubmitting) return;

        let isValid = true;
        let firstInvalidEl = null;
        const nextErrors = { ...errors };
        const nextInputErrors = { ...inputErrors };

        if (!values.type) {
            nextErrors.type = 'Please select a crime category.';
            nextInputErrors.type = true;
            if (!firstInvalidEl) firstInvalidEl = document.getElementById('crime-type');
            isValid = false;
        } else {
            nextErrors.type = '';
            nextInputErrors.type = false;
        }

        if (!values.date) {
            nextErrors.date = 'Incident date is required.';
            nextInputErrors.date = true;
            if (!firstInvalidEl) firstInvalidEl = document.getElementById('crime-date');
            isValid = false;
        } else if (values.date > todayStr) {
            nextErrors.date = 'Incident date cannot be in the future.';
            nextInputErrors.date = true;
            if (!firstInvalidEl) firstInvalidEl = document.getElementById('crime-date');
            isValid = false;
        } else {
            nextErrors.date = '';
            nextInputErrors.date = false;
        }

        if (!values.location.trim()) {
            nextErrors.location = 'Incident location is required.';
            nextInputErrors.location = true;
            if (!firstInvalidEl) firstInvalidEl = document.getElementById('crime-loc');
            isValid = false;
        } else {
            nextErrors.location = '';
            nextInputErrors.location = false;
        }

        if (values.description.trim().length < 10) {
            nextErrors.description = 'Please describe the incident (at least 10 characters).';
            nextInputErrors.description = true;
            if (!firstInvalidEl) firstInvalidEl = document.getElementById('crime-desc');
            isValid = false;
        } else {
            nextErrors.description = '';
            nextInputErrors.description = false;
        }

        if (!values.name.trim()) {
            nextErrors.name = 'Name is required.';
            nextInputErrors.name = true;
            if (!firstInvalidEl) firstInvalidEl = document.getElementById('crime-name');
            isValid = false;
        } else {
            nextErrors.name = '';
            nextInputErrors.name = false;
        }

        if (!values.phone.trim()) {
            nextErrors.phone = 'Phone Number is required.';
            nextInputErrors.phone = true;
            if (!firstInvalidEl) firstInvalidEl = document.getElementById('crime-phone');
            isValid = false;
        } else if (!/^\d{10}$/.test(values.phone.trim())) {
            nextErrors.phone = 'Please enter a valid 10-digit phone number.';
            nextInputErrors.phone = true;
            if (!firstInvalidEl) firstInvalidEl = document.getElementById('crime-phone');
            isValid = false;
        } else {
            nextErrors.phone = '';
            nextInputErrors.phone = false;
        }

        if (!confirmChecked) {
            nextErrors.check = 'You must confirm accuracy before submitting.';
            if (!firstInvalidEl) firstInvalidEl = document.getElementById('confirm-check');
            isValid = false;
        } else {
            nextErrors.check = '';
        }

        setErrors(nextErrors);
        setInputErrors(nextInputErrors);

        if (!isValid) {
            if (firstInvalidEl) firstInvalidEl.focus();
            return false;
        }

        setIsSubmitting(true);
        setTimeout(() => {
            clearReportDraft();
            const randomNum = Math.floor(1000 + Math.random() * 9000);
            setSuccessId('CS-2026-' + randomNum);
            setSuccessVisible(true);
            setIsSubmitting(false);
            setTimeout(() => {
                const successCard = document.getElementById('success-card');
                if (successCard) successCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 0);
        }, 600);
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
                    <Link to="/report" className="active" onClick={closeMenu}>Report</Link>
                    <Link to="/track" onClick={closeMenu}>Track</Link>
                    <Link to="/safety-tips" onClick={closeMenu}>Safety Tips</Link>
                    <Link to="/nearby-services" onClick={closeMenu}>Nearby Services</Link>
                    <Link to="/emergency" onClick={closeMenu}>Emergency</Link>
                    <Link to="/about" onClick={closeMenu}>About</Link>
                </nav>
            </header>

            <section className="header">
                <p className="red-title">INCIDENT REPORT</p>
                <h1>Tell us what happened.</h1>
                <p>
                    Provide accurate information about the incident. Fields marked with * are required.
                </p>
            </section>

            <section className="form-section">
                <div className="side">
                    <h2>Incident details</h2>
                    <p>
                        Tell us when, where and what happened. Providing clear information can make your report easier to review
                        and process.
                        <br />
                        • Provide accurate incident details.<br />
                        • Mention the correct location and date.<br />
                        • Upload evidence if available.<br />
                        • Use clear and concise descriptions.
                    </p>
                    <div className="warning">
                        <strong>Important</strong>
                        <p>
                            If someone is in immediate danger, contact emergency services directly instead of relying only on
                            this online form.
                        </p>
                    </div>
                </div>

                <div className="form-column">
                    {!successVisible && (
                        <form id="report-form" onSubmit={submitForm} noValidate>
                            <label htmlFor="crime-type">Type of Crime <span className="req-star">*</span></label>
                            <select id="crime-type" required value={values.type} onChange={(e) => updateValue('type', e.target.value)}
                                className={inputErrors.type ? 'input-error' : ''}>
                                <option value="">Select crime type</option>
                                <option>Theft / Burglary</option>
                                <option>Assault / Violence</option>
                                <option>Fraud / Scam</option>
                                <option>Cyber Crime</option>
                                <option>Harassment</option>
                                <option>Vandalism / Property Damage</option>
                                <option>Other</option>
                            </select>
                            <div className={'error-msg' + (errors.type ? ' show' : '')} id="type-error">{errors.type}</div>

                            <label htmlFor="crime-date">Date of Incident <span className="req-star">*</span></label>
                            <input type="date" id="crime-date" required max={todayStr} value={values.date}
                                onChange={(e) => updateValue('date', e.target.value)}
                                className={inputErrors.date ? 'input-error' : ''} />
                            <div className={'error-msg' + (errors.date ? ' show' : '')} id="date-error">{errors.date}</div>

                            <label htmlFor="crime-time">Approximate Time</label>
                            <input type="time" id="crime-time" value={values.time}
                                onChange={(e) => updateValue('time', e.target.value)} />

                            <label htmlFor="crime-loc">Location <span className="req-star">*</span></label>
                            <input type="text" id="crime-loc" placeholder="Enter incident location or landmark" required
                                value={values.location} onChange={(e) => updateValue('location', e.target.value)}
                                className={inputErrors.location ? 'input-error' : ''} />
                            <div className={'error-msg' + (errors.location ? ' show' : '')} id="loc-error">{errors.location}</div>

                            <label htmlFor="crime-desc">Description <span className="req-star">*</span></label>
                            <textarea id="crime-desc" rows="5" placeholder="Describe what happened in detail..."
                                required value={values.description} onChange={(e) => updateValue('description', e.target.value)}
                                className={inputErrors.description ? 'input-error' : ''}></textarea>
                            <div className={'error-msg' + (errors.description ? ' show' : '')} id="desc-error">{errors.description}</div>

                            <label htmlFor="crime-evidence">Upload Evidence (Optional)</label>
                            <div className={'evidence-upload-box' + (dragOver ? ' dragover' : '')} id="evidence-box"
                                onDragEnter={(e) => { e.preventDefault(); e.stopPropagation(); setDragOver(true); }}
                                onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); setDragOver(true); }}
                                onDragLeave={(e) => { e.preventDefault(); e.stopPropagation(); setDragOver(false); }}
                                onDrop={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setDragOver(false);
                                    const file = e.dataTransfer.files && e.dataTransfer.files[0];
                                    handleEvidenceFile(file);
                                }}>
                                <input type="file" id="crime-evidence" ref={fileInputRef}
                                    accept=".jpg,.jpeg,.png,.mp4,.pdf,.doc,.docx,image/jpeg,image/png,video/mp4,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                    style={{ display: 'none' }} onChange={onEvidenceChange} />
                                <div className="upload-dropzone" onClick={() => fileInputRef.current && fileInputRef.current.click()}>
                                    <div className="upload-icon">&#128193;</div>
                                    <p className="upload-prompt"><strong>Click to upload evidence</strong> or drag &amp; drop file</p>
                                    <span className="upload-browse-btn">Browse Files</span>
                                </div>
                                <p className="upload-formats-note">Supported formats: JPG, PNG, JPEG, MP4, PDF, DOC (Max size: 10 MB)</p>
                                <div className={'error-msg' + (evidenceError ? ' show' : '')} id="evidence-error">{evidenceError}</div>

                                {evidenceFile && (
                                    <div className="evidence-preview-wrap" id="evidence-preview-wrap">
                                        <div className="evidence-file-info">
                                            <span className="file-icon" id="preview-file-icon">{evidenceIcon}</span>
                                            <div className="file-details">
                                                <span className="file-name" id="preview-file-name">{evidenceFile.name}</span>
                                                <span className="file-size" id="preview-file-size">{formatFileSize(evidenceFile.size)}</span>
                                            </div>
                                            <button type="button" className="file-remove-btn" onClick={removeEvidenceFile}
                                                title="Remove file">&times;</button>
                                        </div>
                                        {imagePreview && (
                                            <div className="image-preview-container" id="image-preview-container">
                                                <img id="evidence-image-preview" src={imagePreview} alt="Evidence Image Preview" />
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <label htmlFor="crime-name">Your Name <span className="req-star">*</span></label>
                            <input type="text" id="crime-name" placeholder="Enter your full name" required
                                value={values.name} onChange={(e) => updateValue('name', e.target.value)}
                                className={inputErrors.name ? 'input-error' : ''} />
                            <div className={'error-msg' + (errors.name ? ' show' : '')} id="name-error">{errors.name}</div>

                            <label htmlFor="crime-phone">Contact Number <span className="req-star">*</span></label>
                            <input type="tel" id="crime-phone" placeholder="Enter 10-digit phone number" maxLength="10" required
                                value={values.phone} onChange={(e) => updateValue('phone', e.target.value)}
                                className={inputErrors.phone ? 'input-error' : ''} />
                            <div className={'error-msg' + (errors.phone ? ' show' : '')} id="phone-error">{errors.phone}</div>

                            <label className="check">
                                <input type="checkbox" id="confirm-check" required checked={confirmChecked}
                                    onChange={(e) => {
                                        setConfirmChecked(e.target.checked);
                                        if (e.target.checked) setErrors((prev) => ({ ...prev, check: '' }));
                                    }} />
                                I confirm that the information provided is accurate to the best of my knowledge.
                            </label>
                            <div className={'error-msg' + (errors.check ? ' show' : '')} id="check-error">{errors.check}</div>

                            <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
                                <button type="submit" id="submit-btn" disabled={isSubmitting}
                                    style={{ flex: '1', minWidth: '180px' }}>
                                    {isSubmitting ? 'Recording Report...' : 'Submit Report \u2192'}
                                </button>
                                <button type="button" id="reset-btn" onClick={resetForm}
                                    style={{ background: '#e2e8f0', color: '#0b1220', border: 'none', padding: '12px 20px', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' }}>
                                    Reset Form
                                </button>
                            </div>
                        </form>
                    )}

                    {successVisible && (
                        <div id="success-card" className="success-card">
                            <div className="success-icon-badge">
                                <span className="success-check">&#10004;</span>
                            </div>
                            <h3 className="success-heading">Complaint Submitted Successfully!</h3>
                            <p className="success-subtext">Your incident report has been recorded in the CivicShield system.</p>

                            <div className="report-id-container">
                                <span className="report-id-label">Your Report ID:</span>
                                <span className="report-id-code" id="confirmed-report-id">{successId}</span>
                            </div>

                            <p className="success-instructions">Please save this ID to track your complaint in real time.</p>

                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <Link to={`/track?id=${encodeURIComponent(successId)}`} id="track-link-btn" className="btn-track-success">Track Report &rarr;</Link>
                                <button type="button" onClick={submitAnotherReport}
                                    style={{ background: '#0b1220', color: '#ffffff', border: 'none', padding: '10px 18px', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>
                                    Submit Another Report
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>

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
        </div>
    );
}
