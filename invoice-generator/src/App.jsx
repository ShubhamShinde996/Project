import { useState, useRef } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import CompanyDetails from './components/CompanyDetails';
import ClientDetails from './components/ClientDetails';
import InvoiceInfo from './components/InvoiceInfo';
import LineItems from './components/LineItems';
import NotesTerms from './components/NotesTerms';
import TemplateSelector from './components/TemplateSelector';
import InvoicePreview from './components/InvoicePreview';
import ExportButton from './components/ExportButton';
import './App.css';

const getDefaultDate = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

const getDefaultDueDate = () => {
  const due = new Date();
  due.setDate(due.getDate() + 30);
  return due.toISOString().split('T')[0];
};

const DEFAULT_COMPANY = {
  name: '',
  address: '',
  email: '',
  phone: '',
  logo: '',
};

const DEFAULT_CLIENT = {
  name: '',
  address: '',
  email: '',
};

const DEFAULT_INVOICE = {
  number: 'INV-0001',
  date: getDefaultDate(),
  dueDate: getDefaultDueDate(),
  paymentTerms: 'Net 30',
  currency: '£',
};

const DEFAULT_ITEMS = [
  { description: '', quantity: 1, price: 0, tax: 0 },
];

export default function App() {
  const [savedProfile, setSavedProfile] = useLocalStorage('invoice-generator-profile', null);
  const [selectedTemplate, setSelectedTemplate] = useLocalStorage('invoice-generator-template', 'modern');

  const [company, setCompany] = useState(savedProfile?.company || DEFAULT_COMPANY);
  const [client, setClient] = useState(DEFAULT_CLIENT);
  const [invoice, setInvoice] = useState({
    ...DEFAULT_INVOICE,
    currency: savedProfile?.currency || DEFAULT_INVOICE.currency,
  });
  const [items, setItems] = useState(DEFAULT_ITEMS);
  const [notes, setNotes] = useState('');
  const [toast, setToast] = useState(null);
  const [mobileTab, setMobileTab] = useState('editor');

  const previewRef = useRef(null);

  const invoiceData = {
    company,
    client,
    invoice,
    items,
    notes,
  };

  const handleSaveProfile = () => {
    setSavedProfile({ company, currency: invoice.currency });
    showToast('Profile saved! Your company details will be remembered.');
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleNewInvoice = () => {
    setClient(DEFAULT_CLIENT);
    setInvoice({
      ...DEFAULT_INVOICE,
      date: getDefaultDate(),
      dueDate: getDefaultDueDate(),
    });
    setItems([{ description: '', quantity: 1, price: 0, tax: 0 }]);
    setNotes('');
    showToast('New invoice started');
  };

  return (
    <div className="app">
      {/* Mobile Tab Bar */}
      <div className="mobile-tab-bar">
        <div className="mobile-tab-bar-inner">
          <button
            className={`mobile-tab ${mobileTab === 'editor' ? 'active' : ''}`}
            onClick={() => setMobileTab('editor')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
            Editor
          </button>
          <button
            className={`mobile-tab ${mobileTab === 'preview' ? 'active' : ''}`}
            onClick={() => setMobileTab('preview')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
            Preview
          </button>
        </div>
      </div>

      {/* Sidebar Editor */}
      <aside className={`editor-panel ${mobileTab === 'editor' ? 'mobile-visible' : 'mobile-hidden'}`}>
        <div className="editor-header">
          <div className="editor-logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
            <h1>Invoice Generator</h1>
          </div>
          <button className="btn-secondary new-invoice-btn" onClick={handleNewInvoice}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
            New
          </button>
        </div>

        <div className="editor-scroll">
          <TemplateSelector
            selectedTemplate={selectedTemplate}
            onSelect={setSelectedTemplate}
          />

          <CompanyDetails
            company={company}
            onChange={setCompany}
            onSaveProfile={handleSaveProfile}
          />

          <ClientDetails
            client={client}
            onChange={setClient}
          />

          <InvoiceInfo
            invoice={invoice}
            onChange={setInvoice}
          />

          <LineItems
            items={items}
            onChange={setItems}
            currency={invoice.currency}
          />

          <NotesTerms
            notes={notes}
            onChange={setNotes}
          />

          <ExportButton
            previewRef={previewRef}
            invoiceNumber={invoice.number}
          />
        </div>
      </aside>

      {/* Live Preview */}
      <main className={`preview-panel ${mobileTab === 'preview' ? 'mobile-visible' : 'mobile-hidden'}`}>
        <InvoicePreview
          ref={previewRef}
          data={invoiceData}
          templateId={selectedTemplate}
          invoiceNumber={invoice.number}
        />
      </main>

      {/* Toast Notification */}
      {toast && (
        <div className="toast">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
          {toast}
        </div>
      )}
    </div>
  );
}
