import React from 'react';

/**
 * Loading Spinner Component
 * Displays a loading indicator
 */
const Loading = ({ size = 'md', fullScreen = false, message = 'Loading...' }) => {
  // Size variants
  const sizeStyles = {
    sm: 'w-6 h-6 border-2',
    md: 'w-12 h-12 border-4',
    lg: 'w-16 h-16 border-4',
  };

  const spinner = (
    <div className="flex flex-col items-center justify-center">
      <div
        className={`${sizeStyles[size]} border-primary-600 border-t-transparent rounded-full animate-spin`}
      ></div>
      {message && <p className="mt-4 text-gray-600">{message}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
        {spinner}
      </div>
    );
  }

  return <div className="flex items-center justify-center py-8">{spinner}</div>;
};

export default Loading;
