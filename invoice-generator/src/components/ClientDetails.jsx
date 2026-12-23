export default function ClientDetails({ client, onChange }) {
    const handleChange = (field, value) => {
        onChange({ ...client, [field]: value });
    };

    return (
        <div className="form-section">
            <div className="form-section-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                Client Details
            </div>

            <div className="form-group">
                <label>Client Name</label>
                <input
                    type="text"
                    placeholder="Client or Business Name"
                    value={client.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Address</label>
                <input
                    type="text"
                    placeholder="Client Address"
                    value={client.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Email</label>
                <input
                    type="email"
                    placeholder="client@email.com"
                    value={client.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                />
            </div>
        </div>
    );
}
