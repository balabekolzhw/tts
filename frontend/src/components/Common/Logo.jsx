import React from 'react';

const Logo = ({ centered = true, size = 'large' }) => {
  const sizeClasses = {
    small: 'text-2xl',
    medium: 'text-3xl',
    large: 'text-5xl'
  };

  return (
    <div className={`${centered ? 'flex justify-center' : ''} mb-${size === 'large' ? '12' : '6'}`}>
      <div className="text-center">
        <div className="inline-flex items-center gap-2 mb-2">
          <div className="w-8 h-8 bg-gray-900 flex items-center justify-center">
            <div className="text-white text-xs">≡</div>
          </div>
          <div className={`${sizeClasses[size]} font-bold`}>
            <span className="text-green-600">TT</span>
            <span className="text-yellow-400">C</span>
            {size === 'large' && <span className="text-gray-900"> Assistant</span>}
          </div>
        </div>
        {size === 'large' && (
          <div className="text-gray-600 text-sm">Transtelecom</div>
        )}
      </div>
    </div>
  );
};

export default Logo;