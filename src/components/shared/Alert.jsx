import React, { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

/**
 * Reusable Toast/Alert Component
 * Notification component for success, error, warning, and info messages
 */
const Alert = ({ 
  type = 'info', 
  message, 
  onClose,
  autoClose = true,
  duration = 5000,
  className = '',
}) => {
  // Auto close after duration
  useEffect(() => {
    if (autoClose && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [autoClose, duration, onClose]);

  // Type configurations
  const types = {
    success: {
      icon: CheckCircle,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-500',
      textColor: 'text-green-800',
      iconColor: 'text-green-500',
    },
    error: {
      icon: XCircle,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-500',
      textColor: 'text-red-800',
      iconColor: 'text-red-500',
    },
    warning: {
      icon: AlertCircle,
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-500',
      textColor: 'text-yellow-800',
      iconColor: 'text-yellow-500',
    },
    info: {
      icon: Info,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-500',
      textColor: 'text-blue-800',
      iconColor: 'text-blue-500',
    },
  };

  const config = types[type];
  const Icon = config.icon;

  return (
    <div 
      className={`${config.bgColor} ${config.borderColor} border-l-4 p-4 mb-4 rounded ${className}`}
      role="alert"
    >
      <div className="flex items-start">
        <Icon className={`${config.iconColor} mr-3 flex-shrink-0`} size={20} />
        <p className={`${config.textColor} flex-1`}>{message}</p>
        {onClose && (
          <button
            onClick={onClose}
            className={`${config.textColor} hover:opacity-75 ml-3 flex-shrink-0`}
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;
