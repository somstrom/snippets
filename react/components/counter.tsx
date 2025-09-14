import React, { useState } from 'react';

interface CounterProps {
  initialValue?: number;
  step?: number;
}

export const Counter: React.FC<CounterProps> = ({ 
  initialValue = 0, 
  step = 1 
}) => {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(prev => prev + step);
  const decrement = () => setCount(prev => prev - step);
  const reset = () => setCount(initialValue);

  return (
    <div className="flex items-center gap-3 p-4 border rounded">
      <button onClick={decrement} className="px-3 py-1 bg-red-500 text-white rounded">
        -
      </button>
      <span className="font-mono text-xl min-w-12 text-center">{count}</span>
      <button onClick={increment} className="px-3 py-1 bg-green-500 text-white rounded">
        +
      </button>
      <button onClick={reset} className="px-3 py-1 bg-gray-500 text-white rounded">
        Reset
      </button>
    </div>
  );
};
