import React from 'react';

interface AsciiButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
  style?: React.CSSProperties;
  type?: 'button' | 'submit';
}

const AsciiButton: React.FC<AsciiButtonProps> = ({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  className = '',
  style,
  type = 'button',
}) => {
  const getVariantColor = () => {
    switch (variant) {
      case 'danger':    return 'var(--accent-danger)';
      case 'secondary': return 'var(--text-secondary)';
      default:          return 'var(--text-secondary)';
    }
  };

  const color = getVariantColor();

  return (
    <button
      type={type}
      className={`ascii-button font-caption ${className}`}
      onClick={onClick}
      disabled={disabled}
      style={{
        fontFamily: 'var(--font-sans)',
        padding: 'var(--space-1) var(--space-2)',
        border: 'none',
        background: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        color,
        borderRadius: 'var(--radius-sm)',
        transition: `background-color var(--transition-fast), color var(--transition-fast)`,
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = 'var(--color-sky-pale)';
          e.currentTarget.style.color = 'var(--accent-sky-deep)';
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = color;
        }
      }}
      onMouseDown={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = 'var(--accent-sky)';
          e.currentTarget.style.color = 'var(--color-white)';
        }
      }}
      onMouseUp={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = 'var(--color-sky-pale)';
          e.currentTarget.style.color = 'var(--accent-sky-deep)';
        }
      }}
    >
      [ {children} ]
    </button>
  );
};

export default AsciiButton;
