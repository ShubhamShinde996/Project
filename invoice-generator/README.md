# 📄 Invoice Generator

Create professional invoices in your browser — choose a template, fill in the details, and export as PDF. No sign-up required.

A fully client-side invoice generator built with React. All data stays in your browser with `localStorage` persistence, so your company profile and preferences are remembered between sessions.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- 🎨 **6 Premium Templates** — Classic, Modern, Minimal, Bold, Professional, and Creative
- 📄 **WYSIWYG PDF Export** — What you see in the preview is exactly what you get in the PDF
- 📱 **Fully Responsive** — Works on desktop, tablet, and mobile
- 🖼️ **Company Logo Upload** — Drag and drop or click to upload your logo
- 💾 **Browser Persistence** — Company profile saved to `localStorage` across sessions
- 📄 **Smart Pagination** — Automatic multi-page splitting with page numbers (Page 1 of N)
- 💰 **Multi-Currency Support** — GBP, USD, EUR, JPY, INR, AUD, and CAD
- 🧮 **Auto-Calculated Totals** — Subtotal, tax, and grand total computed in real-time
- ➕ **Dynamic Line Items** — Add, edit, and remove as many line items as needed
- 📝 **Notes & Terms** — Add payment terms, notes, and custom fields
- 🔒 **Fully Client-Side** — No server, no database, no tracking — your data never leaves the browser

---

## 📜 Live Demo

[![Live Demo](assets/Invoice%20Generator%20Showcase.png)](https://benbrady96.github.io/invoice-generator/)
---

## 🎬 How It Works

```mermaid
graph LR
    A[Fill in Details] --> B[Choose Template]
    B --> C[Preview Invoice]
    C --> D{Happy?}
    D -->|Yes| E[Export as PDF]
    D -->|No| A
```

1. Fill in your **company details** (name, address, logo) — saved automatically for next time
2. Add **client details** and **invoice info** (number, date, due date, terms)
3. Add **line items** with description, quantity, price, and tax rate
4. Choose from **6 templates** and preview in real-time
5. Click **Export as PDF** — downloads instantly

---

## 📦 Setup

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
git clone https://github.com/BenBrady96/invoice-generator.git
cd invoice-generator

npm install
npm run dev
```

The app will be available at `http://localhost:5173/invoice-generator/`

### Production Build

```bash
npm run build
npm run preview
```

---

## 🎨 Templates

| Template | Style |
|---|---|
| **Classic** | Traditional serif layout with clean dividers |
| **Modern** | Bold accent colours with card-based info sections |
| **Minimal** | Clean whitespace design with subtle typography |
| **Bold** | Vibrant gradient header with strong visual hierarchy |
| **Professional** | Two-tone structured grid with dark sidebar |
| **Creative** | Full-height coloured sidebar accent |

All templates support:
- Multi-page pagination with page numbers
- Company logo placement
- Consistent footer spacing
- Responsive preview scaling

---

## 🏗️ Project Structure

```
invoice-generator/
├── index.html                          # Entry HTML with SEO meta tags
├── vite.config.js                      # Vite configuration
├── package.json
├── public/
└── src/
    ├── main.jsx                        # React entry point
    ├── index.css                       # Global styles and design tokens
    ├── App.jsx                         # Main app layout and state
    ├── App.css                         # App layout styles
    ├── components/
    │   ├── CompanyDetails.jsx          # Company info form with logo upload
    │   ├── ClientDetails.jsx           # Client info form
    │   ├── InvoiceInfo.jsx             # Invoice number, dates, terms
    │   ├── LineItems.jsx               # Dynamic line items table
    │   ├── NotesTerms.jsx              # Notes and payment terms
    │   ├── TemplateSelector.jsx        # Template picker grid
    │   ├── InvoicePreview.jsx          # Paginated preview with export container
    │   └── ExportButton.jsx            # Floating PDF export button
    ├── templates/
    │   ├── ClassicTemplate.jsx/.css    # Classic template
    │   ├── ModernTemplate.jsx/.css     # Modern template
    │   ├── MinimalTemplate.jsx/.css    # Minimal template
    │   ├── BoldTemplate.jsx/.css       # Bold template
    │   ├── ProfessionalTemplate.jsx/.css # Professional template
    │   └── CreativeTemplate.jsx/.css   # Creative template (sidebar layout)
    ├── hooks/
    │   └── useLocalStorage.js          # Custom hook for persistent state
    └── utils/
        ├── exportPDF.js                # Page-by-page PDF generation
        └── formatDate.js               # UK date formatting (DD/MM/YYYY)
```

---

## 🔧 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **Vite 5** | Build tool and dev server |
| **html2canvas** | DOM-to-canvas rendering for PDF |
| **jsPDF** | PDF document generation |
| **Google Fonts (Inter)** | Typography |

---

## 📄 Licence

MIT — see [LICENSE](LICENSE) for details.

---

## 📧 Contact

- [GitHub](https://github.com/BenBrady96)
- [LinkedIn](https://www.linkedin.com/in/ben-brady-b241642b4/)
