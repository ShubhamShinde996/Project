import './ProfessionalTemplate.css';
import { formatDate } from '../utils/formatDate';

export default function ProfessionalTemplate({ data, pageInfo }) {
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
        <div className="template-professional">
            {/* Two-tone header */}
            <div className="pro-header">
                <div className="pro-header-left">
                    <div className="pro-brand">
                        {company.logo && <img src={company.logo} alt="Logo" className="pro-logo" />}
                        <div>
                            <h1 className="pro-company-name">{company.name || '\u00A0'}</h1>
                            {company.address && <p className="pro-company-detail">{company.address}</p>}
                            {(company.email || company.phone) && (
                                <p className="pro-company-detail">
                                    {[company.email, company.phone].filter(Boolean).join(' | ')}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
                <div className="pro-header-right">
                    <div className="pro-invoice-title">INVOICE</div>
                    <div className="pro-invoice-number">#{invoice.number || '0001'}</div>
                    <div className="pro-dates">
                        {invoice.date && <div>Date: {formatDate(invoice.date)}</div>}
                        {invoice.dueDate && <div>Due: {formatDate(invoice.dueDate)}</div>}
                        {invoice.paymentTerms && <div>Terms: {invoice.paymentTerms}</div>}
                    </div>
                </div>
            </div>

            <div className="pro-body">
                {/* Bill To */}
                <div className="pro-bill-section">
                    <div className="pro-bill-label">BILL TO</div>
                    <div className="pro-bill-name">{client.name || '\u00A0'}</div>
                    {client.address && <div className="pro-bill-detail">{client.address}</div>}
                    {client.email && <div className="pro-bill-detail">{client.email}</div>}
                </div>

                {/* Table */}
                <table className="pro-table">
                    <thead>
                        <tr>
                            <th className="pro-th-desc">Description</th>
                            <th>Qty</th>
                            <th>Unit Price</th>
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

                {/* Summary — only on last page */}
                {isLastPage && (
                    <div className="pro-summary">
                        {notes && (
                            <div className="pro-notes">
                                <div className="pro-notes-title">Notes & Payment Instructions</div>
                                <p>{notes}</p>
                            </div>
                        )}
                        <div className="pro-totals">
                            <div className="pro-total-row">
                                <span>Subtotal</span>
                                <span>{currency}{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="pro-total-row">
                                <span>Tax</span>
                                <span>{currency}{taxTotal.toFixed(2)}</span>
                            </div>
                            <div className="pro-total-row pro-amount-due">
                                <span>Amount Due</span>
                                <span>{currency}{total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                )}

                <div style={{ flex: 1 }}></div>
                {showPageNumber && (
                    <div className="template-page-number">
                        Page {pageInfo.page} of {pageInfo.totalPages}
                    </div>
                )}
            </div>

            <div className="pro-footer">
                Thank you for your business
            </div>
        </div>
    );
}
