'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { Invoice, UpcomingInvoice } from '../types/contract';
import { 
  getInvoicesFromStorage, 
  saveInvoicesToStorage,
  getUpcomingInvoicesFromStorage,
  saveUpcomingInvoicesToStorage,
  processOverdueStatus
} from '../services/invoiceService';
import { mockInvoices, mockUpcomingInvoices } from '../data/mockData';

// 金額統計接口
interface AmountSummary {
  totalInvoices: number;
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  overdueAmount: number;
  collectionRate: number;
}

// 月度統計接口
interface MonthlyStats {
  month: string;
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  overdueAmount: number;
  invoiceCount: number;
}

// 客戶統計接口
interface ClientStats {
  clientName: string;
  totalAmount: number;
  paidAmount: number;
  pendingAmount: number;
  overdueAmount: number;
  invoiceCount: number;
}

interface InvoiceContextType {
  invoices: Invoice[];
  upcomingInvoices: UpcomingInvoice[];
  loading: boolean;
  error: string | null;
  
  // 金額統計數據
  amountSummary: AmountSummary;
  monthlyStats: MonthlyStats[];
  clientStats: ClientStats[];
  
  // 發票操作方法
  addInvoice: (invoice: Invoice) => void;
  updateInvoice: (invoiceId: string, updates: Partial<Invoice>) => void;
  deleteInvoice: (invoiceId: string) => void;
  updateInvoiceStatus: (invoiceId: string, newStatus: string) => void;
  updateInvoiceNotes: (invoiceId: string, notes: string) => void;
  updateInvoiceDueDate: (invoiceId: string, newDueDate: string) => void;
  
  // 即將開立發票操作方法
  addUpcomingInvoice: (invoice: UpcomingInvoice) => void;
  updateUpcomingInvoice: (invoiceId: string, updates: Partial<UpcomingInvoice>) => void;
  deleteUpcomingInvoice: (invoiceId: string) => void;
  
  // 數據刷新
  refreshData: () => void;
}

const InvoiceContext = createContext<InvoiceContextType | undefined>(undefined);

interface InvoiceProviderProps {
  children: ReactNode;
}

export function InvoiceProvider({ children }: InvoiceProviderProps) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [upcomingInvoices, setUpcomingInvoices] = useState<UpcomingInvoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 計算金額摘要統計
  const amountSummary: AmountSummary = useMemo(() => {
    const totalInvoices = invoices.length;
    const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0);
    const paidAmount = invoices
      .filter(inv => inv.status === 'paid')
      .reduce((sum, inv) => sum + inv.amount, 0);
    const pendingAmount = invoices
      .filter(inv => inv.status === 'sent')
      .reduce((sum, inv) => sum + inv.amount, 0);
    const overdueAmount = invoices
      .filter(inv => inv.status === 'overdue')
      .reduce((sum, inv) => sum + inv.amount, 0);
    
    const collectionRate = totalAmount > 0 ? (paidAmount / totalAmount) * 100 : 0;

    return {
      totalInvoices,
      totalAmount,
      paidAmount,
      pendingAmount,
      overdueAmount,
      collectionRate
    };
  }, [invoices]);

  // 計算月度統計
  const monthlyStats: MonthlyStats[] = useMemo(() => {
    const now = new Date();
    const months: MonthlyStats[] = [];
    
    // 計算過去6個月的統計
    for (let i = 5; i >= 0; i--) {
      const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      const monthName = monthStart.toLocaleDateString('zh-TW', { month: 'short' });
      
      const monthInvoices = invoices.filter(inv => {
        const issueDate = new Date(inv.issueDate || inv.createdAt);
        return issueDate >= monthStart && issueDate <= monthEnd;
      });
      
      const monthTotal = monthInvoices.reduce((sum, inv) => sum + inv.amount, 0);
      const monthPaid = monthInvoices
        .filter(inv => inv.status === 'paid')
        .reduce((sum, inv) => sum + inv.amount, 0);
      const monthPending = monthInvoices
        .filter(inv => inv.status === 'sent')
        .reduce((sum, inv) => sum + inv.amount, 0);
      const monthOverdue = monthInvoices
        .filter(inv => inv.status === 'overdue')
        .reduce((sum, inv) => sum + inv.amount, 0);
      
      months.push({
        month: monthName,
        totalAmount: monthTotal,
        paidAmount: monthPaid,
        pendingAmount: monthPending,
        overdueAmount: monthOverdue,
        invoiceCount: monthInvoices.length
      });
    }
    
    return months;
  }, [invoices]);

  // 計算客戶統計
  const clientStats: ClientStats[] = useMemo(() => {
    const clientMap = new Map<string, ClientStats>();
    
    invoices.forEach(inv => {
      if (!clientMap.has(inv.clientName)) {
        clientMap.set(inv.clientName, {
          clientName: inv.clientName,
          totalAmount: 0,
          paidAmount: 0,
          pendingAmount: 0,
          overdueAmount: 0,
          invoiceCount: 0
        });
      }
      
      const client = clientMap.get(inv.clientName)!;
      client.totalAmount += inv.amount;
      client.invoiceCount += 1;
      
      switch (inv.status) {
        case 'paid':
          client.paidAmount += inv.amount;
          break;
        case 'sent':
          client.pendingAmount += inv.amount;
          break;
        case 'overdue':
          client.overdueAmount += inv.amount;
          break;
      }
    });
    
    return Array.from(clientMap.values())
      .sort((a, b) => b.totalAmount - a.totalAmount)
      .slice(0, 10); // 只返回前10名客戶
  }, [invoices]);

  // 初始化數據
  useEffect(() => {
    const initializeData = () => {
      try {
        setLoading(true);
        
        // 從 localStorage 獲取數據
        let storedInvoices = getInvoicesFromStorage();
        let storedUpcoming = getUpcomingInvoicesFromStorage();
        
        // 如果沒有數據，使用模擬數據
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
        setError(null);
      } catch (err) {
        setError('初始化數據時發生錯誤');
        console.error('初始化數據錯誤:', err);
      } finally {
        setLoading(false);
      }
    };

    initializeData();

    // 設置定期檢查逾期狀態
    const intervalId = setInterval(() => {
      try {
        const currentInvoices = getInvoicesFromStorage();
        const { updatedInvoices: processedInvoices, hasChanges } = processOverdueStatus(currentInvoices);
        
        if (hasChanges) {
          saveInvoicesToStorage(processedInvoices);
          setInvoices(processedInvoices);
        }
      } catch (err) {
        console.error('定期檢查逾期狀態時發生錯誤:', err);
      }
    }, 60 * 60 * 1000); // 每小時檢查一次

    return () => clearInterval(intervalId);
  }, []);

  // 發票操作方法
  const addInvoice = (invoice: Invoice) => {
    try {
      const newInvoices = [...invoices, invoice];
      setInvoices(newInvoices);
      saveInvoicesToStorage(newInvoices);
    } catch (err) {
      setError('添加發票時發生錯誤');
      console.error('添加發票錯誤:', err);
    }
  };

  const updateInvoice = (invoiceId: string, updates: Partial<Invoice>) => {
    try {
      const updatedInvoices = invoices.map(inv => 
        inv.id === invoiceId ? { ...inv, ...updates, updatedAt: new Date().toISOString() } : inv
      );
      setInvoices(updatedInvoices);
      saveInvoicesToStorage(updatedInvoices);
    } catch (err) {
      setError('更新發票時發生錯誤');
      console.error('更新發票錯誤:', err);
    }
  };

  const deleteInvoice = (invoiceId: string) => {
    try {
      const updatedInvoices = invoices.filter(inv => inv.id !== invoiceId);
      setInvoices(updatedInvoices);
      saveInvoicesToStorage(updatedInvoices);
    } catch (err) {
      setError('刪除發票時發生錯誤');
      console.error('刪除發票錯誤:', err);
    }
  };

  const updateInvoiceStatus = (invoiceId: string, newStatus: string) => {
    try {
      const updates: Partial<Invoice> = { 
        status: newStatus as Invoice['status'],
        updatedAt: new Date().toISOString()
      };
      
      if (newStatus === 'paid') {
        updates.paidDate = new Date().toISOString();
      } else if (newStatus === 'sent') {
        updates.issueDate = new Date().toISOString();
      }
      
      updateInvoice(invoiceId, updates);
    } catch (err) {
      setError('更新發票狀態時發生錯誤');
      console.error('更新發票狀態錯誤:', err);
    }
  };

  const updateInvoiceNotes = (invoiceId: string, notes: string) => {
    updateInvoice(invoiceId, { notes });
  };

  const updateInvoiceDueDate = (invoiceId: string, newDueDate: string) => {
    try {
      const invoice = invoices.find(inv => inv.id === invoiceId);
      if (invoice) {
        const updates: Partial<Invoice> = {
          customDueDate: newDueDate,
          isCustomDate: true,
          originalDueDate: invoice.originalDueDate || invoice.dueDate,
          updatedAt: new Date().toISOString()
        };
        updateInvoice(invoiceId, updates);
      }
    } catch (err) {
      setError('更新到期日期時發生錯誤');
      console.error('更新到期日期錯誤:', err);
    }
  };

  // 即將開立發票操作方法
  const addUpcomingInvoice = (invoice: UpcomingInvoice) => {
    try {
      const newUpcomingInvoices = [...upcomingInvoices, invoice];
      setUpcomingInvoices(newUpcomingInvoices);
      saveUpcomingInvoicesToStorage(newUpcomingInvoices);
    } catch (err) {
      setError('添加即將開立發票時發生錯誤');
      console.error('添加即將開立發票錯誤:', err);
    }
  };

  const updateUpcomingInvoice = (invoiceId: string, updates: Partial<UpcomingInvoice>) => {
    try {
      const updatedUpcomingInvoices = upcomingInvoices.map(inv => 
        inv.id === invoiceId ? { ...inv, ...updates } : inv
      );
      setUpcomingInvoices(updatedUpcomingInvoices);
      saveUpcomingInvoicesToStorage(updatedUpcomingInvoices);
    } catch (err) {
      setError('更新即將開立發票時發生錯誤');
      console.error('更新即將開立發票錯誤:', err);
    }
  };

  const deleteUpcomingInvoice = (invoiceId: string) => {
    try {
      const updatedUpcomingInvoices = upcomingInvoices.filter(inv => inv.id !== invoiceId);
      setUpcomingInvoices(updatedUpcomingInvoices);
      saveUpcomingInvoicesToStorage(updatedUpcomingInvoices);
    } catch (err) {
      setError('刪除即將開立發票時發生錯誤');
      console.error('刪除即將開立發票錯誤:', err);
    }
  };

  // 數據刷新
  const refreshData = () => {
    try {
      setLoading(true);
      const storedInvoices = getInvoicesFromStorage();
      const storedUpcoming = getUpcomingInvoicesFromStorage();
      
      setInvoices(storedInvoices);
      setUpcomingInvoices(storedUpcoming);
      setError(null);
    } catch (err) {
      setError('刷新數據時發生錯誤');
      console.error('刷新數據錯誤:', err);
    } finally {
      setLoading(false);
    }
  };

  const value: InvoiceContextType = {
    invoices,
    upcomingInvoices,
    loading,
    error,
    amountSummary,
    monthlyStats,
    clientStats,
    addInvoice,
    updateInvoice,
    deleteInvoice,
    updateInvoiceStatus,
    updateInvoiceNotes,
    updateInvoiceDueDate,
    addUpcomingInvoice,
    updateUpcomingInvoice,
    deleteUpcomingInvoice,
    refreshData
  };

  return (
    <InvoiceContext.Provider value={value}>
      {children}
    </InvoiceContext.Provider>
  );
}

// 自定義 Hook
export function useInvoices() {
  const context = useContext(InvoiceContext);
  if (context === undefined) {
    throw new Error('useInvoices must be used within an InvoiceProvider');
  }
  return context;
}
