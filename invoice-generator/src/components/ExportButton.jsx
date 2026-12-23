import { useState } from 'react';
import { exportToPDF } from '../utils/exportPDF';
import './ExportButton.css';

export default function ExportButton({ previewRef, invoiceNumber }) {
    const [exporting, setExporting] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleExport = async () => {
        if (!previewRef?.current || exporting) return;

        setExporting(true);
        setSuccess(false);

        try {
            const result = await exportToPDF(previewRef.current, invoiceNumber || 'invoice');
            if (result) {
                setSuccess(true);
                setTimeout(() => setSuccess(false), 3000);
            }
        } catch (err) {
            console.error('Export failed:', err);
        } finally {
            setExporting(false);
        }
    };

    return (
        <button
            className={`export-btn ${exporting ? 'export-btn-loading' : ''} ${success ? 'export-btn-success' : ''}`}
            onClick={handleExport}
            disabled={exporting}
        >
            {exporting ? (
                <>
                    <div className="export-spinner"></div>
                    Generating PDF...
                </>
            ) : success ? (
                <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    Downloaded!
                </>
            ) : (
                <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                    Export as PDF
                </>
            )}
        </button>
    );
}
