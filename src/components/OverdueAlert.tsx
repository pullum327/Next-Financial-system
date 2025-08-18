'use client';

import { useState, useEffect } from 'react';
import { AlertTriangle, X, Eye } from 'lucide-react';
import { Invoice } from '../types/contract';
import { 
  getOverdueInvoices, 
  getUpcomingDueInvoices, 
  getInvoicesFromStorage,
  processOverdueStatus 
} from '../services/invoiceService';
import { formatCurrency, formatDate } from '../utils/formatters';

interface OverdueAlertProps {
  onViewInvoice: (invoice: Invoice) => void;
}

export default function OverdueAlert({ onViewInvoice }: OverdueAlertProps) {
  const [overdueInvoices, setOverdueInvoices] = useState<Invoice[]>([]);
  const [upcomingDueInvoices, setUpcomingDueInvoices] = useState<Invoice[]>([]);
  const [isVisible, setIsVisible] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const updateAlerts = () => {
      // 從 localStorage 讀取數據
      const currentInvoices = getInvoicesFromStorage();
      
      // 處理逾期狀態
      const { updatedInvoices, hasChanges } = processOverdueStatus(currentInvoices);
      
      // 如果有變化，更新 localStorage
      if (hasChanges) {
        // 這裡我們需要一個方式來更新父組件的狀態
        // 暫時先更新本地狀態
        setOverdueInvoices(getOverdueInvoices(updatedInvoices));
        setUpcomingDueInvoices(getUpcomingDueInvoices(updatedInvoices));
      } else {
        setOverdueInvoices(getOverdueInvoices(currentInvoices));
        setUpcomingDueInvoices(getUpcomingDueInvoices(currentInvoices));
      }
    };

    // 初始更新
    updateAlerts();

    // 每分鐘更新一次
    const interval = setInterval(updateAlerts, 60 * 1000);

    return () => clearInterval(interval);
  }, [isClient]);

  // 在客戶端渲染之前，不顯示任何內容
  if (!isClient) {
    return null;
  }

  if (!isVisible || (overdueInvoices.length === 0 && upcomingDueInvoices.length === 0)) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-red-50 to-orange-50 border-b border-red-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center mb-3">
              <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
              <h3 className="text-lg font-semibold text-red-800">發票提醒</h3>
            </div>
            
            <div className="space-y-3">
              {/* 逾期發票提醒 */}
              {overdueInvoices.length > 0 && (
                <div className="bg-red-100 border border-red-300 rounded-lg p-3">
                  <h4 className="font-medium text-red-800 mb-2">
                    🚨 逾期發票 ({overdueInvoices.length} 張)
                  </h4>
                  <div className="space-y-2">
                    {overdueInvoices.slice(0, 3).map((invoice) => (
                      <div key={invoice.id} className="flex justify-between items-center text-sm">
                        <span className="text-red-700">
                          {invoice.invoiceNumber} - {invoice.clientName}
                        </span>
                        <div className="flex items-center space-x-2">
                          <span className="text-red-600">
                            {formatCurrency(invoice.amount)}
                          </span>
                          <button
                            onClick={() => onViewInvoice(invoice)}
                            className="text-red-600 hover:text-red-800 text-xs underline"
                          >
                            查看詳情
                          </button>
                        </div>
                      </div>
                    ))}
                    {overdueInvoices.length > 3 && (
                      <div className="text-xs text-red-600">
                        還有 {overdueInvoices.length - 3} 張逾期發票...
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 即將到期提醒 */}
              {upcomingDueInvoices.length > 0 && (
                <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-3">
                  <h4 className="font-medium text-yellow-800 mb-2">
                    ⏰ 即將到期 ({upcomingDueInvoices.length} 張)
                  </h4>
                  <div className="space-y-2">
                    {upcomingDueInvoices.slice(0, 3).map((invoice) => {
                      const daysUntilDue = Math.ceil(
                        (new Date(invoice.customDueDate || invoice.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                      );
                      
                      return (
                        <div key={invoice.id} className="flex justify-between items-center text-sm">
                          <span className="text-yellow-700">
                            {invoice.invoiceNumber} - {invoice.clientName}
                          </span>
                          <div className="flex items-center space-x-2">
                            <span className="text-yellow-600">
                              {daysUntilDue} 天後到期
                            </span>
                            <button
                              onClick={() => onViewInvoice(invoice)}
                              className="text-yellow-600 hover:text-yellow-800 text-xs underline"
                            >
                              查看詳情
                            </button>
                          </div>
                        </div>
                      );
                    })}
                    {upcomingDueInvoices.length > 3 && (
                      <div className="text-xs text-yellow-600">
                        還有 {upcomingDueInvoices.length - 3} 張即將到期...
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <button
            onClick={() => setIsVisible(false)}
            className="text-red-400 hover:text-red-600 transition-colors duration-200 ml-4"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
