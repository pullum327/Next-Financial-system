'use client';

import { useInvoices } from '../contexts/InvoiceContext';
import { useLanguage } from '../contexts/LanguageContext';
import { formatCurrency } from '../utils/formatters';
import { TrendingUp, TrendingDown, DollarSign, FileText, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function GlobalAmountDisplay() {
  const { t } = useLanguage();
  const { amountSummary, loading, error } = useInvoices();

  if (loading) {
    return (
      <div className="bg-white/90 backdrop-blur-md shadow-lg border border-gray-200 rounded-lg p-4 mb-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <p className="text-red-700 text-sm">{t('dashboard.loadAmountError')}</p>
      </div>
    );
  }

  const getCollectionRateColor = (rate: number) => {
    if (rate >= 80) return 'text-green-600';
    if (rate >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getCollectionRateIcon = (rate: number) => {
    if (rate >= 80) return <TrendingUp className="h-4 w-4 text-green-600" />;
    if (rate >= 60) return <TrendingUp className="h-4 w-4 text-yellow-600" />;
    return <TrendingDown className="h-4 w-4 text-red-600" />;
  };

  return (
    <div className="bg-white/90 backdrop-blur-md shadow-lg border border-gray-200 rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{t('dashboard.globalAmountStats')}</h3>
        <DollarSign className="h-6 w-6 text-blue-600" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 總發票數 */}
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            <FileText className="h-5 w-5 text-blue-600" />
          </div>
          <p className="text-sm text-gray-600">{t('dashboard.totalInvoices')}</p>
          <p className="text-xl font-bold text-blue-900">{amountSummary.totalInvoices}</p>
        </div>

        {/* 總金額 */}
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            <DollarSign className="h-5 w-5 text-green-600" />
          </div>
          <p className="text-sm text-gray-600">{t('dashboard.totalAmount')}</p>
          <p className="text-xl font-bold text-green-900">
            {formatCurrency(amountSummary.totalAmount)}
          </p>
        </div>

        {/* 已收款金額 */}
        <div className="text-center p-3 bg-emerald-50 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            <CheckCircle className="h-5 w-5 text-emerald-600" />
          </div>
          <p className="text-sm text-gray-600">{t('dashboard.paidAmount')}</p>
          <p className="text-xl font-bold text-emerald-900">
            {formatCurrency(amountSummary.paidAmount)}
          </p>
        </div>

        {/* 收款率 */}
        <div className="text-center p-3 bg-amber-50 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            {getCollectionRateIcon(amountSummary.collectionRate)}
          </div>
          <p className="text-sm text-gray-600">{t('dashboard.collectionRate')}</p>
          <p className={`text-xl font-bold ${getCollectionRateColor(amountSummary.collectionRate)}`}>
            {amountSummary.collectionRate.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* 詳細金額統計 */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center">
            <Clock className="h-4 w-4 text-orange-600 mr-2" />
            <span className="text-sm text-gray-600">{t('dashboard.pendingAmount')}</span>
          </div>
          <span className="font-semibold text-gray-900">
            {formatCurrency(amountSummary.pendingAmount)}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center">
            <AlertCircle className="h-4 w-4 text-red-600 mr-2" />
            <span className="text-sm text-gray-600">{t('dashboard.overdueAmount')}</span>
          </div>
          <span className="font-semibold text-gray-900">
            {formatCurrency(amountSummary.overdueAmount)}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center">
            <TrendingUp className="h-4 w-4 text-blue-600 mr-2" />
            <span className="text-sm text-gray-600">{t('dashboard.averageInvoice')}</span>
          </div>
          <span className="font-semibold text-gray-900">
            {formatCurrency(amountSummary.totalInvoices > 0 ? 
              amountSummary.totalAmount / amountSummary.totalInvoices : 0
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
