import React, { useState } from 'react';
import { X, MessageSquare } from 'lucide-react';
import SidebarHeader from './SidebarHeader';
import SidebarContent from './SidebarContent';
import SidebarFooter from './SidebarFooter';

const Sidebar = ({ isOpen, onClose, onNewChat, onLogout, onSettings }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      <div className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 z-50 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          <SidebarHeader onClose={onClose} />
          
          <SidebarContent onNewChat={onNewChat} />
          
          <SidebarFooter 
            showUserMenu={showUserMenu}
            onToggleUserMenu={() => setShowUserMenu(!showUserMenu)}
            onSettings={() => {
              onSettings();
              setShowUserMenu(false);
            }}
            onLogout={() => {
              onLogout();
              setShowUserMenu(false);
            }}
          />
        </div>
      </div>
    </>
  );
};

export default Sidebar;