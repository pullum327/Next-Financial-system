'use client';

import { useState, useEffect } from 'react';
import { FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { InvoiceSummary } from '../types/contract';
import { useLanguage } from '../contexts/LanguageContext';

interface InvoiceStatsProps {
  summary: InvoiceSummary;
}

export default function InvoiceStats({ summary }: InvoiceStatsProps) {
  const { t } = useLanguage();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // 在客戶端渲染之前，顯示加載狀態或默認值
  if (!isClient) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
        <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.1s'}}>
          <div className="flex items-center">
            <div className="stat-icon">
              <FileText className="h-5 w-5 md:h-6 md:w-6 text-blue-600" />
            </div>
            <div className="ml-3 md:ml-4">
              <p className="text-xs md:text-sm font-medium text-gray-600">{t('invoices.totalInvoices')}</p>
              <p className="text-xl md:text-2xl font-bold text-gray-900">-</p>
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          <div className="flex items-center">
            <div className="stat-icon">
              <Clock className="h-5 w-5 md:h-6 md:w-6 text-orange-600" />
            </div>
            <div className="ml-3 md:ml-4">
              <p className="text-xs md:text-sm font-medium text-gray-600">{t('invoices.pending')}</p>
              <p className="text-lg md:text-2xl font-bold text-gray-900">-</p>
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.3s'}}>
          <div className="flex items-center">
            <div className="stat-icon">
              <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-green-600" />
            </div>
            <div className="ml-3 md:ml-4">
              <p className="text-xs md:text-sm font-medium text-gray-600">{t('invoices.paid')}</p>
              <p className="text-lg md:text-2xl font-bold text-gray-900">-</p>
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          <div className="flex items-center">
            <div className="stat-icon">
              <AlertCircle className="h-5 w-5 md:h-6 md:w-6 text-red-600" />
            </div>
            <div className="ml-3 md:ml-4">
              <p className="text-xs md:text-sm font-medium text-gray-600">{t('invoices.overdue')}</p>
              <p className="text-lg md:text-2xl font-bold text-gray-900">-</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
      <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.1s'}}>
        <div className="flex items-center">
          <div className="stat-icon">
            <FileText className="h-5 w-5 md:h-6 md:w-6 text-blue-600" />
          </div>
          <div className="ml-3 md:ml-4">
            <p className="text-xs md:text-sm font-medium text-gray-600">{t('invoices.totalInvoices')}</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900">{summary.totalInvoices}</p>
          </div>
        </div>
      </div>

      <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        <div className="flex items-center">
          <div className="stat-icon">
            <Clock className="h-5 w-5 md:h-6 md:w-6 text-orange-600" />
          </div>
          <div className="ml-3 md:ml-4">
            <p className="text-xs md:text-sm font-medium text-gray-600">{t('invoices.pending')}</p>
            <p className="text-lg md:text-2xl font-bold text-gray-900">
              {summary.draftInvoices + summary.sentInvoices}
            </p>
          </div>
        </div>
      </div>

      <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.3s'}}>
        <div className="flex items-center">
          <div className="stat-icon">
            <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-green-600" />
          </div>
          <div className="ml-3 md:ml-4">
            <p className="text-xs md:text-sm font-medium text-gray-600">{t('invoices.paid')}</p>
            <p className="text-lg md:text-2xl font-bold text-gray-900">{summary.paidInvoices}</p>
          </div>
        </div>
      </div>

      <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.4s'}}>
        <div className="flex items-center">
          <div className="stat-icon">
            <AlertCircle className="h-5 w-5 md:h-6 md:w-6 text-red-600" />
          </div>
          <div className="ml-3 md:ml-4">
            <p className="text-xs md:text-sm font-medium text-gray-600">{t('invoices.overdue')}</p>
            <p className="text-lg md:text-2xl font-bold text-gray-900">{summary.overdueInvoices}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
