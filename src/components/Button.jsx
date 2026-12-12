import { ArrowUpRight } from 'lucide-react';
import './Button.css';

export function Button({
  children,
  variant = 'lime',
  href,
  onClick,
  icon = true,
  className = '',
  ariaLabel,
  ...rest
}) {
  const classes = `editorial-btn editorial-btn--${variant} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="editorial-btn__icon" aria-hidden="true">
          <ArrowUpRight size={17} strokeWidth={2} />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
      {...rest}
    >
      {content}
    </button>
  );
}
