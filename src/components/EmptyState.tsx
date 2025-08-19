'use client';

import { FileText } from 'lucide-react';

interface EmptyStateProps {
  searchTerm: string;
  filterStatus: string;
}

export default function EmptyState({ searchTerm, filterStatus }: EmptyStateProps) {
  return (
    <div className="text-center py-12">
      <FileText className="mx-auto h-12 w-12 text-gray-400" />
      <h3 className="mt-2 text-sm font-medium text-gray-900">沒有找到發票</h3>
      <p className="mt-1 text-sm text-gray-500">
        {searchTerm || filterStatus !== 'all' 
          ? '嘗試調整搜尋條件或過濾器' 
          : '開始創建您的第一張發票'
        }
      </p>
    </div>
  );
}
