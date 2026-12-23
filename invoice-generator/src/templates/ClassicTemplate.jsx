import './ClassicTemplate.css';
import { formatDate } from '../utils/formatDate';

export default function ClassicTemplate({ data, pageInfo }) {
    const { company, client, invoice, items, notes } = data;
    const currency = invoice.currency || '$';

    // Use allItems for totals (from pageInfo) so totals are correct across pages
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
        <div className="template-classic">
            {/* Header */}
            <div className="classic-header">
                <div className="classic-brand">
                    {company.logo && <img src={company.logo} alt="Logo" className="classic-logo" />}
                    <div>
                        <h1 className="classic-company-name">{company.name || '\u00A0'}</h1>
                        {company.address && <p className="classic-company-detail">{company.address}</p>}
                        {company.email && <p className="classic-company-detail">{company.email}</p>}
                        {company.phone && <p className="classic-company-detail">{company.phone}</p>}
                    </div>
                </div>
                <div className="classic-invoice-label">
                    <h2>INVOICE</h2>
                    <p className="classic-invoice-number">#{invoice.number || '0001'}</p>
                </div>
            </div>

            <div className="classic-divider"></div>

            {/* Info Row */}
            <div className="classic-info-row">
                <div className="classic-bill-to">
                    <h3>Bill To:</h3>
                    <p className="classic-client-name">{client.name || '\u00A0'}</p>
                    {client.address && <p>{client.address}</p>}
                    {client.email && <p>{client.email}</p>}
                </div>
                <div className="classic-dates">
                    <div className="classic-date-row">
                        <span>Date:</span>
                        <span>{formatDate(invoice.date)}</span>
                    </div>
                    <div className="classic-date-row">
                        <span>Due Date:</span>
                        <span>{formatDate(invoice.dueDate)}</span>
                    </div>
                    <div className="classic-date-row">
                        <span>Terms:</span>
                        <span>{invoice.paymentTerms || ''}</span>
                    </div>
                </div>
            </div>

            {/* Items Table */}
            <table className="classic-table">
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
                                <td>{currency}{lineTotal.toFixed(2)}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            {/* Totals — only on last page */}
            {isLastPage && (
                <div className="classic-totals">
                    <div className="classic-total-row">
                        <span>Subtotal</span>
                        <span>{currency}{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="classic-total-row">
                        <span>Tax</span>
                        <span>{currency}{taxTotal.toFixed(2)}</span>
                    </div>
                    <div className="classic-total-row classic-grand-total">
                        <span>Total</span>
                        <span>{currency}{total.toFixed(2)}</span>
                    </div>
                </div>
            )}

            {/* Notes — only on last page */}
            {isLastPage && notes && (
                <div className="classic-notes">
                    <h3>Notes</h3>
                    <p>{notes}</p>
                </div>
            )}

            {/* Spacer to push page number to bottom */}
            <div style={{ flex: 1 }}></div>

            {/* Page Number */}
            {showPageNumber && (
                <div className="template-page-number">
                    Page {pageInfo.page} of {pageInfo.totalPages}
                </div>
            )}
        </div>
    );
}
