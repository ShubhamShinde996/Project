import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

// Map of CSS selectors that use gradients → solid fallback colors
const GRADIENT_OVERRIDES = [
    { selector: '.creative-sidebar', fallback: '#d63031' },
    { selector: '.creative-grand-total', fallback: '#d63031' },
    { selector: '.modern-accent-bar', fallback: '#6c5ce7' },
    { selector: '.modern-grand-total', fallback: '#6c5ce7' },
    { selector: '.bold-header', fallback: '#1a1a3e' },
    { selector: '.bold-grand-total', fallback: '#1a1a3e' },
    { selector: '.classic-divider', fallback: '#2c3e50' },
];

function neutralizeGradients(root) {
    const saved = [];
    for (const { selector, fallback } of GRADIENT_OVERRIDES) {
        const elements = root.querySelectorAll(selector);
        for (const el of elements) {
            saved.push({
                el,
                bg: el.style.background || '',
                bgImage: el.style.backgroundImage || '',
                bgColor: el.style.backgroundColor || '',
            });
            if (fallback) {
                el.style.background = fallback;
            } else {
                el.style.backgroundImage = 'none';
            }
        }
    }
    return () => {
        for (const s of saved) {
            s.el.style.background = s.bg;
            s.el.style.backgroundImage = s.bgImage;
            s.el.style.backgroundColor = s.bgColor;
        }
    };
}

export async function exportToPDF(elementRef, invoiceNumber = 'invoice') {
    if (!elementRef) return;

    const container = elementRef;
    const originalStyle = container.style.cssText;

    // Make the export container visible for rendering
    container.style.visibility = 'visible';
    container.style.position = 'absolute';
    container.style.left = '0';
    container.style.top = '0';
    container.style.width = '210mm';
    container.style.overflow = 'visible';
    container.style.borderRadius = '0';
    container.style.boxShadow = 'none';
    container.style.zIndex = '-1';

    // Replace all known gradients with solid colors
    const restoreGradients = neutralizeGradients(container);

    // Wait for styles to apply
    await new Promise(r => setTimeout(r, 250));

    try {
        // Find all individual export pages
        const pages = container.querySelectorAll('.invoice-export-page');

        if (pages.length === 0) {
            // Fallback: capture the whole container if no pages found
            const canvas = await html2canvas(container, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                logging: false,
            });

            const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
            const imgData = canvas.toDataURL('image/png');
            pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
            pdf.save(`${invoiceNumber.replace(/[^a-zA-Z0-9-_]/g, '_')}.pdf`);
            return true;
        }

        const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

        for (let i = 0; i < pages.length; i++) {
            const page = pages[i];

            // Capture each page individually at its exact rendered size
            const canvas = await html2canvas(page, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                logging: false,
                width: page.offsetWidth,
                height: page.offsetHeight,
            });

            const imgData = canvas.toDataURL('image/png');

            if (i > 0) pdf.addPage();

            // Each page fills the full A4
            pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
        }

        const filename = `${invoiceNumber.replace(/[^a-zA-Z0-9-_]/g, '_')}.pdf`;
        pdf.save(filename);
        return true;
    } catch (error) {
        console.error('Error generating PDF:', error);
        return false;
    } finally {
        restoreGradients();
        container.style.cssText = originalStyle;
    }
}
