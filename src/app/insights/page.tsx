'use client';

import { useMemo } from 'react';
import Navigation from '../../components/Navigation';
import PerformanceOverview from '../../components/insights/PerformanceOverview';
import CashFlowForecast from '../../components/insights/CashFlowForecast';
import RiskAlerts from '../../components/insights/RiskAlerts';
import TrendAnalysis from '../../components/insights/TrendAnalysis';
import { useInvoices } from '../../contexts/InvoiceContext';
import { useLanguage } from '../../contexts/LanguageContext';

export default function InsightsPage() {
  const { t } = useLanguage();
  
  const { 
    invoices, 
    upcomingInvoices, 
    amountSummary,
    monthlyStats,
    loading, 
    error 
  } = useInvoices();

  // 計算過去一個月的績效數據（使用全局共享的數據）
  const performanceData = useMemo(() => {
    // 使用 Context 中的 amountSummary 數據
    return {
      totalInvoices: amountSummary.totalInvoices,
      collectedInvoices: Math.round((amountSummary.paidAmount / amountSummary.totalAmount) * amountSummary.totalInvoices),
      uncollectedInvoices: amountSummary.totalInvoices - Math.round((amountSummary.paidAmount / amountSummary.totalAmount) * amountSummary.totalInvoices),
      totalAmount: amountSummary.totalAmount,
      collectedAmount: amountSummary.paidAmount,
      uncollectedAmount: amountSummary.pendingAmount + amountSummary.overdueAmount,
      collectionRate: amountSummary.collectionRate
    };
  }, [amountSummary]);

  // 計算未來三個月的預測
  const forecastData = useMemo(() => {
    const now = new Date();
    const threeMonthsFromNow = new Date(now.getFullYear(), now.getMonth() + 3, now.getDate());
    
    const futureInvoices = upcomingInvoices.filter(up => {
      const expectedDate = new Date(up.expectedDate);
      return expectedDate <= threeMonthsFromNow;
    });

    // 按月份分組
    const monthlyForecast = [];
    for (let i = 1; i <= 3; i++) {
      const monthStart = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const monthEnd = new Date(now.getFullYear(), now.getMonth() + i + 1, 0);
      
      const monthInvoices = futureInvoices.filter(up => {
        const expectedDate = new Date(up.expectedDate);
        return expectedDate >= monthStart && expectedDate <= monthEnd;
      });

      const monthTotal = monthInvoices.reduce((sum, up) => sum + up.expectedAmount, 0);
      const monthName = monthStart.toLocaleDateString('zh-TW', { month: 'long' });
      
      monthlyForecast.push({
        month: monthName,
        count: monthInvoices.length,
        amount: monthTotal,
        invoices: monthInvoices
      });
    }

    return {
      totalExpected: futureInvoices.reduce((sum, up) => sum + up.expectedAmount, 0),
      totalCount: futureInvoices.length,
      monthlyForecast
    };
  }, [upcomingInvoices]);

  // 識別風險項目
  const riskItems = useMemo(() => {
    const now = new Date();
    const normalPaymentWindow = 30; // {t('insights.normalPaymentWindow')}
    
    return upcomingInvoices
      .filter(up => {
        const expectedDate = new Date(up.expectedDate);
        const daysUntilDue = Math.ceil((expectedDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        return daysUntilDue < normalPaymentWindow;
      })
      .map(up => ({
        ...up,
        daysUntilDue: Math.ceil((new Date(up.expectedDate).getTime() - now.getTime()) / (1000 * 60 * 60 * 24)),
        riskLevel: up.priority === 'high' ? 'high' : up.priority === 'medium' ? 'medium' : 'low'
      }))
      .sort((a, b) => a.daysUntilDue - b.daysUntilDue);
  }, [upcomingInvoices]);

  // 顯示加載狀態
  if (loading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-lg text-gray-600">{t('insights.loading')}</p>
          </div>
        </div>
      </div>
    );
  }

  // 顯示錯誤狀態
  if (error) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              <p className="font-bold">{t('insights.loadError')}</p>
              <p>{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* 頁面標題 */}
      <div className="bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold gradient-text mb-2 md:mb-3">
            {t('insights.title')}
          </h1>
          <p className="text-base md:text-lg text-gray-600">
            {t('insights.description')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* 績效概覽 */}
        <PerformanceOverview data={performanceData} />

        {/* 現金流預測 */}
        <CashFlowForecast data={forecastData} />

        {/* 風險提醒 */}
        <RiskAlerts riskItems={riskItems} />

        {/* 趨勢分析 - 使用全局共享的月度統計 */}
        <TrendAnalysis 
          invoices={invoices} 
          monthlyStats={monthlyStats}
        />
      </div>
    </div>
  );
}
