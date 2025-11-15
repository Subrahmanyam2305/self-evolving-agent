import React, { ReactNode, useState } from 'react';
import Sidebar from './Sidebar';
import ChatWidget from '../widgets/ChatWidget';

type MainLayoutProps = {
  children: ReactNode;
};

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-900 text-gray-100">
      <Sidebar />
      <main className="flex-1 p-4 ml-14 md:ml-60">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
      <ChatWidget />
    </div>
  );
};

export default MainLayout;
