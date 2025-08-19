'use client';

import { useState, useMemo } from 'react';
import Navigation from '../../components/Navigation';
import InvoiceStats from '../../components/InvoiceStats';
import UpcomingInvoices from '../../components/UpcomingInvoices';
import InvoiceList from '../../components/InvoiceList';
import InvoiceModal from '../../components/InvoiceModal';
import UpcomingInvoiceModal from '../../components/UpcomingInvoiceModal';
import CreateInvoiceModal from '../../components/CreateInvoiceModal';
import OverdueAlert from '../../components/OverdueAlert';
import { useInvoices } from '../../contexts/InvoiceContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Invoice, UpcomingInvoice, InvoiceSummary } from '../../types/contract';

export default function InvoicesPage() {
  const { t } = useLanguage();
  
  const { 
    invoices, 
    upcomingInvoices, 
    amountSummary,
    addInvoice,
    updateInvoiceStatus, 
    updateInvoiceNotes, 
    updateInvoiceDueDate,
    deleteInvoice,
    loading,
    error
  } = useInvoices();

  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [selectedUpcomingInvoice, setSelectedUpcomingInvoice] = useState<UpcomingInvoice | null>(null);
  const [isCreateInvoiceModalOpen, setIsCreateInvoiceModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // 計算發票摘要統計（使用全局共享的數據）
  const invoiceSummary: InvoiceSummary = useMemo(() => {
    // 使用 Context 中的 amountSummary 數據
    const draftInvoices = invoices.filter(inv => inv.status === 'draft').length;
    const sentInvoices = invoices.filter(inv => inv.status === 'sent').length;
    const paidInvoices = invoices.filter(inv => inv.status === 'paid').length;
    const overdueInvoices = invoices.filter(inv => inv.status === 'overdue').length;

    return {
      totalInvoices: amountSummary.totalInvoices,
      totalAmount: amountSummary.totalAmount,
      draftInvoices,
      sentInvoices,
      paidInvoices,
      overdueInvoices,
      pendingAmount: amountSummary.pendingAmount,
      overdueAmount: amountSummary.overdueAmount
    };
  }, [invoices, amountSummary]);

  // 過濾發票
  const filteredInvoices = useMemo(() => {
    let filtered = invoices;
    
    // 狀態過濾
    if (filterStatus !== 'all') {
      filtered = filtered.filter(inv => inv.status === filterStatus);
    }
    
    // 搜尋過濾
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(inv => 
        inv.invoiceNumber.toLowerCase().includes(term) ||
        inv.clientName.toLowerCase().includes(term) ||
        inv.contractNumber.toLowerCase().includes(term)
      );
    }
    
    return filtered;
  }, [invoices, filterStatus, searchTerm]);

  // 處理發票狀態更新
  const handleStatusUpdate = (invoiceId: string, newStatus: string) => {
    updateInvoiceStatus(invoiceId, newStatus);
    setSelectedInvoice(null);
  };

  // 處理發票備註更新
  const handleNotesUpdate = (invoiceId: string, notes: string) => {
    updateInvoiceNotes(invoiceId, notes);
  };

  // 處理發票到期日期更新
  const handleDueDateUpdate = (invoiceId: string, newDueDate: string) => {
    updateInvoiceDueDate(invoiceId, newDueDate);
  };

  // 處理發票刪除
  const handleDeleteInvoice = (invoiceId: string) => {
    if (window.confirm('確定要刪除這張發票嗎？此操作無法撤銷。')) {
      deleteInvoice(invoiceId);
      
      // 如果刪除的是當前選中的發票，清空選擇
      if (selectedInvoice?.id === invoiceId) {
    setSelectedInvoice(null);
      }
      
      alert(t('invoices.deleteSuccess'));
    }
  };

  // 處理查看即將開立發票詳情
  const handleViewUpcoming = (upcoming: UpcomingInvoice) => {
    setSelectedUpcomingInvoice(upcoming);
  };

  // 處理創建發票
  const handleCreateInvoice = (upcoming: UpcomingInvoice) => {
    setSelectedUpcomingInvoice(upcoming);
    setIsCreateInvoiceModalOpen(true);
  };

  // 處理新發票創建完成
  const handleInvoiceCreated = (newInvoice: Invoice) => {
    // 使用 Context 的 addInvoice 方法添加新發票
    addInvoice(newInvoice);
    alert(t('invoices.createSuccess'));
    setIsCreateInvoiceModalOpen(false);
    setSelectedUpcomingInvoice(null);
  };

  // 顯示加載狀態
  if (loading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-lg text-gray-600">{t('invoices.loading')}</p>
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
              <p className="font-bold">{t('invoices.loadError')}</p>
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
            {t('invoices.title')}
          </h1>
          <p className="text-base md:text-lg text-gray-600">
            {t('invoices.description')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* 逾期提醒 */}
        <OverdueAlert onViewInvoice={setSelectedInvoice} />

        {/* 發票統計 */}
        <InvoiceStats summary={invoiceSummary} />

        {/* 即將開立的發票 */}
        <UpcomingInvoices 
          upcomingInvoices={upcomingInvoices}
          onViewDetails={handleViewUpcoming}
          onCreateInvoice={handleCreateInvoice}
        />

        {/* 發票列表 */}
        <InvoiceList
          invoices={filteredInvoices}
          filterStatus={filterStatus}
          searchTerm={searchTerm}
          onFilterChange={setFilterStatus}
          onSearchChange={setSearchTerm}
          onViewInvoice={setSelectedInvoice}
          onStatusUpdate={handleStatusUpdate}
          onDeleteInvoice={handleDeleteInvoice}
                  />
                </div>
                
      {/* 發票詳情彈出視窗 */}
      {selectedInvoice && (
        <InvoiceModal
          invoice={selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          onStatusUpdate={handleStatusUpdate}
          onNotesUpdate={handleNotesUpdate}
          onDueDateUpdate={handleDueDateUpdate}
        />
      )}

      {/* 即將開立發票詳情彈出視窗 */}
      {selectedUpcomingInvoice && (
        <UpcomingInvoiceModal
          upcoming={selectedUpcomingInvoice}
          onClose={() => setSelectedUpcomingInvoice(null)}
          onCreateInvoice={handleCreateInvoice}
        />
      )}

      {/* 創建發票彈出視窗 */}
      <CreateInvoiceModal
        isOpen={isCreateInvoiceModalOpen}
        onClose={() => setIsCreateInvoiceModalOpen(false)}
        onCreate={handleInvoiceCreated}
        upcomingInvoice={selectedUpcomingInvoice || undefined}
      />
    </div>
  );
}
