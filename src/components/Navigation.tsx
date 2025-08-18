'use client';

import { useState } from 'react';
import { Menu, X, BarChart3, FileText, Users, Settings, Palette } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navigation = [
    { name: '儀表板', href: '/', icon: BarChart3, current: pathname === '/' },
    { name: '合約管理', href: '/', icon: FileText, current: false },
    { name: '客戶管理', href: '/', icon: Users, current: false },
    { name: '樣式展示', href: '/styles', icon: Palette, current: pathname === '/styles' },
    { name: '系統設定', href: '/', icon: Settings, current: false },
  ];

  return (
    <nav className="nav-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <span className="ml-3 text-xl font-bold gradient-text">合約管理系統</span>
            </Link>
          </div>

          {/* 桌面版導航 */}
          <div className="hidden md:flex md:items-center md:space-x-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`nav-item ${
                  item.current ? 'active' : ''
                }`}
              >
                <item.icon className="h-4 w-4 inline mr-2" />
                {item.name}
              </Link>
            ))}
          </div>

          {/* 行動版選單按鈕 */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-all duration-200"
            >
              <span className="sr-only">開啟主選單</span>
              {isOpen ? (
                <X className="block h-6 w-6" />
              ) : (
                <Menu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 行動版導航選單 */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/95 backdrop-blur-md border-t border-gray-200">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`nav-item block ${
                  item.current ? 'active' : ''
                }`}
              >
                <item.icon className="h-4 w-4 inline mr-2" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
