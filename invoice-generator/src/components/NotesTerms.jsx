export default function NotesTerms({ notes, onChange }) {
    return (
        <div className="form-section">
            <div className="form-section-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                Notes & Terms
            </div>
            <div className="form-group">
                <label>Additional Notes</label>
                <textarea
                    rows="4"
                    placeholder="Payment instructions, terms, thank you message..."
                    value={notes}
                    onChange={(e) => onChange(e.target.value)}
                    style={{ resize: 'vertical', minHeight: '80px' }}
                />
            </div>
        </div>
    );
}
