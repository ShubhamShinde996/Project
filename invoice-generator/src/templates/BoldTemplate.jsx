import './BoldTemplate.css';
import { formatDate } from '../utils/formatDate';

export default function BoldTemplate({ data, pageInfo }) {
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
        <div className="template-bold">
            {/* Gradient Header */}
            <div className="bold-header">
                <div className="bold-header-content">
                    <div className="bold-brand">
                        {company.logo && <img src={company.logo} alt="Logo" className="bold-logo" />}
                        <div>
                            <h1 className="bold-company-name">{company.name || '\u00A0'}</h1>
                            {company.address && <p className="bold-company-sub">{company.address}</p>}
                        </div>
                    </div>
                    <div className="bold-invoice-info">
                        <div className="bold-invoice-title">INVOICE</div>
                        <div className="bold-invoice-number">#{invoice.number || '0001'}</div>
                    </div>
                </div>
            </div>

            <div className="bold-body">
                {/* Details */}
                <div className="bold-details">
                    <div className="bold-detail-block">
                        <div className="bold-detail-heading">BILLED TO</div>
                        <div className="bold-detail-name">{client.name || '\u00A0'}</div>
                        {client.address && <div className="bold-detail-text">{client.address}</div>}
                        {client.email && <div className="bold-detail-text">{client.email}</div>}
                    </div>
                    <div className="bold-detail-block">
                        <div className="bold-detail-heading">COMPANY INFO</div>
                        {company.email && <div className="bold-detail-text">{company.email}</div>}
                        {company.phone && <div className="bold-detail-text">{company.phone}</div>}
                    </div>
                    <div className="bold-detail-block">
                        <div className="bold-detail-heading">INVOICE DATE</div>
                        <div className="bold-detail-text">{formatDate(invoice.date)}</div>
                        <div className="bold-detail-heading" style={{ marginTop: '12px' }}>DUE DATE</div>
                        <div className="bold-detail-text">{formatDate(invoice.dueDate)}</div>
                        <div className="bold-detail-heading" style={{ marginTop: '12px' }}>TERMS</div>
                        <div className="bold-detail-text">{invoice.paymentTerms || ''}</div>
                    </div>
                </div>

                {/* Items */}
                <table className="bold-table">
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
                    <div className="bold-totals">
                        <div className="bold-total-row">
                            <span>Subtotal</span>
                            <span>{currency}{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="bold-total-row">
                            <span>Tax</span>
                            <span>{currency}{taxTotal.toFixed(2)}</span>
                        </div>
                        <div className="bold-total-row bold-grand-total">
                            <span>TOTAL</span>
                            <span>{currency}{total.toFixed(2)}</span>
                        </div>
                    </div>
                )}

                {/* Notes — only on last page */}
                {isLastPage && notes && (
                    <div className="bold-notes">
                        <div className="bold-notes-heading">NOTES</div>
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
        </div>
    );
}
