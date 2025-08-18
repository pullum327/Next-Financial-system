'use client';

import { useState } from 'react';
import { Calendar, X } from 'lucide-react';

interface DatePickerProps {
  currentDate: string;
  onDateChange: (newDate: string) => void;
  onReset?: () => void;
  showReset?: boolean;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
}

export default function DatePicker({
  currentDate,
  onDateChange,
  onReset,
  showReset = false,
  label = '選擇日期',
  placeholder = '選擇日期',
  disabled = false
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    onDateChange(newDate);
    setIsOpen(false);
  };

  const handleReset = () => {
    if (onReset) {
      onReset();
    }
  };

  const formatDisplayDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('zh-TW');
  };

  return (
    <div className="relative">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      
      <div className="relative">
        <input
          type="date"
          value={currentDate}
          onChange={handleDateChange}
          disabled={disabled}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
          placeholder={placeholder}
        />
        
        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
          <Calendar className="h-4 w-4 text-gray-400" />
        </div>
      </div>

      {/* 顯示當前選擇的日期 */}
      {currentDate && (
        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm text-gray-600">
            已選擇：{formatDisplayDate(currentDate)}
          </span>
          
          {showReset && onReset && (
            <button
              onClick={handleReset}
              className="text-xs text-red-600 hover:text-red-800 flex items-center"
            >
              <X className="h-3 w-3 mr-1" />
              重置為原始日期
            </button>
          )}
        </div>
      )}
    </div>
  );
}
