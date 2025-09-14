import React, { useState } from 'react';

interface ToggleProps {
  defaultToggled?: boolean;
  onToggle?: (toggled: boolean) => void;
  children: React.ReactNode;
}

export const Toggle: React.FC<ToggleProps> = ({ 
  defaultToggled = false, 
  onToggle,
  children 
}) => {
  const [isToggled, setIsToggled] = useState(defaultToggled);

  const handleToggle = () => {
    const newState = !isToggled;
    setIsToggled(newState);
    onToggle?.(newState);
  };

  return (
    <div className="p-4 border rounded">
      <button
        onClick={handleToggle}
        className={`px-4 py-2 rounded font-medium transition-colors ${
          isToggled 
            ? 'bg-blue-500 text-white' 
            : 'bg-gray-200 text-gray-700'
        }`}
      >
        {isToggled ? 'ON' : 'OFF'}
      </button>
      {isToggled && <div className="mt-3">{children}</div>}
    </div>
  );
};
