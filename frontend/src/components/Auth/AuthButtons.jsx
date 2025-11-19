import React from 'react';

const AuthButtons = ({ isSignIn, onSignIn, onRegister }) => {
  return (
    <div className="flex gap-3 pt-4">
      <button
        onClick={onSignIn}
        className={`flex-1 py-3 rounded-full font-medium transition-colors ${
          isSignIn 
            ? 'bg-gray-900 text-white' 
            : 'bg-white text-gray-900 border-2 border-gray-200 hover:border-gray-300'
        }`}
      >
        Sign In
      </button>
      <button
        onClick={onRegister}
        className={`flex-1 py-3 rounded-full font-medium transition-colors ${
          !isSignIn 
            ? 'bg-gray-900 text-white' 
            : 'bg-white text-gray-900 border-2 border-gray-200 hover:border-gray-300'
        }`}
      >
        Register
      </button>
    </div>
  );
};

export default AuthButtons;