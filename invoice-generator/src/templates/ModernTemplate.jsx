import './ModernTemplate.css';
import { formatDate } from '../utils/formatDate';

export default function ModernTemplate({ data, pageInfo }) {
    const { company, client, invoice, items, notes } = data;
    const currency = invoice.currency || '$';

    const totalItems = pageInfo?.allItems || items;
    const subtotal = totalItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    const taxTotal = totalItems.reduce((sum, item) => {
        const lineTotal = item.quantity * item.price;
        return sum + (lineTotal * (item.tax || 0) / 100);
    }, 0);
    const total = subtotal + taxTotal;

    const isLastPage = !pageInfo || pageInfo.isLastPage;
    const showPageNumber = pageInfo && pageInfo.totalPages > 1;

    return (
        <div className="template-modern">
            {/* Accent Bar */}
            <div className="modern-accent-bar"></div>

            {/* Header */}
            <div className="modern-header">
                <div className="modern-brand">
                    {company.logo && <img src={company.logo} alt="Logo" className="modern-logo" />}
                    <div>
                        <h1 className="modern-company-name">{company.name || '\u00A0'}</h1>
                        {company.email && <p className="modern-tagline">{company.email}</p>}
                    </div>
                </div>
                <div className="modern-invoice-badge">
                    <span className="modern-badge-label">INVOICE</span>
                    <span className="modern-badge-number">{invoice.number || '0001'}</span>
                </div>
            </div>

            {/* Info Cards */}
            <div className="modern-info-grid">
                <div className="modern-info-card">
                    <div className="modern-info-label">From</div>
                    <div className="modern-info-name">{company.name || '\u00A0'}</div>
                    {company.address && <div className="modern-info-detail">{company.address}</div>}
                    {company.phone && <div className="modern-info-detail">{company.phone}</div>}
                </div>
                <div className="modern-info-card">
                    <div className="modern-info-label">Bill To</div>
                    <div className="modern-info-name">{client.name || '\u00A0'}</div>
                    {client.address && <div className="modern-info-detail">{client.address}</div>}
                    {client.email && <div className="modern-info-detail">{client.email}</div>}
                </div>
                <div className="modern-info-card">
                    <div className="modern-info-label">Details</div>
                    {invoice.date && <div className="modern-info-detail"><strong>Date:</strong> {formatDate(invoice.date)}</div>}
                    {invoice.dueDate && <div className="modern-info-detail"><strong>Due:</strong> {formatDate(invoice.dueDate)}</div>}
                    {invoice.paymentTerms && <div className="modern-info-detail"><strong>Terms:</strong> {invoice.paymentTerms}</div>}
                </div>
            </div>

            {/* Items Table */}
            <div className="modern-table-wrap">
                <table className="modern-table">
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th>Qty</th>
                            <th>Rate</th>
                            <th>Tax</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, i) => {
                            const lineTotal = item.quantity * item.price;
                            return (
                                <tr key={i}>
                                    <td>{item.description || ''}</td>
                                    <td>{item.quantity}</td>
                                    <td>{currency}{item.price.toFixed(2)}</td>
                                    <td>{item.tax || 0}%</td>
                                    <td className="modern-amount">{currency}{lineTotal.toFixed(2)}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Totals — only on last page */}
            {isLastPage && (
                <div className="modern-totals-section">
                    <div className="modern-totals">
                        <div className="modern-total-row">
                            <span>Subtotal</span>
                            <span>{currency}{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="modern-total-row">
                            <span>Tax</span>
                            <span>{currency}{taxTotal.toFixed(2)}</span>
                        </div>
                        <div className="modern-total-row modern-grand-total">
                            <span>Total Due</span>
                            <span>{currency}{total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Notes — only on last page */}
            {isLastPage && notes && (
                <div className="modern-notes">
                    <div className="modern-notes-label">Notes & Terms</div>
                    <p>{notes}</p>
                </div>
            )}

            <div style={{ flex: 1 }}></div>
            {showPageNumber && (
                <div className="template-page-number">
                    Page {pageInfo.page} of {pageInfo.totalPages}
                </div>
            )}
        </div>
    );
}
