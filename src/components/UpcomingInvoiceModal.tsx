'use client';

import { Plus } from 'lucide-react';
import { UpcomingInvoice } from '../types/contract';
import { formatCurrency, formatDate, getPriorityBadgeClass, getPriorityText } from '../utils/formatters';

interface UpcomingInvoiceModalProps {
  upcoming: UpcomingInvoice | null;
  onClose: () => void;
  onCreateInvoice: (upcoming: UpcomingInvoice) => void;
}

export default function UpcomingInvoiceModal({ 
  upcoming, 
  onClose, 
  onCreateInvoice 
}: UpcomingInvoiceModalProps) {
  if (!upcoming) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="mt-3">
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <h3 className="text-lg md:text-xl font-semibold text-gray-900">
              即將開立發票詳情
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-4 md:space-y-6">
            <div className="card p-4 md:p-6">
              <h4 className="font-semibold text-gray-900 mb-3 md:mb-4 text-base md:text-lg">基本資訊</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 text-sm">
                <div>
                  <span className="text-gray-600">客戶名稱：</span>
                  <span className="font-medium">{upcoming.clientName}</span>
                </div>
                <div>
                  <span className="text-gray-600">合約編號：</span>
                  <span className="font-medium">{upcoming.contractNumber}</span>
                </div>
                <div>
                  <span className="text-gray-600">預計金額：</span>
                  <span className="font-medium">{formatCurrency(upcoming.expectedAmount)}</span>
                </div>
                <div>
                  <span className="text-gray-600">預計日期：</span>
                  <span className="font-medium">{formatDate(upcoming.expectedDate)}</span>
                </div>
                <div>
                  <span className="text-gray-600">剩餘天數：</span>
                  <span className={`font-medium ${upcoming.daysUntilDue <= 7 ? 'text-red-600' : upcoming.daysUntilDue <= 30 ? 'text-orange-600' : 'text-green-600'}`}>
                    {upcoming.daysUntilDue} 天
                  </span>
                </div>
                <div>
                  <span className="text-gray-600">優先級：</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityBadgeClass(upcoming.priority)}`}>
                    {getPriorityText(upcoming.priority)}
                  </span>
                </div>
              </div>
            </div>

            <div className="card p-4 md:p-6">
              <h4 className="font-semibold text-gray-900 mb-3 md:mb-4 text-base md:text-lg">付款條件</h4>
              <div className="space-y-2">
                <p className="text-sm text-gray-700">{upcoming.paymentTermDescription}</p>
                {upcoming.milestoneName && (
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-blue-900">關聯里程碑</p>
                    <p className="text-sm text-blue-700">{upcoming.milestoneName}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => onCreateInvoice(upcoming)}
                className="btn-primary flex-1"
              >
                <Plus className="h-4 w-4 mr-2" />
                立即開立發票
              </button>
              <button
                onClick={onClose}
                className="btn-secondary flex-1"
              >
                關閉
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
