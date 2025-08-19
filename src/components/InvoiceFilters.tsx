'use client';

import { Search } from 'lucide-react';

interface InvoiceFiltersProps {
  filterStatus: string;
  searchTerm: string;
  onFilterChange: (status: string) => void;
  onSearchChange: (term: string) => void;
}

export default function InvoiceFilters({
  filterStatus,
  searchTerm,
  onFilterChange,
  onSearchChange
}: InvoiceFiltersProps) {
  const filterOptions = [
    { value: 'all', label: '全部', color: 'bg-gray-100 text-gray-700' },
    { value: 'draft', label: '草稿', color: 'bg-gray-100 text-gray-700' },
    { value: 'sent', label: '已發送', color: 'bg-blue-100 text-blue-700' },
    { value: 'paid', label: '已付款', color: 'bg-green-100 text-green-700' },
    { value: 'overdue', label: '逾期', color: 'bg-red-100 text-red-700' }
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* 搜尋框 */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="搜尋客戶、發票號碼..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
      </div>
      
      {/* 狀態過濾器 */}
      <div className="flex flex-wrap gap-2">
        {filterOptions.map((filter) => (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
              filterStatus === filter.value
                ? filter.color
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}
