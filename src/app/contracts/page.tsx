'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { FixedSizeList as List } from 'react-window';
import Navigation from '../../components/Navigation';
import { useContracts } from '../../contexts/ContractContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { Contract } from '../../types/contract';
import StatusSelector from '../../components/StatusSelector';

export default function ContractsPage() {
  const { t } = useLanguage();
  
  const { 
    contracts, 
    contractSummary,
    loading, 
    error,
    updateMilestoneStatus,
    updatePaymentTermStatus,
    deleteContract
  } = useContracts();

  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [windowHeight, setWindowHeight] = useState(600);

  // 處理窗口大小變化
  useEffect(() => {
    const handleResize = () => {
      setWindowHeight(Math.max(600, window.innerHeight - 500));
    };

    if (typeof window !== 'undefined') {
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  // 處理里程碑狀態更新
  const handleMilestoneStatusUpdate = useCallback((contractId: string, milestoneId: string, newStatus: string) => {
    updateMilestoneStatus(contractId, milestoneId, newStatus);
    // 顯示成功訊息
    const milestone = contracts.find(c => c.id === contractId)?.milestones.find(m => m.id === milestoneId);
    if (milestone) {
      const statusText = getMilestoneStatusText(newStatus);
      alert(`${t('contracts.milestones')} "${milestone.name}" ${t('contracts.statusUpdated')} ${statusText}`);
    }
  }, [contracts, updateMilestoneStatus, t]);

  // 處理付款條件狀態更新
  const handlePaymentTermStatusUpdate = useCallback((contractId: string, paymentTermId: string, newStatus: string) => {
    updatePaymentTermStatus(contractId, paymentTermId, newStatus);
    // 顯示成功訊息
    const paymentTerm = contracts.find(c => c.id === contractId)?.paymentTerms.find(pt => pt.id === paymentTermId);
    if (paymentTerm) {
      const statusText = getPaymentStatusText(newStatus);
      alert(`${t('contracts.paymentTerms')} "${paymentTerm.description}" ${t('contracts.statusUpdated')} ${statusText}`);
    }
  }, [contracts, updatePaymentTermStatus, t]);

  // 處理合約刪除
  const handleDeleteContract = useCallback((contractId: string) => {
    const contract = contracts.find(c => c.id === contractId);
    if (contract && window.confirm(`${t('contracts.deleteConfirm')} "${contract.clientName}"? ${t('contracts.deleteWarning')}`)) {
      deleteContract(contractId);
      alert(t('contracts.deleteSuccess'));
    }
  }, [contracts, deleteContract, t]);

  // 過濾合約
  const filteredContracts = useMemo(() => {
    let filtered = contracts;

    // 狀態過濾
    if (filterStatus !== 'all') {
      filtered = filtered.filter(c => c.status === filterStatus);
    }

    // 搜尋過濾
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(c =>
        c.clientName.toLowerCase().includes(term) ||
        c.contractNumber.toLowerCase().includes(term) ||
        c.description.toLowerCase().includes(term)
      );
    }

    return filtered;
  }, [contracts, filterStatus, searchTerm]);

  // 獲取狀態徽章樣式
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // 獲取狀態文字
  const getStatusText = useCallback((status: string) => {
    switch (status) {
      case 'active':
        return t('status.active');
      case 'completed':
        return t('status.completed');
      case 'cancelled':
        return t('status.cancelled');
      default:
        return t('common.unknown');
    }
  }, [t]);

  // 獲取里程碑狀態樣式
  const getMilestoneStatusClass = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'pending':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // 獲取里程碑狀態文字
  const getMilestoneStatusText = useCallback((status: string) => {
    switch (status) {
      case 'completed':
        return t('status.completed');
      case 'in-progress':
        return t('status.inProgress');
      case 'pending':
        return t('status.pending');
      default:
        return t('common.unknown');
    }
  }, [t]);

  // 獲取付款條件狀態樣式
  const getPaymentStatusClass = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // 獲取付款條件狀態文字
  const getPaymentStatusText = useCallback((status: string) => {
    switch (status) {
      case 'completed':
        return t('status.completed');
      case 'pending':
        return t('status.pending');
      default:
        return t('common.unknown');
    }
  }, [t]);

  // React Window 渲染項目
  const ContractRow = useCallback(({ index, style }: { index: number; style: React.CSSProperties }) => {
    const contract = filteredContracts[index];
    if (!contract) return null;

    return (
      <div key={contract.id} style={style} className="p-4 md:p-6 hover:bg-gray-50 transition-colors duration-150 border-b border-gray-200">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-3 mb-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeClass(contract.status)}`}>
                {getStatusText(contract.status)}
              </span>
              <span className="text-sm text-gray-500">{contract.contractNumber}</span>
            </div>

            <h4 className="text-lg font-medium text-gray-900 mb-1">
              {contract.clientName}
            </h4>
            <p className="text-sm text-gray-600 mb-2">{contract.description}</p>

            <div className="flex items-center space-x-6 text-sm mb-4">
              <div className="flex items-center">
                <svg className="h-4 w-4 text-gray-400 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-600">{t('contracts.startDate')}：{formatDate(contract.startDate)}</span>
              </div>
              <div className="flex items-center">
                <svg className="h-4 w-4 text-gray-400 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-600">{t('contracts.endDate')}：{formatDate(contract.endDate)}</span>
              </div>
              <div className="flex items-center">
                <svg className="h-4 w-4 text-gray-400 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
                <span className="text-gray-900 font-medium">
                  {formatCurrency(contract.totalValue, contract.currency)}
                </span>
              </div>
            </div>

            {/* 付款條件 */}
            <div className="mb-3">
              <h5 className="text-sm font-medium text-gray-900 mb-2">{t('contracts.paymentTerms')}</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {contract.paymentTerms.map((term) => (
                  <div key={`${contract.id}-term-${term.id}`} className="flex items-center justify-between p-1.5 bg-gray-50 rounded-lg">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-600 truncate">{term.description}</p>
                      <p className="text-xs text-gray-500">
                        {term.percentage}% • {formatDate(term.targetDate)}
                      </p>
                    </div>
                    <StatusSelector
                      currentStatus={term.status}
                      onStatusChange={(newStatus) => handlePaymentTermStatusUpdate(contract.id, term.id, newStatus)}
                      type="paymentTerm"
                      className="ml-2"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 里程碑 */}
            <div>
              <h5 className="text-sm font-medium text-gray-900 mb-2">{t('contracts.milestones')}</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {contract.milestones.map((milestone) => (
                  <div key={`${contract.id}-milestone-${milestone.id}`} className="flex items-center justify-between p-1.5 bg-gray-50 rounded-lg">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-600 truncate">{milestone.name}</p>
                      <p className="text-xs text-gray-500">
                        {formatDate(milestone.dueDate)}
                      </p>
                    </div>
                    <StatusSelector
                      currentStatus={milestone.status}
                      onStatusChange={(newStatus) => handleMilestoneStatusUpdate(contract.id, milestone.id, newStatus)}
                      type="milestone"
                      className="ml-2"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ml-4 flex-shrink-0 flex flex-col space-y-2">
            <button
              onClick={() => setSelectedContract(contract)}
              className="btn-secondary text-sm"
            >
              {t('contracts.viewDetails')}
            </button>
            <button
              onClick={() => handleDeleteContract(contract.id)}
              className="btn-danger text-sm"
            >
              {t('contracts.deleteContract')}
            </button>
          </div>
        </div>
      </div>
    );
  }, [filteredContracts, handleMilestoneStatusUpdate, handlePaymentTermStatusUpdate, handleDeleteContract, t, getStatusBadgeClass, getStatusText, formatDate, formatCurrency]);

  // 顯示加載狀態
  if (loading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-lg text-gray-600">{t('contracts.loading')}</p>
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
              <p className="font-bold">{t('contracts.loadError')}</p>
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
            {t('contracts.title')}
          </h1>
          <p className="text-base md:text-lg text-gray-600">
            {t('contracts.description')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* 合約統計 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-6 md:mb-8">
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
                <p className="text-xs md:text-sm font-medium text-gray-600">{t('contracts.activeContracts')}</p>
                <p className="text-xl md:text-2xl font-bold text-gray-900">{contractSummary.activeContracts}</p>
              </div>
            </div>
          </div>

          <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <svg className="h-5 w-5 md:h-6 md:w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">{t('contracts.totalValue')}</p>
                <p className="text-lg md:text-2xl font-bold text-gray-900">
                  {formatCurrency(contractSummary.totalValue)}
                </p>
              </div>
            </div>
          </div>

          <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <svg className="h-5 w-5 md:h-6 md:w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">{t('contracts.pendingPayments')}</p>
                <p className="text-lg md:text-2xl font-bold text-gray-900">
                  {formatCurrency(contractSummary.pendingPayments)}
                </p>
              </div>
            </div>
          </div>

          <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.5s'}}>
            <div className="flex items-center">
              <div className="stat-icon">
                <svg className="h-5 w-5 md:h-6 md:w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="ml-3 md:ml-4">
                <p className="text-xs md:text-sm font-medium text-gray-600">{t('contracts.completedPayments')}</p>
                <p className="text-lg md:text-2xl font-bold text-gray-900">
                  {formatCurrency(contractSummary.completedPayments)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 搜尋和過濾 */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder={t('contracts.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm w-full"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                filterStatus === 'all'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {t('contracts.filterAll')}
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                filterStatus === 'active'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {t('contracts.filterActive')}
            </button>
            <button
              onClick={() => setFilterStatus('completed')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                filterStatus === 'completed'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {t('contracts.filterCompleted')}
            </button>
            <button
              onClick={() => setFilterStatus('cancelled')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                filterStatus === 'cancelled'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
              }`}
            >
              {t('contracts.filterCancelled')}
            </button>
          </div>
        </div>

        {/* 合約列表 */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              {t('contracts.contractList')} ({filteredContracts.length})
            </h3>
          </div>

          {filteredContracts.length > 0 ? (
            <div style={{ height: `${windowHeight}px` }}>
              <List
                height={windowHeight}
                width="100%"
                itemCount={filteredContracts.length}
                itemSize={520}
                itemData={{
                  contracts: filteredContracts,
                  onViewContract: setSelectedContract,
                  onDeleteContract: handleDeleteContract
                }}
              >
                {ContractRow}
              </List>
            </div>
          ) : (
            <div className="p-8 text-center text-gray-500">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="mt-2 text-sm">{t('contracts.noContractsFound')}</p>
            </div>
          )}
        </div>
      </div>

      {/* 合約詳情彈出視窗 */}
      {selectedContract && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4 md:mb-6">
                <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                  {selectedContract.clientName} - {t('contracts.contractDetails')}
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
                  <h4 className="font-semibold text-gray-900 mb-3 md:mb-4 text-base md:text-lg">{t('contracts.basicInfo')}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">{t('contracts.contractNumber')}：</span>
                      <span className="font-medium">{selectedContract.contractNumber}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">{t('contracts.totalValue')}：</span>
                      <span className="font-medium">{formatCurrency(selectedContract.totalValue, selectedContract.currency)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">{t('contracts.startDate')}：</span>
                      <span className="font-medium">{formatDate(selectedContract.startDate)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">{t('contracts.endDate')}：</span>
                      <span className="font-medium">{formatDate(selectedContract.endDate)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">{t('contracts.status')}：</span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeClass(selectedContract.status)}`}>
                        {getStatusText(selectedContract.status)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="card p-4 md:p-6">
                  <h4 className="font-semibold text-gray-900 mb-3 md:mb-4 text-base md:text-lg">{t('contracts.paymentTerms')}</h4>
                  <div className="space-y-2 md:space-y-3">
                    {selectedContract.paymentTerms.map((term) => (
                      <div key={term.id} className="flex justify-between items-center p-3 md:p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm md:text-base">{term.description}</p>
                          <p className="text-xs md:text-sm text-gray-600">
                            {t('contracts.targetDate')}：{formatDate(term.targetDate)} |
                            {t('contracts.percentage')}：{term.percentage}%
                          </p>
                        </div>
                        <StatusSelector
                          currentStatus={term.status}
                          onStatusChange={(newStatus) => handlePaymentTermStatusUpdate(selectedContract.id, term.id, newStatus)}
                          type="paymentTerm"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card p-4 md:p-6">
                  <h4 className="font-semibold text-gray-900 mb-3 md:mb-4 text-base md:text-lg">{t('contracts.milestones')}</h4>
                  <div className="space-y-2 md:space-y-3">
                    {selectedContract.milestones.map((milestone) => (
                      <div key={milestone.id} className="flex justify-between items-center p-3 md:p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm md:text-base">{milestone.name}</p>
                          <p className="text-xs md:text-sm text-gray-600">
                            {t('contracts.dueDate')}：{formatDate(milestone.dueDate)}
                          </p>
                        </div>
                        <StatusSelector
                          currentStatus={milestone.status}
                          onStatusChange={(newStatus) => handleMilestoneStatusUpdate(selectedContract.id, milestone.id, newStatus)}
                          type="milestone"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => setSelectedContract(null)}
                    className="btn-secondary flex-1"
                  >
                    {t('contracts.close')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
