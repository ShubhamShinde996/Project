import './CreativeTemplate.css';
import { formatDate } from '../utils/formatDate';

export default function CreativeTemplate({ data, pageInfo }) {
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
        <div className="template-creative">
            {/* Coloured Sidebar — always full page height */}
            <div className="creative-sidebar">
                <div className="creative-sidebar-content">
                    {company.logo && <img src={company.logo} alt="Logo" className="creative-logo" />}
                    <h1 className="creative-company-name">{company.name || '\u00A0'}</h1>
                    <div className="creative-company-details">
                        {company.address && <p>{company.address}</p>}
                        {company.email && <p>{company.email}</p>}
                        {company.phone && <p>{company.phone}</p>}
                    </div>
                    <div className="creative-sidebar-divider"></div>
                    <div className="creative-sidebar-section">
                        <div className="creative-sidebar-label">Invoice #</div>
                        <div className="creative-sidebar-value">{invoice.number || ''}</div>
                    </div>
                    <div className="creative-sidebar-section">
                        <div className="creative-sidebar-label">Date</div>
                        <div className="creative-sidebar-value">{formatDate(invoice.date)}</div>
                    </div>
                    <div className="creative-sidebar-section">
                        <div className="creative-sidebar-label">Due Date</div>
                        <div className="creative-sidebar-value">{formatDate(invoice.dueDate)}</div>
                    </div>
                    <div className="creative-sidebar-section">
                        <div className="creative-sidebar-label">Terms</div>
                        <div className="creative-sidebar-value">{invoice.paymentTerms || ''}</div>
                    </div>
                </div>

                {/* Page number at bottom of sidebar */}
                {showPageNumber && (
                    <div className="creative-sidebar-page-number">
                        Page {pageInfo.page} of {pageInfo.totalPages}
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className="creative-main">
                <div className="creative-main-header">
                    <h2 className="creative-invoice-title">INVOICE</h2>
                </div>

                <div className="creative-bill-to">
                    <div className="creative-bill-label">Billed To</div>
                    <div className="creative-bill-name">{client.name || '\u00A0'}</div>
                    {client.address && <div className="creative-bill-detail">{client.address}</div>}
                    {client.email && <div className="creative-bill-detail">{client.email}</div>}
                </div>

                <table className="creative-table">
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

                {isLastPage && (
                    <div className="creative-totals">
                        <div className="creative-total-row">
                            <span>Subtotal</span>
                            <span>{currency}{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="creative-total-row">
                            <span>Tax</span>
                            <span>{currency}{taxTotal.toFixed(2)}</span>
                        </div>
                        <div className="creative-total-row creative-grand-total">
                            <span>Total</span>
                            <span>{currency}{total.toFixed(2)}</span>
                        </div>
                    </div>
                )}

                {isLastPage && notes && (
                    <div className="creative-notes">
                        <div className="creative-notes-label">Notes</div>
                        <p>{notes}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
