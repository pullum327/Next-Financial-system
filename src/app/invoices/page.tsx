'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import Navigation from '../../components/Navigation';
import InvoiceStats from '../../components/InvoiceStats';
import UpcomingInvoices from '../../components/UpcomingInvoices';
import InvoiceList from '../../components/InvoiceList';
import InvoiceModal from '../../components/InvoiceModal';
import UpcomingInvoiceModal from '../../components/UpcomingInvoiceModal';
import OverdueAlert from '../../components/OverdueAlert';
import { mockInvoices, mockUpcomingInvoices } from '../../data/mockData';
import { Invoice, InvoiceSummary, UpcomingInvoice } from '../../types/contract';
import { 
  getInvoicesFromStorage, 
  saveInvoicesToStorage, 
  getUpcomingInvoicesFromStorage, 
  saveUpcomingInvoicesToStorage,
  createInvoice,
  updateInvoiceStatus,
  updateInvoiceNotes,
  updateInvoiceDueDate,
  getInvoiceSummary,
  processOverdueStatus
} from '../../services/invoiceService';

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [upcomingInvoices, setUpcomingInvoices] = useState<UpcomingInvoice[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [selectedUpcoming, setSelectedUpcoming] = useState<UpcomingInvoice | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // 初始化數據
  useEffect(() => {
    const loadAndProcessInvoices = () => {
      // 從 localStorage 獲取數據，如果為空則使用模擬數據初始化
      let storedInvoices = getInvoicesFromStorage();
      let storedUpcoming = getUpcomingInvoicesFromStorage();
      
      if (storedInvoices.length === 0) {
        storedInvoices = mockInvoices;
        saveInvoicesToStorage(storedInvoices);
      }
      
      if (storedUpcoming.length === 0) {
        storedUpcoming = mockUpcomingInvoices;
        saveUpcomingInvoicesToStorage(storedUpcoming);
      }

      // 處理逾期狀態
      const { updatedInvoices, hasChanges } = processOverdueStatus(storedInvoices);
      
      if (hasChanges) {
        saveInvoicesToStorage(updatedInvoices);
        setInvoices(updatedInvoices);
      } else {
        setInvoices(storedInvoices);
      }
      
      setUpcomingInvoices(storedUpcoming);
    };

    loadAndProcessInvoices();

    // 定期檢查逾期狀態（每小時）
    const intervalId = setInterval(() => {
      console.log('Running periodic overdue check...');
      const currentInvoices = getInvoicesFromStorage();
      const { updatedInvoices: processedInvoices, hasChanges } = processOverdueStatus(currentInvoices);
      if (hasChanges) {
        saveInvoicesToStorage(processedInvoices);
        setInvoices(processedInvoices);
      }
    }, 60 * 60 * 1000);

    return () => clearInterval(intervalId);
  }, []);

  // 計算發票摘要統計
  const invoiceSummary: InvoiceSummary = useMemo(() => {
    return getInvoiceSummary(invoices);
  }, [invoices]);

  // 過濾發票
  const filteredInvoices = useMemo(() => {
    let filtered = invoices;
    
    if (filterStatus !== 'all') {
      filtered = filtered.filter(inv => inv.status === filterStatus);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(inv => 
        inv.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.contractNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  }, [invoices, filterStatus, searchTerm]);

  // 處理發票狀態更新
  const handleStatusUpdate = useCallback((invoiceId: string, newStatus: string) => {
    const updatedInvoice = updateInvoiceStatus(invoiceId, newStatus);
    if (updatedInvoice) {
      setInvoices(prev => prev.map(inv => 
        inv.id === invoiceId ? updatedInvoice : inv
      ));
      setSelectedInvoice(updatedInvoice);
    }
  }, []);

  // 處理備註更新
  const handleNotesUpdate = useCallback((invoiceId: string, notes: string) => {
    const updatedInvoice = updateInvoiceNotes(invoiceId, notes);
    if (updatedInvoice) {
      setInvoices(prev => prev.map(inv => 
        inv.id === invoiceId ? updatedInvoice : inv
      ));
    setSelectedInvoice(null);
    }
  }, []);

  // 處理到期日期更新
  const handleDueDateUpdate = useCallback((invoiceId: string, newDueDate: string) => {
    const updatedInvoice = updateInvoiceDueDate(invoiceId, newDueDate);
    if (updatedInvoice) {
      setInvoices(prev => prev.map(inv => 
        inv.id === invoiceId ? updatedInvoice : inv
      ));
      setSelectedInvoice(updatedInvoice);
    }
  }, []);

  // 處理開立發票
  const handleCreateInvoice = useCallback((upcoming: UpcomingInvoice) => {
    const newInvoice = createInvoice(upcoming);
    
    // 更新本地狀態
    setInvoices(prev => [...prev, newInvoice]);
    setUpcomingInvoices(prev => prev.filter(item => item.id !== upcoming.id));
    
    // 關閉彈出視窗
    setSelectedUpcoming(null);
    
    // 顯示成功訊息
    alert(`發票 ${newInvoice.invoiceNumber} 已成功創建！`);
  }, []);

  // 處理查看發票詳情
  const handleViewInvoice = useCallback((invoice: Invoice) => {
    setSelectedInvoice(invoice);
  }, []);

  // 處理查看即將開立發票詳情
  const handleViewUpcoming = useCallback((upcoming: UpcomingInvoice) => {
    setSelectedUpcoming(upcoming);
  }, []);

  // 處理過濾器變更
  const handleFilterChange = useCallback((status: string) => {
    setFilterStatus(status);
  }, []);

  // 處理搜尋變更
  const handleSearchChange = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  // 處理刪除發票
  const handleDeleteInvoice = useCallback((invoiceId: string) => {
    if (window.confirm('確定要刪除這張發票嗎？此操作無法撤銷。')) {
      // 從本地狀態中移除
      setInvoices(prev => prev.filter(inv => inv.id !== invoiceId));
      
      // 從 localStorage 中移除
      const currentInvoices = getInvoicesFromStorage();
      const updatedInvoices = currentInvoices.filter(inv => inv.id !== invoiceId);
      saveInvoicesToStorage(updatedInvoices);
      
      // 如果刪除的是當前選中的發票，清空選擇
      if (selectedInvoice?.id === invoiceId) {
        setSelectedInvoice(null);
      }
      
      alert('發票已成功刪除！');
    }
  }, [selectedInvoice]);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* 逾期提醒 */}
      <OverdueAlert onViewInvoice={handleViewInvoice} />
      
      {/* 頁面標題 */}
      <div className="bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold gradient-text mb-2 md:mb-3">
            發票開立與狀態監控
          </h1>
          <p className="text-base md:text-lg text-gray-600">
            根據合約付款標準自動列出即將開立的發票，監控發票狀態與跟進進度
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* 發票統計卡片 */}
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
          onFilterChange={handleFilterChange}
          onSearchChange={handleSearchChange}
          onViewInvoice={handleViewInvoice}
          onStatusUpdate={handleStatusUpdate}
          onDeleteInvoice={handleDeleteInvoice}
        />
      </div>

      {/* 即將開立發票詳情彈出視窗 */}
      <UpcomingInvoiceModal
        upcoming={selectedUpcoming}
        onClose={() => setSelectedUpcoming(null)}
        onCreateInvoice={handleCreateInvoice}
      />

      {/* 發票詳情彈出視窗 */}
      <InvoiceModal
        invoice={selectedInvoice}
        onClose={() => setSelectedInvoice(null)}
        onStatusUpdate={handleStatusUpdate}
        onNotesUpdate={handleNotesUpdate}
        onDueDateUpdate={handleDueDateUpdate}
      />
    </div>
  );
}
