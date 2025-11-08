import React from 'react';

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <div className="relative w-20 h-20">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-accent/30 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
      </div>
      <p className="text-white mt-4 text-lg font-medium">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
