import './SectionLabel.css';

export function SectionLabel({ children, tone = 'light', className = '' }) {
  return (
    <span className={`section-label section-label--${tone} ${className}`}>
      <span className="section-label__dot" aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}
