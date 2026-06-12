import React from 'react';

interface AsciiBoxProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const AsciiBox: React.FC<AsciiBoxProps> = ({ title, children, className = '', style }) => {
  return (
    <div className={`ascii-box ${className}`} style={style}>
      {title && (
        <div className="ascii-box-title font-h3">
          {title}
        </div>
      )}
      <div className="ascii-box-content">
        {children}
      </div>
    </div>
  );
};

export default AsciiBox;
