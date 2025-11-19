import React from 'react';
import { Settings, LogOut } from 'lucide-react';
import UserMenu from './UserMenu';

const SidebarFooter = ({ showUserMenu, onToggleUserMenu, onSettings, onLogout }) => {
  return (
    <div className="border-t border-gray-200 relative">
      <button
        onClick={onToggleUserMenu}
        className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <span>User</span>
      </button>

      {showUserMenu && (
        <UserMenu onSettings={onSettings} onLogout={onLogout} />
      )}
    </div>
  );
};

export default SidebarFooter;
