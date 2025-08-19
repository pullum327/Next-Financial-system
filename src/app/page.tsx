'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '../components/Navigation';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useInvoices } from '../contexts/InvoiceContext';
import { useContracts } from '../contexts/ContractContext';
import { useLanguage } from '../contexts/LanguageContext';
import GlobalAmountDisplay from '../components/GlobalAmountDisplay';
import ContractModal from '../components/ContractModal';
import { Contract } from '../types/contract';

export default function HomePage() {
  const { t } = useLanguage();
  const router = useRouter();
  
  const { 
    amountSummary,
    loading: invoicesLoading, 
    error: invoicesError 
  } = useInvoices();

  const {
    contracts,
    contractSummary,
    loading: contractsLoading,
    error: contractsError,
    addContract
  } = useContracts();

  const [isContractModalOpen, setIsContractModalOpen] = useState(false);

  // 計算付款條件圖表數據
  const paymentTermsData = useMemo(() => {
    // 從實際合約數據計算付款條件分布
    const totalValue = contracts.reduce((sum, c) => sum + c.totalValue, 0);
    if (totalValue === 0) {
      return [
        { name: t('dashboard.prepayment'), value: 30, color: '#3B82F6' },
        { name: t('dashboard.milestonePayment'), value: 40, color: '#10B981' },
        { name: t('dashboard.completionPayment'), value: 30, color: '#F59E0B' }
      ];
    }

    // 計算實際的付款條件分布
    const paymentTerms = contracts.flatMap(c => c.paymentTerms);
    const termGroups = {
      [t('dashboard.prepayment')]: 0,
      [t('dashboard.milestonePayment')]: 0,
      [t('dashboard.completionPayment')]: 0
    };

    paymentTerms.forEach(term => {
      // 找到對應的合約來計算金額
      const contract = contracts.find(c => c.paymentTerms.some(pt => pt.id === term.id));
      if (contract) {
        const amount = (contract.totalValue * term.percentage / 100);
        if (term.description.includes('預付') || term.description.includes('簽約')) {
          termGroups[t('dashboard.prepayment')] += amount;
        } else if (term.description.includes('里程碑') || term.description.includes('階段')) {
          termGroups[t('dashboard.milestonePayment')] += amount;
        } else {
          termGroups[t('dashboard.completionPayment')] += amount;
        }
      }
    });

    const total = Object.values(termGroups).reduce((sum, val) => sum + val, 0);
    if (total === 0) {
      return [
        { name: t('dashboard.prepayment'), value: 30, color: '#3B82F6' },
        { name: t('dashboard.milestonePayment'), value: 40, color: '#10B981' },
        { name: t('dashboard.completionPayment'), value: 30, color: '#F59E0B' }
      ];
    }

    return [
      { 
        name: t('dashboard.prepayment'), 
        value: Math.round((termGroups[t('dashboard.prepayment')] / total) * 100), 
        color: '#3B82F6' 
      },
      { 
        name: t('dashboard.milestonePayment'), 
        value: Math.round((termGroups[t('dashboard.milestonePayment')] / total) * 100), 
        color: '#10B981' 
      },
      { 
        name: t('dashboard.completionPayment'), 
        value: Math.round((termGroups[t('dashboard.completionPayment')] / total) * 100), 
        color: '#F59E0B' 
      }
    ];
  }, [contracts, t]);

  // 處理新增合約
  const handleAddContract = (contract: Contract) => {
    addContract(contract);
    alert(t('contracts.createSuccess'));
  };

  // 顯示加載狀態
  if (invoicesLoading || contractsLoading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{t('common.loading')}</p>
          </div>
        </div>
      </div>
    );
  }

  // 顯示錯誤狀態
  if (invoicesError || contractsError) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              <p className="font-bold">{t('common.error')}</p>
              <p>{invoicesError || contractsError}</p>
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
            {t('dashboard.title')}
          </h1>
          <p className="text-base md:text-lg text-gray-600">
            {t('dashboard.description')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* 全局金額統計顯示 */}
        <GlobalAmountDisplay />

        {/* 合約摘要統計 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <svg className="h-5 w-5 md:h-6 md:w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">{t('dashboard.totalContracts')}</p>
                <p className="text-xl md:text-2xl font-bold text-gray-900">{contractSummary.totalContracts}</p>
              </div>
            </div>
          </div>

          <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <svg className="h-5 w-5 md:h-6 md:w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">{t('dashboard.activeContracts')}</p>
                <p className="text-xl md:text-2xl font-bold text-gray-900">{contractSummary.activeContracts}</p>
              </div>
            </div>
          </div>

          <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <svg className="h-5 w-5 md:h-6 md:w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">{t('dashboard.totalValue')}</p>
                <p className="text-lg md:text-2xl font-bold text-gray-900">
                  {new Intl.NumberFormat('zh-TW', {
                    style: 'currency',
                    currency: 'TWD',
                    minimumFractionDigits: 0
                  }).format(contractSummary.totalValue)}
                </p>
              </div>
            </div>
          </div>

          <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <svg className="h-5 w-5 md:h-6 md:w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">{t('dashboard.pendingPayments')}</p>
                <p className="text-lg md:text-2xl font-bold text-gray-900">
                  {new Intl.NumberFormat('zh-TW', {
                    style: 'currency',
                    currency: 'TWD',
                    minimumFractionDigits: 0
                  }).format(contractSummary.pendingPayments)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 付款條件圓餅圖 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('dashboard.paymentTerms')}</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentTermsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {paymentTermsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('dashboard.systemOverview')}</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-sm text-gray-600">{t('dashboard.invoices')}</span>
                <span className="text-sm font-medium text-blue-600">{t('dashboard.complete')}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm text-gray-600">{t('dashboard.contracts')}</span>
                <span className="text-sm font-medium text-green-600">{t('dashboard.complete')}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <span className="text-sm text-gray-600">{t('dashboard.financialAnalysis')}</span>
                <span className="text-sm font-medium text-purple-600">{t('dashboard.complete')}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                <span className="text-sm text-gray-600">{t('dashboard.dataSync')}</span>
                <span className="text-sm font-medium text-amber-600">{t('dashboard.realtime')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 快速操作 */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('dashboard.quickActions')}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <button 
              className="btn-primary"
              onClick={() => setIsContractModalOpen(true)}
            >
              <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              {t('dashboard.addContract')}
            </button>
            <button 
              className="btn-secondary"
              onClick={() => router.push('/invoices')}
            >
              <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {t('dashboard.viewInvoices')}
            </button>
            <button 
              className="btn-secondary"
              onClick={() => router.push('/insights')}
            >
              <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              {t('dashboard.financialAnalysis')}
            </button>

          </div>
        </div>
      </div>

      {/* 新增合約彈出視窗 */}
      <ContractModal
        isOpen={isContractModalOpen}
        onClose={() => setIsContractModalOpen(false)}
        onSave={handleAddContract}
      />
    </div>
  );
}
