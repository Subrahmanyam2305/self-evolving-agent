import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { 
  HomeIcon, 
  BoltIcon, 
  ShoppingCartIcon, 
  CloudArrowUpIcon, 
  ChartBarIcon,
  WalletIcon,
  Cog6ToothIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

const navItems = [
  { name: 'Agent Dashboard', path: '/', icon: HomeIcon },
  { name: 'Evolution Requests', path: '/evolution-requests', icon: BoltIcon },
  { name: 'Human Tasks Marketplace', path: '/marketplace', icon: ShoppingCartIcon },
  { name: 'Dataset Uploads', path: '/datasets', icon: CloudArrowUpIcon },
  { name: 'Training Progress', path: '/training', icon: ChartBarIcon },
  { name: 'Wallet & Rewards', path: '/wallet', icon: WalletIcon },
  { name: 'Settings', path: '/settings', icon: Cog6ToothIcon },
  { name: 'About the Agent', path: '/about', icon: InformationCircleIcon },
];

const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // Set the current path based on the actual URL pathname
  const [currentPath, setCurrentPath] = useState('/');
  
  useEffect(() => {
    if (pathname) {
      setCurrentPath(pathname);
    }
  }, [pathname]);

  return (
    <aside 
      className={`${
        isCollapsed ? 'w-14' : 'w-60'
      } transition-all duration-300 ease-in-out h-screen fixed left-0 top-0 bg-gray-900 border-r border-blue-500 border-opacity-20 z-50`}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-3 border-b border-gray-800">
          {!isCollapsed && (
            <div className="flex items-center">
              <div className="h-6 w-6 rounded-full bg-blue-600"></div>
              <span className="ml-2 text-base font-semibold text-white">TRULY-Self-Evolving-Agent</span>
            </div>
          )}
          
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)} 
            className="p-1 rounded hover:bg-gray-800 text-gray-400 hover:text-white"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <svg 
              className="w-4 h-4" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              {isCollapsed ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              )}
            </svg>
          </button>
        </div>
        
        <nav className="flex-1 mt-2 overflow-y-auto">
          <ul className="space-y-1 px-2">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              
              return (
                <li key={item.name}>
                  <Link 
                    href={item.path}
                    className={`flex items-center px-3 py-2 rounded transition-colors text-base ${
                      isActive 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    <item.icon className={`${isCollapsed ? 'mx-auto' : 'mr-3'} h-4 w-4 flex-shrink-0`} />
                    {!isCollapsed && <span className="truncate">{item.name}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        
        <div className="p-3 border-t border-gray-800">
          {!isCollapsed ? (
            <div className="flex items-center px-2 py-2 bg-gray-800 rounded">
              <div className="h-7 w-7 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium text-xs">
                AI
              </div>
              <div className="ml-2">
                <p className="text-sm text-white">Agent v1.2</p>
                <p className="text-xs text-gray-400">Self-evolving</p>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="h-7 w-7 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium text-xs">
                AI
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
