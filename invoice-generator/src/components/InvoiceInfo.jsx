export default function InvoiceInfo({ invoice, onChange }) {
    const handleChange = (field, value) => {
        const updated = { ...invoice, [field]: value };

        // Auto-calculate due date when payment terms or invoice date changes
        if (field === 'paymentTerms' || field === 'date') {
            const baseDate = field === 'date' ? value : invoice.date;
            const terms = field === 'paymentTerms' ? value : invoice.paymentTerms;
            updated.dueDate = calculateDueDate(baseDate, terms);
        }

        onChange(updated);
    };

    const calculateDueDate = (dateStr, terms) => {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        const daysMap = {
            'Due on Receipt': 0,
            'Net 7': 7,
            'Net 14': 14,
            'Net 30': 30,
            'Net 60': 60,
            'Net 90': 90,
        };
        const days = daysMap[terms] ?? 30;
        date.setDate(date.getDate() + days);
        return date.toISOString().split('T')[0];
    };

    return (
        <div className="form-section">
            <div className="form-section-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
                Invoice Details
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label>Invoice Number</label>
                    <input
                        type="text"
                        placeholder="INV-0001"
                        value={invoice.number}
                        onChange={(e) => handleChange('number', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Currency Symbol</label>
                    <select
                        value={invoice.currency}
                        onChange={(e) => handleChange('currency', e.target.value)}
                    >
                        <option value="$">$ USD</option>
                        <option value="£">£ GBP</option>
                        <option value="€">€ EUR</option>
                        <option value="¥">¥ JPY</option>
                        <option value="₹">₹ INR</option>
                        <option value="A$">A$ AUD</option>
                        <option value="C$">C$ CAD</option>
                    </select>
                </div>
            </div>

            {/* Payment terms BEFORE dates so due date auto-calculates */}
            <div className="form-group">
                <label>Payment Terms</label>
                <select
                    value={invoice.paymentTerms}
                    onChange={(e) => handleChange('paymentTerms', e.target.value)}
                >
                    <option value="Due on Receipt">Due on Receipt</option>
                    <option value="Net 7">Net 7</option>
                    <option value="Net 14">Net 14</option>
                    <option value="Net 30">Net 30</option>
                    <option value="Net 60">Net 60</option>
                    <option value="Net 90">Net 90</option>
                </select>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label>Invoice Date</label>
                    <input
                        type="date"
                        value={invoice.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Due Date</label>
                    <input
                        type="date"
                        value={invoice.dueDate}
                        onChange={(e) => handleChange('dueDate', e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
}
