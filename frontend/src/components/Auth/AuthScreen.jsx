import React, { useState } from 'react';
import Logo from '../Common/Logo';
import AuthInput from './AuthInput';
import AuthButtons from './AuthButtons';

const AuthScreen = ({ onLogin }) => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = () => {
    if (isSignIn) {
      onLogin();
    } else {
      if (password === confirmPassword) {
        onLogin();
      }
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-md px-8">
        <Logo centered={true} size="large" />

        <div className="space-y-4">
          <AuthInput
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon="user"
          />

          <AuthInput
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
            icon="lock"
          />

          {!isSignIn && (
            <AuthInput
              type="password"
              placeholder="Confirm"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              icon="lock"
            />
          )}

          <AuthButtons
            isSignIn={isSignIn}
            onSignIn={() => isSignIn ? handleSubmit() : setIsSignIn(true)}
            onRegister={() => isSignIn ? setIsSignIn(false) : handleSubmit()}
          />
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;