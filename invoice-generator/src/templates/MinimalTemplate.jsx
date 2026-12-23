import './MinimalTemplate.css';
import { formatDate } from '../utils/formatDate';

export default function MinimalTemplate({ data, pageInfo }) {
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
        <div className="template-minimal">
            <div className="minimal-header">
                <div className="minimal-brand">
                    {company.logo && <img src={company.logo} alt="Logo" className="minimal-logo" />}
                    <span className="minimal-company-name">{company.name || '\u00A0'}</span>
                </div>
                <div className="minimal-invoice-title">Invoice</div>
            </div>

            <div className="minimal-meta">
                <div className="minimal-meta-item">
                    <span className="minimal-meta-label">Number</span>
                    <span>{invoice.number || ''}</span>
                </div>
                <div className="minimal-meta-item">
                    <span className="minimal-meta-label">Date</span>
                    <span>{formatDate(invoice.date)}</span>
                </div>
                <div className="minimal-meta-item">
                    <span className="minimal-meta-label">Due</span>
                    <span>{formatDate(invoice.dueDate)}</span>
                </div>
            </div>

            <div className="minimal-parties">
                <div className="minimal-party">
                    <div className="minimal-party-label">From</div>
                    <div className="minimal-party-name">{company.name || '\u00A0'}</div>
                    {company.address && <div className="minimal-party-detail">{company.address}</div>}
                    {company.email && <div className="minimal-party-detail">{company.email}</div>}
                    {company.phone && <div className="minimal-party-detail">{company.phone}</div>}
                </div>
                <div className="minimal-party">
                    <div className="minimal-party-label">To</div>
                    <div className="minimal-party-name">{client.name || '\u00A0'}</div>
                    {client.address && <div className="minimal-party-detail">{client.address}</div>}
                    {client.email && <div className="minimal-party-detail">{client.email}</div>}
                </div>
            </div>

            <table className="minimal-table">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Qty</th>
                        <th>Rate</th>
                        <th>Tax</th>
                        <th>Total</th>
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
                <div className="minimal-totals">
                    <div className="minimal-total-line">
                        <span>Subtotal</span>
                        <span>{currency}{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="minimal-total-line">
                        <span>Tax</span>
                        <span>{currency}{taxTotal.toFixed(2)}</span>
                    </div>
                    <div className="minimal-total-line minimal-total-final">
                        <span>Total</span>
                        <span>{currency}{total.toFixed(2)}</span>
                    </div>
                </div>
            )}

            {isLastPage && notes && (
                <div className="minimal-notes">
                    <span className="minimal-notes-label">Notes</span>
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
