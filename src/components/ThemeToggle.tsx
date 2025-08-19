'use client';

import { useLanguage } from '../contexts/LanguageContext';

export default function ThemeToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-2">
      {/* 語言切換按鈕 */}
      <button
        onClick={toggleLanguage}
        className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
        title={language === 'zh' ? 'Switch to English' : '切換為中文'}
      >
        {language === 'zh' ? 'EN' : '中'}
      </button>
    </div>
  );
}
