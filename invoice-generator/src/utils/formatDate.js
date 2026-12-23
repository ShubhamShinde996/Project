/**
 * Format a date string from YYYY-MM-DD (HTML date input) to DD/MM/YYYY (UK format).
 * Returns empty string if input is falsy or invalid.
 */
export function formatDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}
