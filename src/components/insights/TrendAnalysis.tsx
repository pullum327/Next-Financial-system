'use client';

import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, DollarSign } from 'lucide-react';
import { Invoice } from '../../types/contract';
import { formatCurrency } from '../../utils/formatters';
import { useLanguage } from '../../contexts/LanguageContext';

// 月度統計接口
interface MonthlyStats {
  month: string;
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  overdueAmount: number;
  invoiceCount: number;
}



interface TrendAnalysisProps {
  invoices: Invoice[];
  monthlyStats: MonthlyStats[];
}

export default function TrendAnalysis({ 
  invoices, 
  monthlyStats
}: TrendAnalysisProps) {
  const { t } = useLanguage();
  // 計算狀態分布
  const statusDistribution = useMemo(() => {
    const statusCounts = invoices.reduce((acc, inv) => {
      acc[inv.status] = (acc[inv.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(statusCounts).map(([status, count]) => ({
      status: status === 'draft' ? t('insights.statusDraft') : 
              status === 'sent' ? t('insights.statusSent') : 
              status === 'paid' ? t('insights.statusPaid') : 
              status === 'overdue' ? t('insights.statusOverdue') : t('insights.statusCancelled'),
      count,
      percentage: (count / invoices.length) * 100
    }));
  }, [invoices, t]);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const tooltipFormatter = (value: number, name: string) => {
    if (name.includes(t('insights.amount')) || name.includes('金額')) {
      return [formatCurrency(value), name];
    }
    return [value, name];
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">
        {t('insights.trendAnalysis')}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 月度趨勢圖表 - 使用全局共享的月度統計 */}
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('insights.pastSixMonthsTrend')}</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={tooltipFormatter} />
              <Bar dataKey="totalAmount" name={t('insights.totalAmount')} fill="#3B82F6" />
              <Bar dataKey="paidAmount" name={t('insights.collectedAmount')} fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 狀態分布圖表 */}
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('insights.invoiceStatusDistribution')}</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ status, percentage }) => `${status} ${percentage.toFixed(1)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {statusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>



      {/* 趨勢摘要 */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-700">{t('insights.totalInvoiceAmount')}</p>
              <p className="text-2xl font-bold text-blue-900">
                {formatCurrency(invoices.reduce((sum, inv) => sum + inv.amount, 0))}
              </p>
            </div>
            <DollarSign className="h-8 w-8 text-blue-700" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-700">{t('insights.averageInvoiceAmount')}</p>
              <p className="text-2xl font-bold text-green-900">
                {formatCurrency(invoices.length > 0 ? 
                  invoices.reduce((sum, inv) => sum + inv.amount, 0) / invoices.length : 0
                )}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-700">{t('insights.activeClients')}</p>
              <p className="text-2xl font-bold text-purple-900">
                {new Set(invoices.map(inv => inv.clientName)).size}
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
