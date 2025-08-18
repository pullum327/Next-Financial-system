'use client';

import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Calendar, DollarSign, FileText, Users, TrendingUp } from 'lucide-react';
import { mockContracts } from '../data/mockData';
import { Contract, ContractSummary } from '../types/contract';
import Navigation from '../components/Navigation';
import { useMemo, useCallback } from 'react';

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe'];

export default function HomePage() {
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);

  // 計算摘要統計（memoized）
  const summary: ContractSummary = useMemo(() => ({
    totalContracts: mockContracts.length,
    activeContracts: mockContracts.filter(c => c.status === 'active').length,
    totalValue: mockContracts.reduce((sum, c) => sum + c.totalValue, 0),
    pendingPayments: mockContracts.reduce((sum, c) =>
      sum + c.paymentTerms
        .filter(pt => pt.status === 'pending')
        .reduce((ptSum, pt) => ptSum + (c.totalValue * pt.percentage / 100), 0),
      0
    ),
    completedPayments: mockContracts.reduce((sum, c) =>
      sum + c.paymentTerms
        .filter(pt => pt.status === 'completed')
        .reduce((ptSum, pt) => ptSum + (c.totalValue * pt.percentage / 100), 0),
      0
    )
  }), []);

  // 準備圓餅圖資料（memoized）
  const paymentChartData = useMemo(() => ([
    { name: '已完成付款', value: summary.completedPayments, color: '#22c55e' },
    { name: '待付款', value: summary.pendingPayments, color: '#f59e0b' }
  ]), [summary.completedPayments, summary.pendingPayments]);

  const contractValueData = useMemo(() => (
    mockContracts.map(contract => ({
      name: contract.clientName,
      value: contract.totalValue,
      color: COLORS[parseInt(contract.id) % COLORS.length]
    }))
  ), []);

  const formatCurrency = useCallback((amount: number) => {
    return new Intl.NumberFormat('zh-TW', {
      style: 'currency',
      currency: 'TWD',
      minimumFractionDigits: 0
    }).format(amount);
  }, []);

  const formatDate = useCallback((dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-TW');
  }, []);

  // 提供穩定的標籤/格式函式（避免每次 render 產生新函式）
  const renderPieLabel = useCallback(({ name, percent }: { name: string; percent: number }) => (
    `${name} ${(percent * 100).toFixed(0)}%`
  ), []);

  const tooltipCurrencyFormatter = useCallback((value: number | string) => {
    return formatCurrency(Number(value));
  }, [formatCurrency]);

  // 圖表元素本身也 memo 化，避免父層其他狀態變更導致重建
  const paymentPieElement = useMemo(() => (
    <ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
      <PieChart>
        <Pie
          data={paymentChartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={renderPieLabel}
          outerRadius={70}
          fill="#8884d8"
          dataKey="value"
        >
          {paymentChartData.map((entry, index) => (
            <Cell key={`cell-pay-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={tooltipCurrencyFormatter} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  ), [paymentChartData, renderPieLabel, tooltipCurrencyFormatter]);

  const contractValuePieElement = useMemo(() => (
    <ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
      <PieChart>
        <Pie
          data={contractValueData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={renderPieLabel}
          outerRadius={70}
          fill="#8884d8"
          dataKey="value"
        >
          {contractValueData.map((entry, index) => (
            <Cell key={`cell-val-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={tooltipCurrencyFormatter} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  ), [contractValueData, renderPieLabel, tooltipCurrencyFormatter]);

  return (
    <div className="min-h-screen">
      {/* 導航欄 */}
      <Navigation />
      
      {/* 頁面標題 */}
      <div className="bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold gradient-text mb-2 md:mb-3">合約與付款期限管理系統</h1>
          <p className="text-base md:text-lg text-gray-600">追蹤客戶合約、里程碑與付款進度</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* 統計卡片 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <FileText className="h-5 w-5 md:h-6 md:w-6 text-blue-600" />
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">總合約數</p>
                <p className="text-xl md:text-2xl font-bold text-gray-900">{summary.totalContracts}</p>
              </div>
            </div>
          </div>

          <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <TrendingUp className="h-5 w-5 md:h-6 md:w-6 text-green-600" />
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">活躍合約</p>
                <p className="text-xl md:text-2xl font-bold text-gray-900">{summary.activeContracts}</p>
              </div>
            </div>
          </div>

          <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <DollarSign className="h-5 w-5 md:h-6 md:w-6 text-purple-600" />
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">合約總值</p>
                <p className="text-lg md:text-2xl font-bold text-gray-900">{formatCurrency(summary.totalValue)}</p>
              </div>
            </div>
          </div>

          <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <Calendar className="h-5 w-5 md:h-6 md:w-6 text-orange-600" />
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">待付款</p>
                <p className="text-lg md:text-2xl font-bold text-gray-900">{formatCurrency(summary.pendingPayments)}</p>
              </div>
            </div>
          </div>

          <div className="stat-card animate-fade-in-up sm:col-span-2 lg:col-span-1" style={{animationDelay: '0.5s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <Users className="h-5 w-5 md:h-6 md:w-6 text-teal-600" />
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">已完成付款</p>
                <p className="text-lg md:text-2xl font-bold text-gray-900">{formatCurrency(summary.completedPayments)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 圖表區域 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
          {/* 付款進度圓餅圖 */}
          <div className="chart-container animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-4 md:mb-6">付款進度概覽</h3>
            {paymentPieElement}
          </div>

          {/* 合約價值分布圓餅圖 */}
          <div className="chart-container animate-fade-in-up" style={{animationDelay: '0.7s'}}>
            <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-4 md:mb-6">合約價值分布</h3>
            {contractValuePieElement}
          </div>
        </div>

        {/* 合約列表 */}
        <div className="table-container animate-fade-in-up" style={{animationDelay: '0.8s'}}>
          <div className="table-header">
            <h3 className="text-lg md:text-xl font-semibold text-gray-900">合約列表</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="px-3 py-3 md:px-6 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    客戶名稱
                  </th>
                  <th className="px-3 py-3 md:px-6 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    合約編號
                  </th>
                  <th className="px-3 py-3 md:px-6 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    開始日期
                  </th>
                  <th className="px-3 py-3 md:px-6 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                    結束日期
                  </th>
                  <th className="px-3 py-3 md:px-6 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    合約金額
                  </th>
                  <th className="px-3 py-3 md:px-6 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    狀態
                  </th>
                  <th className="px-3 py-3 md:px-6 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {mockContracts.map((contract) => (
                  <tr key={contract.id} className="table-row">
                    <td className="px-3 py-3 md:px-6 md:py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {contract.clientName}
                    </td>
                    <td className="px-3 py-3 md:px-6 md:py-4 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">
                      {contract.contractNumber}
                    </td>
                    <td className="px-3 py-3 md:px-6 md:py-4 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                      {formatDate(contract.startDate)}
                    </td>
                    <td className="px-3 py-3 md:px-6 md:py-4 whitespace-nowrap text-sm text-gray-500 hidden lg:table-cell">
                      {formatDate(contract.endDate)}
                    </td>
                    <td className="px-3 py-3 md:px-6 md:py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatCurrency(contract.totalValue)}
                    </td>
                    <td className="px-3 py-3 md:px-6 md:py-4 whitespace-nowrap">
                      <span className={`status-badge ${
                        contract.status === 'active' 
                          ? 'status-active' 
                          : contract.status === 'completed'
                          ? 'status-completed'
                          : 'status-cancelled'
                      }`}>
                        {contract.status === 'active' ? '進行中' : 
                         contract.status === 'completed' ? '已完成' : '已取消'}
                      </span>
                    </td>
                    <td className="px-3 py-3 md:px-6 md:py-4 whitespace-nowrap text-sm text-gray-500">
                      <button
                        onClick={() => setSelectedContract(contract)}
                        className="btn-secondary"
                      >
                        查看詳情
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 合約詳情彈出視窗 */}
      {selectedContract && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4 md:mb-6">
                <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                  {selectedContract.clientName} - 合約詳情
                </h3>
                <button
                  onClick={() => setSelectedContract(null)}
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
                      <span className="text-gray-600">合約編號：</span>
                      <span className="font-medium">{selectedContract.contractNumber}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">合約金額：</span>
                      <span className="font-medium">{formatCurrency(selectedContract.totalValue)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">開始日期：</span>
                      <span className="font-medium">{formatDate(selectedContract.startDate)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">結束日期：</span>
                      <span className="font-medium">{formatDate(selectedContract.endDate)}</span>
                    </div>
                  </div>
                </div>

                <div className="card p-4 md:p-6">
                  <h4 className="font-semibold text-gray-900 mb-3 md:mb-4 text-base md:text-lg">付款條件</h4>
                  <div className="space-y-2 md:space-y-3">
                    {selectedContract.paymentTerms.map((term) => (
                      <div key={term.id} className="flex justify-between items-center p-3 md:p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm md:text-base">{term.description}</p>
                          <p className="text-xs md:text-sm text-gray-600">
                            目標日期：{formatDate(term.targetDate)} | 
                            百分比：{term.percentage}%
                          </p>
                        </div>
                        <span className={`status-badge ${
                          term.status === 'completed' 
                            ? 'status-completed' 
                            : 'status-pending'
                        }`}>
                          {term.status === 'completed' ? '已完成' : '待付款'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card p-4 md:p-6">
                  <h4 className="font-semibold text-gray-900 mb-3 md:mb-4 text-base md:text-lg">里程碑</h4>
                  <div className="space-y-2 md:space-y-3">
                    {selectedContract.milestones.map((milestone) => (
                      <div key={milestone.id} className="flex justify-between items-center p-3 md:p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm md:text-base">{milestone.name}</p>
                          <p className="text-xs md:text-sm text-gray-600">
                            截止日期：{formatDate(milestone.dueDate)}
                          </p>
                        </div>
                        <span className={`status-badge ${
                          milestone.status === 'completed' 
                            ? 'status-completed'
                            : milestone.status === 'in-progress'
                            ? 'status-in-progress'
                            : 'status-pending'
                        }`}>
                          {milestone.status === 'completed' ? '已完成' : 
                           milestone.status === 'in-progress' ? '進行中' : '待開始'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
