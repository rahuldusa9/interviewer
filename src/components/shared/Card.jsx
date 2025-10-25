import React from 'react';

/**
 * Reusable Card Component
 * Container component with shadow and rounded corners
 */
const Card = ({ 
  children, 
  title, 
  subtitle,
  className = '',
  padding = 'default',
  ...props 
}) => {
  // Padding variants
  const paddingStyles = {
    none: 'p-0',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8',
  };

  return (
    <div 
      className={`bg-white rounded-lg shadow-md ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {title && (
        <div className="mb-4 border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          {subtitle && <p className="text-gray-600 mt-1">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;
