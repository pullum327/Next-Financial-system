'use client';

import { TrendingUp, TrendingDown, DollarSign, FileText, CheckCircle, Clock } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { useLanguage } from '../../contexts/LanguageContext';

interface PerformanceData {
  totalInvoices: number;
  collectedInvoices: number;
  uncollectedInvoices: number;
  totalAmount: number;
  collectedAmount: number;
  uncollectedAmount: number;
  collectionRate: number;
}

interface PerformanceOverviewProps {
  data: PerformanceData;
}

export default function PerformanceOverview({ data }: PerformanceOverviewProps) {
  const { t } = useLanguage();
  const getCollectionRateColor = (rate: number) => {
    if (rate >= 80) return 'text-green-600';
    if (rate >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getCollectionRateIcon = (rate: number) => {
    if (rate >= 80) return <TrendingUp className="h-5 w-5 text-green-600" />;
    if (rate >= 60) return <TrendingUp className="h-5 w-5 text-yellow-600" />;
    return <TrendingDown className="h-5 w-5 text-red-600" />;
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">
        {t('insights.performanceOverview')}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* 總發票數 */}
        <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.1s'}}>
          <div className="flex items-center">
            <div className="stat-icon">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{t('insights.totalInvoices')}</p>
              <p className="text-2xl font-bold text-gray-900">{data.totalInvoices}</p>
              <p className="text-xs text-gray-500">{t('insights.invoiceUnit')}</p>
            </div>
          </div>
        </div>

        {/* 已收款數 */}
        <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          <div className="flex items-center">
            <div className="stat-icon">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{t('insights.collectedInvoices')}</p>
              <p className="text-2xl font-bold text-gray-900">{data.collectedInvoices}</p>
              <p className="text-xs text-gray-500">{t('insights.invoiceUnit')}</p>
            </div>
          </div>
        </div>

        {/* 未收款數 */}
        <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.3s'}}>
          <div className="flex items-center">
            <div className="stat-icon">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{t('insights.uncollectedInvoices')}</p>
              <p className="text-2xl font-bold text-gray-900">{data.uncollectedInvoices}</p>
              <p className="text-xs text-gray-500">{t('insights.invoiceUnit')}</p>
            </div>
          </div>
        </div>

        {/* 收款率 */}
        <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          <div className="flex items-center">
            <div className="stat-icon">
              {getCollectionRateIcon(data.collectionRate)}
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{t('insights.collectionRate')}</p>
              <p className={`text-2xl font-bold ${getCollectionRateColor(data.collectionRate)}`}>
                {data.collectionRate.toFixed(1)}%
              </p>
              <p className="text-xs text-gray-500">{t('insights.successRate')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 金額統計 */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700">{t('insights.totalInvoiceAmount')}</p>
              <p className="text-2xl font-bold text-blue-900">
                {formatCurrency(data.totalAmount)}
              </p>
            </div>
            <DollarSign className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700">{t('insights.collectedAmount')}</p>
              <p className="text-2xl font-bold text-green-900">
                {formatCurrency(data.collectedAmount)}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-6 border border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-orange-700">{t('insights.uncollectedAmount')}</p>
              <p className="text-2xl font-bold text-orange-900">
                {formatCurrency(data.uncollectedAmount)}
              </p>
            </div>
            <Clock className="h-8 w-8 text-orange-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
