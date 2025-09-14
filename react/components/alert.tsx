import React, { useState, useEffect } from 'react';

type AlertType = 'success' | 'error' | 'warning' | 'info';

interface AlertProps {
  type: AlertType;
  message: string;
  autoClose?: boolean;
  duration?: number;
  onClose?: () => void;
}

export const Alert: React.FC<AlertProps> = ({
  type,
  message,
  autoClose = false,
  duration = 5000,
  onClose
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [autoClose, duration, onClose]);

  const typeStyles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800'
  };

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  if (!isVisible) return null;

  return (
    <div className={`border rounded-lg p-4 ${typeStyles[type]} flex items-center justify-between`}>
      <div className="flex items-center">
        <span className="mr-3 font-bold">{icons[type]}</span>
        <span>{message}</span>
      </div>
      
      {onClose && (
        <button
          onClick={() => {
            setIsVisible(false);
            onClose();
          }}
          className="ml-4 text-current hover:opacity-70"
        >
          ×
        </button>
      )}
    </div>
  );
};
