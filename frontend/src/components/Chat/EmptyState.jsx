import React from 'react';
import Logo from '../Common/Logo';

const EmptyState = () => {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center max-w-md px-4">
        <Logo centered={false} size="medium" />
        <p className="text-gray-600 text-lg mb-2">
          ТВОЙ ЛИЧНЫЙ АССИСТЕНТ ПО ВСЕМ
        </p>
        <p className="text-gray-600 text-lg">ВОПРОСАМ</p>
      </div>
    </div>
  );
};

export default EmptyState;
