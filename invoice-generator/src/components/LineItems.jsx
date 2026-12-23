import './LineItems.css';

export default function LineItems({ items, onChange, currency }) {
    const handleItemChange = (index, field, value) => {
        const updated = items.map((item, i) => {
            if (i === index) {
                return {
                    ...item,
                    [field]: field === 'quantity' || field === 'price' || field === 'tax'
                        ? parseFloat(value) || 0
                        : value
                };
            }
            return item;
        });
        onChange(updated);
    };

    const addItem = () => {
        onChange([...items, { description: '', quantity: 1, price: 0, tax: 0 }]);
    };

    const removeItem = (index) => {
        if (items.length <= 1) return;
        onChange(items.filter((_, i) => i !== index));
    };

    const sym = currency || '$';
    const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    const taxTotal = items.reduce((sum, item) => {
        const lineTotal = item.quantity * item.price;
        return sum + (lineTotal * (item.tax || 0) / 100);
    }, 0);
    const total = subtotal + taxTotal;

    return (
        <div className="form-section">
            <div className="form-section-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>
                Line Items
            </div>

            <div className="line-items-header">
                <span className="li-col-desc">Description</span>
                <span className="li-col-qty">Qty</span>
                <span className="li-col-price">Price</span>
                <span className="li-col-tax">Tax %</span>
                <span className="li-col-total">Total</span>
                <span className="li-col-action"></span>
            </div>

            {items.map((item, index) => {
                const lineTotal = item.quantity * item.price;
                return (
                    <div className="line-item-row" key={index}>
                        <input
                            className="li-col-desc"
                            type="text"
                            placeholder="Item description"
                            value={item.description}
                            onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                        />
                        <input
                            className="li-col-qty"
                            type="number"
                            min="0"
                            value={item.quantity}
                            onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                        />
                        <input
                            className="li-col-price"
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.price}
                            onChange={(e) => handleItemChange(index, 'price', e.target.value)}
                        />
                        <input
                            className="li-col-tax"
                            type="number"
                            min="0"
                            max="100"
                            value={item.tax}
                            onChange={(e) => handleItemChange(index, 'tax', e.target.value)}
                        />
                        <span className="li-col-total li-total-value">
                            {sym}{lineTotal.toFixed(2)}
                        </span>
                        <button
                            className="btn-icon li-remove-btn"
                            onClick={() => removeItem(index)}
                            disabled={items.length <= 1}
                            title="Remove item"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                        </button>
                    </div>
                );
            })}

            <button className="add-item-btn" onClick={addItem}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                Add Line Item
            </button>

            <div className="line-items-summary">
                <div className="summary-row">
                    <span>Subtotal</span>
                    <span>{sym}{subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                    <span>Tax</span>
                    <span>{sym}{taxTotal.toFixed(2)}</span>
                </div>
                <div className="summary-row summary-total">
                    <span>Total</span>
                    <span>{sym}{total.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
}
