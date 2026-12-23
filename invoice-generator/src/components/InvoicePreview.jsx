import { forwardRef, useRef, useState, useEffect, useCallback } from 'react';
import ClassicTemplate from '../templates/ClassicTemplate';
import ModernTemplate from '../templates/ModernTemplate';
import MinimalTemplate from '../templates/MinimalTemplate';
import BoldTemplate from '../templates/BoldTemplate';
import ProfessionalTemplate from '../templates/ProfessionalTemplate';
import CreativeTemplate from '../templates/CreativeTemplate';
import ExportButton from './ExportButton';
import './InvoicePreview.css';

const TEMPLATE_MAP = {
    classic: ClassicTemplate,
    modern: ModernTemplate,
    minimal: MinimalTemplate,
    bold: BoldTemplate,
    professional: ProfessionalTemplate,
    creative: CreativeTemplate,
};

// Conservative items-per-page — ensures blank footer space on all templates
const ITEMS_FIRST_PAGE = 12;
const ITEMS_OTHER_PAGES = 15;

/**
 * Split items array into pages.
 * First page gets fewer items (to account for header/company/client info).
 * Subsequent pages get more items (simpler header).
 * Totals/notes only appear on the last page.
 */
function paginateItems(items) {
    if (items.length <= ITEMS_FIRST_PAGE) {
        // Everything fits on one page
        return [items];
    }

    const pages = [];
    let remaining = [...items];

    // First page
    pages.push(remaining.splice(0, ITEMS_FIRST_PAGE));

    // Subsequent pages
    while (remaining.length > 0) {
        pages.push(remaining.splice(0, ITEMS_OTHER_PAGES));
    }

    return pages;
}

const InvoicePreview = forwardRef(({ data, templateId, invoiceNumber }, ref) => {
    const TemplateComponent = TEMPLATE_MAP[templateId] || ClassicTemplate;
    const { items, ...restData } = data;

    const itemPages = paginateItems(items);
    const totalPages = itemPages.length;

    // Calculate totals from ALL items (shown on last page only)
    const allItems = items;

    return (
        <div className="invoice-preview-wrapper">
            {/* Hidden export container — renders paginated pages identical to preview */}
            <div className="invoice-export-container" ref={ref}>
                {itemPages.map((pageItems, pageIndex) => {
                    const pageData = {
                        ...restData,
                        items: pageItems,
                    };
                    const pageInfo = {
                        page: pageIndex + 1,
                        totalPages,
                        isFirstPage: pageIndex === 0,
                        isLastPage: pageIndex === totalPages - 1,
                        allItems,
                    };
                    return (
                        <div className="invoice-export-page" key={pageIndex}>
                            <TemplateComponent
                                data={pageData}
                                pageInfo={pageInfo}
                            />
                        </div>
                    );
                })}
            </div>

            {/* Visible paginated preview — each page is a complete template */}
            <div className="invoice-pages-stack">
                {itemPages.map((pageItems, pageIndex) => {
                    const pageData = {
                        ...restData,
                        items: pageItems,
                    };

                    const pageInfo = {
                        page: pageIndex + 1,
                        totalPages,
                        isFirstPage: pageIndex === 0,
                        isLastPage: pageIndex === totalPages - 1,
                        allItems, // pass all items so last page can calculate correct totals
                    };

                    return (
                        <div className="invoice-page-card" key={pageIndex}>
                            <div className="invoice-page-clip">
                                <TemplateComponent
                                    data={pageData}
                                    pageInfo={pageInfo}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Export button at bottom of scroll area */}
            <div className="preview-export-footer">
                <ExportButton
                    previewRef={ref}
                    invoiceNumber={invoiceNumber}
                />
            </div>
        </div>
    );
});

InvoicePreview.displayName = 'InvoicePreview';

export default InvoicePreview;
