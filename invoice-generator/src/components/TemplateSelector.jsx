import './TemplateSelector.css';

const TEMPLATES = [
    {
        id: 'classic',
        name: 'Classic',
        description: 'Traditional serif layout',
        colors: ['#2c3e50', '#ecf0f1', '#bdc3c7'],
    },
    {
        id: 'modern',
        name: 'Modern',
        description: 'Bold accent colors',
        colors: ['#6c5ce7', '#a29bfe', '#f8f9ff'],
    },
    {
        id: 'minimal',
        name: 'Minimal',
        description: 'Clean whitespace design',
        colors: ['#1a1a1a', '#999999', '#ffffff'],
    },
    {
        id: 'bold',
        name: 'Bold',
        description: 'Vibrant gradient header',
        colors: ['#0c0c1d', '#6c5ce7', '#a29bfe'],
    },
    {
        id: 'professional',
        name: 'Professional',
        description: 'Two-tone structured grid',
        colors: ['#1e293b', '#38bdf8', '#f8fafc'],
    },
    {
        id: 'creative',
        name: 'Creative',
        description: 'Coloured sidebar accent',
        colors: ['#d63031', '#e17055', '#fff5f5'],
    },
];

export default function TemplateSelector({ selectedTemplate, onSelect }) {
    return (
        <div className="form-section">
            <div className="form-section-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
                Template
            </div>
            <div className="template-grid">
                {TEMPLATES.map((tmpl) => (
                    <button
                        key={tmpl.id}
                        className={`template-card ${selectedTemplate === tmpl.id ? 'template-card-active' : ''}`}
                        onClick={() => onSelect(tmpl.id)}
                    >
                        <div className="template-preview-mini">
                            <div className="template-color-bar" style={{ background: tmpl.colors[0] }}></div>
                            <div className="template-color-body">
                                <div className="template-mini-line" style={{ background: tmpl.colors[0], width: '60%' }}></div>
                                <div className="template-mini-line" style={{ background: tmpl.colors[1], width: '80%' }}></div>
                                <div className="template-mini-line" style={{ background: tmpl.colors[2], width: '45%' }}></div>
                                <div className="template-mini-line" style={{ background: tmpl.colors[1], width: '70%' }}></div>
                            </div>
                        </div>
                        <div className="template-card-info">
                            <span className="template-card-name">{tmpl.name}</span>
                            <span className="template-card-desc">{tmpl.description}</span>
                        </div>
                        {selectedTemplate === tmpl.id && (
                            <div className="template-check">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                            </div>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
}
