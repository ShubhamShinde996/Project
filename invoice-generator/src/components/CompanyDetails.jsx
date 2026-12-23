import { useRef } from 'react';
import './CompanyDetails.css';

export default function CompanyDetails({ company, onChange, onSaveProfile }) {
    const fileInputRef = useRef(null);

    const handleChange = (field, value) => {
        onChange({ ...company, [field]: value });
    };

    const handleLogoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                handleChange('logo', reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                handleChange('logo', reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    return (
        <div className="form-section">
            <div className="form-section-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                Your Company
            </div>

            {/* Logo Upload */}
            <div className="form-group">
                <label>Company Logo</label>
                <div
                    className="logo-upload-area"
                    onClick={() => fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                >
                    {company.logo ? (
                        <div className="logo-preview-container">
                            <img src={company.logo} alt="Logo" className="logo-preview" />
                            <button
                                className="logo-remove-btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleChange('logo', '');
                                }}
                            >
                                ✕
                            </button>
                        </div>
                    ) : (
                        <div className="logo-placeholder">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
                            <span>Drop logo here or click to upload</span>
                        </div>
                    )}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        style={{ display: 'none' }}
                    />
                </div>
            </div>

            <div className="form-group">
                <label>Company Name</label>
                <input
                    type="text"
                    placeholder="Your Company Name"
                    value={company.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Address</label>
                <input
                    type="text"
                    placeholder="123 Business Street, City, State"
                    value={company.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="you@company.com"
                        value={company.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Phone</label>
                    <input
                        type="tel"
                        placeholder="0800 123 4567"
                        value={company.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                    />
                </div>
            </div>

            <button className="btn-secondary save-profile-btn" onClick={onSaveProfile}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1-2 2h14l4 4v10a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" /></svg>
                Save Profile to Browser
            </button>
        </div>
    );
}
