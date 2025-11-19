import React, { useState } from 'react';
import AuthScreen from './components/Auth/AuthScreen';
import ChatScreen from './components/Chat/ChatScreen';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="w-full h-screen">
      {!isAuthenticated ? (
        <AuthScreen onLogin={() => setIsAuthenticated(true)} />
      ) : (
        <ChatScreen onLogout={() => setIsAuthenticated(false)} />
      )}
    </div>
  );
}