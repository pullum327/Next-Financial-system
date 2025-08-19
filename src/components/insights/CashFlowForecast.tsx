'use client';

import { Calendar, TrendingUp, DollarSign, AlertTriangle } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { UpcomingInvoice } from '../../types/contract';
import { useLanguage } from '../../contexts/LanguageContext';

interface MonthlyForecast {
  month: string;
  count: number;
  amount: number;
  invoices: UpcomingInvoice[];
}

interface ForecastData {
  totalExpected: number;
  totalCount: number;
  monthlyForecast: MonthlyForecast[];
}

interface CashFlowForecastProps {
  data: ForecastData;
}

export default function CashFlowForecast({ data }: CashFlowForecastProps) {
  const { t } = useLanguage();
  const getMonthColor = (index: number) => {
    const colors = [
      'from-blue-50 to-blue-100 border-blue-200',
      'from-purple-50 to-purple-100 border-purple-200',
      'from-indigo-50 to-indigo-100 border-indigo-200'
    ];
    return colors[index] || colors[0];
  };

  const getMonthIconColor = (index: number) => {
    const colors = ['text-blue-600', 'text-purple-600', 'text-indigo-600'];
    return colors[index] || colors[0];
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">
        {t('insights.cashFlowForecast')}
      </h2>

      {/* 總體預測 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700">{t('insights.expectedTotalIncome')}</p>
              <p className="text-3xl font-bold text-green-900">
                {formatCurrency(data.totalExpected)}
              </p>
              <p className="text-sm text-green-600 mt-1">
                {t('insights.fromUpcomingInvoicesPrefix')} {data.totalCount} {t('insights.fromUpcomingInvoicesSuffix')}
              </p>
            </div>
            <TrendingUp className="h-12 w-12 text-green-600" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg p-6 border border-amber-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-amber-700">{t('insights.averageMonthlyIncome')}</p>
              <p className="text-3xl font-bold text-amber-900">
                {formatCurrency(data.totalExpected / 3)}
              </p>
              <p className="text-sm text-amber-600 mt-1">
                {t('insights.nextThreeMonthsAverage')}
              </p>
            </div>
            <Calendar className="h-12 w-12 text-amber-600" />
          </div>
        </div>
      </div>

      {/* 月度預測 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.monthlyForecast.map((month, index) => (
          <div
            key={month.month}
            className={`bg-gradient-to-r ${getMonthColor(index)} rounded-lg p-6 border`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{month.month}</h3>
              <Calendar className={`h-6 w-6 ${getMonthIconColor(index)}`} />
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">{t('insights.invoiceCount')}</span>
                <span className="text-lg font-semibold text-gray-900">{month.count}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">{t('insights.expectedAmount')}</span>
                <span className="text-xl font-bold text-gray-900">
                  {formatCurrency(month.amount)}
                </span>
              </div>

              {month.count > 0 && (
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs text-gray-500 mb-2">{t('insights.mainItems')}：</p>
                  <div className="space-y-1">
                    {month.invoices.slice(0, 2).map((invoice, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <span className="text-gray-600 truncate flex-1">
                          {invoice.clientName}
                        </span>
                        <span className="text-gray-900 font-medium ml-2">
                          {formatCurrency(invoice.expectedAmount)}
                        </span>
                      </div>
                    ))}
                    {month.invoices.length > 2 && (
                      <p className="text-xs text-gray-500 text-center">
                        {t('insights.moreItemsPrefix')} {month.invoices.length - 2} {t('insights.moreItemsSuffix')}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 預測說明 */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-start">
          <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 mr-3 flex-shrink-0" />
          <div className="text-sm text-gray-700">
            <p className="font-medium text-gray-900 mb-1">{t('insights.forecastNote')}</p>
            <p>
              {t('insights.forecastDescription')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
