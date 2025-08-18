'use client';

import { Plus, Eye } from 'lucide-react';
import { UpcomingInvoice } from '../types/contract';
import { formatCurrency, formatDate, getPriorityBadgeClass, getPriorityText } from '../utils/formatters';

interface UpcomingInvoicesProps {
  upcomingInvoices: UpcomingInvoice[];
  onViewDetails: (upcoming: UpcomingInvoice) => void;
  onCreateInvoice: (upcoming: UpcomingInvoice) => void;
}

export default function UpcomingInvoices({ 
  upcomingInvoices, 
  onViewDetails, 
  onCreateInvoice 
}: UpcomingInvoicesProps) {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4 md:mb-6">
        <h2 className="text-lg md:text-xl font-semibold text-gray-900">即將開立的發票</h2>
        <span className="text-sm text-gray-500">
          根據合約付款條件自動生成
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {upcomingInvoices.map((upcoming) => (
          <div key={upcoming.id} className="card p-4 md:p-6 hover:shadow-lg transition-shadow duration-200">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-gray-900 text-sm md:text-base">
                  {upcoming.clientName}
                </h3>
                <p className="text-xs text-gray-600">{upcoming.contractNumber}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityBadgeClass(upcoming.priority)}`}>
                {getPriorityText(upcoming.priority)}優先
              </span>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">預計金額：</span>
                <span className="font-medium">{formatCurrency(upcoming.expectedAmount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">預計日期：</span>
                <span className="font-medium">{formatDate(upcoming.expectedDate)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">剩餘天數：</span>
                <span className={`font-medium ${upcoming.daysUntilDue <= 7 ? 'text-red-600' : upcoming.daysUntilDue <= 30 ? 'text-orange-600' : 'text-green-600'}`}>
                  {upcoming.daysUntilDue} 天
                </span>
              </div>
            </div>
            
            <div className="text-xs text-gray-600 mb-4">
              <p className="mb-1">{upcoming.paymentTermDescription}</p>
              {upcoming.milestoneName && (
                <p>關聯里程碑：{upcoming.milestoneName}</p>
              )}
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => onViewDetails(upcoming)}
                className="btn-secondary text-xs flex-1"
              >
                <Eye className="h-3 w-3 mr-1" />
                查看詳情
              </button>
              <button
                onClick={() => onCreateInvoice(upcoming)}
                className="btn-primary text-xs flex-1"
              >
                <Plus className="h-3 w-3 mr-1" />
                開立發票
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
