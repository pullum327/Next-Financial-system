'use client';

import { useState } from 'react';

interface StatusSelectorProps {
  currentStatus: string;
  onStatusChange: (newStatus: string) => void;
  type: 'milestone' | 'paymentTerm';
  className?: string;
}

export default function StatusSelector({ currentStatus, onStatusChange, type, className = '' }: StatusSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const getStatusOptions = () => {
    if (type === 'milestone') {
      return [
        { value: 'pending', label: '待開始', color: 'bg-gray-100 text-gray-800 border-gray-200' },
        { value: 'in-progress', label: '進行中', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
        { value: 'completed', label: '已完成', color: 'bg-green-100 text-green-800 border-green-200' }
      ];
    } else {
      return [
        { value: 'pending', label: '待付款', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
        { value: 'completed', label: '已完成', color: 'bg-green-100 text-green-800 border-green-200' }
      ];
    }
  };

  const getCurrentStatusInfo = () => {
    const options = getStatusOptions();
    return options.find(option => option.value === currentStatus) || options[0];
  };

  const currentStatusInfo = getCurrentStatusInfo();

  const handleStatusSelect = (newStatus: string) => {
    onStatusChange(newStatus);
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors duration-200 hover:opacity-80 ${currentStatusInfo.color}`}
      >
        {currentStatusInfo.label}
        <svg className="ml-1 h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <>
          {/* 背景遮罩 */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* 下拉選單 */}
          <div className="absolute right-0 mt-1 w-32 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
            <div className="py-1">
              {getStatusOptions().map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleStatusSelect(option.value)}
                  className={`w-full text-left px-3 py-2 text-xs hover:bg-gray-50 transition-colors duration-150 ${
                    option.value === currentStatus ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
