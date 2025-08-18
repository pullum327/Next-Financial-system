import { Invoice, UpcomingInvoice, InvoiceSummary } from '../types/contract';

const INVOICES_STORAGE_KEY = 'financial_invoices';
const UPCOMING_INVOICES_STORAGE_KEY = 'financial_upcoming_invoices';

// 生成唯一的發票 ID
const generateInvoiceId = (): string => {
  return `inv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// 生成發票號碼
const generateInvoiceNumber = (): string => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `INV-${year}${month}${day}-${random}`;
};

// 檢查發票是否逾期
const checkInvoiceOverdue = (invoice: Invoice): boolean => {
  const today = new Date();
  const dueDate = new Date(invoice.customDueDate || invoice.dueDate);
  return today > dueDate && invoice.status !== 'paid' && invoice.status !== 'cancelled';
};

// 處理逾期發票狀態（純函數，不直接讀取或寫入 localStorage）
export const processOverdueStatus = (invoices: Invoice[]): { updatedInvoices: Invoice[], hasChanges: boolean } => {
  let hasChanges = false;
  const updatedInvoices = invoices.map(invoice => {
    if (checkInvoiceOverdue(invoice) && invoice.status !== 'overdue') {
      hasChanges = true;
      return {
        ...invoice,
        status: 'overdue' as Invoice['status'],
        updatedAt: new Date().toISOString()
      };
    }
    return invoice;
  });
  
  return { updatedInvoices, hasChanges };
};

// 從 localStorage 獲取發票數據（純讀取，不處理逾期狀態）
export const getInvoicesFromStorage = (): Invoice[] => {
  try {
    const stored = localStorage.getItem(INVOICES_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading invoices from localStorage:', error);
    return [];
  }
};

// 將發票數據保存到 localStorage
export const saveInvoicesToStorage = (invoices: Invoice[]): void => {
  try {
    localStorage.setItem(INVOICES_STORAGE_KEY, JSON.stringify(invoices));
  } catch (error) {
    console.error('Error saving invoices to localStorage:', error);
  }
};

// 從 localStorage 獲取即將開立的發票數據
export const getUpcomingInvoicesFromStorage = (): UpcomingInvoice[] => {
  try {
    const stored = localStorage.getItem(UPCOMING_INVOICES_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading upcoming invoices from localStorage:', error);
    return [];
  }
};

// 將即將開立的發票數據保存到 localStorage
export const saveUpcomingInvoicesToStorage = (upcomingInvoices: UpcomingInvoice[]): void => {
  try {
    localStorage.setItem(UPCOMING_INVOICES_STORAGE_KEY, JSON.stringify(upcomingInvoices));
  } catch (error) {
    console.error('Error saving upcoming invoices to localStorage:', error);
  }
};

// 創建新發票
export const createInvoice = (upcoming: UpcomingInvoice): Invoice => {
  const newInvoice: Invoice = {
    id: generateInvoiceId(),
    contractId: upcoming.contractId,
    contractNumber: upcoming.contractNumber,
    clientName: upcoming.clientName,
    invoiceNumber: generateInvoiceNumber(),
    amount: upcoming.expectedAmount,
    currency: upcoming.currency,
    status: 'draft',
    dueDate: upcoming.expectedDate,
    issueDate: new Date().toISOString(),
    paymentTermId: upcoming.id,
    paymentTermDescription: upcoming.paymentTermDescription,
    notes: `從即將開立發票自動創建 - ${upcoming.paymentTermDescription}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    // 新增字段
    isCustomDate: false,
    originalDueDate: upcoming.expectedDate
  };

  // 保存到 localStorage
  const currentInvoices = getInvoicesFromStorage();
  const updatedInvoices = [...currentInvoices, newInvoice];
  saveInvoicesToStorage(updatedInvoices);

  // 從即將開立發票列表中移除
  const currentUpcoming = getUpcomingInvoicesFromStorage();
  const updatedUpcoming = currentUpcoming.filter(item => item.id !== upcoming.id);
  saveUpcomingInvoicesToStorage(updatedUpcoming);

  return newInvoice;
};

// 更新發票狀態
export const updateInvoiceStatus = (invoiceId: string, newStatus: string): Invoice | null => {
  const currentInvoices = getInvoicesFromStorage();
  const invoiceIndex = currentInvoices.findIndex(inv => inv.id === invoiceId);
  
  if (invoiceIndex === -1) return null;

  const updatedInvoice = {
    ...currentInvoices[invoiceIndex],
    status: newStatus as Invoice['status'],
    updatedAt: new Date().toISOString()
  };

  // 如果是已付款狀態，添加付款日期
  if (newStatus === 'paid') {
    updatedInvoice.paidDate = new Date().toISOString();
  }

  currentInvoices[invoiceIndex] = updatedInvoice;
  saveInvoicesToStorage(currentInvoices);

  return updatedInvoice;
};

// 更新發票備註
export const updateInvoiceNotes = (invoiceId: string, notes: string): Invoice | null => {
  const currentInvoices = getInvoicesFromStorage();
  const invoiceIndex = currentInvoices.findIndex(inv => inv.id === invoiceId);
  
  if (invoiceIndex === -1) return null;

  const updatedInvoice = {
    ...currentInvoices[invoiceIndex],
    notes,
    updatedAt: new Date().toISOString()
  };

  currentInvoices[invoiceIndex] = updatedInvoice;
  saveInvoicesToStorage(currentInvoices);

  return updatedInvoice;
};

// 更新發票到期日期
export const updateInvoiceDueDate = (invoiceId: string, newDueDate: string, isCustom: boolean = true): Invoice | null => {
  const currentInvoices = getInvoicesFromStorage();
  const invoiceIndex = currentInvoices.findIndex(inv => inv.id === invoiceId);
  
  if (invoiceIndex === -1) return null;

  const currentInvoice = currentInvoices[invoiceIndex];
  const updatedInvoice = {
    ...currentInvoice,
    customDueDate: isCustom ? newDueDate : undefined,
    isCustomDate: isCustom,
    originalDueDate: currentInvoice.originalDueDate || currentInvoice.dueDate,
    dueDate: newDueDate,
    updatedAt: new Date().toISOString()
  };

  // 檢查新日期是否會導致逾期
  if (checkInvoiceOverdue(updatedInvoice)) {
    updatedInvoice.status = 'overdue';
  } else if (updatedInvoice.status === 'overdue') {
    // 如果不再逾期，恢復到之前的狀態
    updatedInvoice.status = currentInvoice.status === 'overdue' ? 'sent' : currentInvoice.status;
  }

  currentInvoices[invoiceIndex] = updatedInvoice;
  saveInvoicesToStorage(currentInvoices);

  return updatedInvoice;
};

// 刪除發票
export const deleteInvoice = (invoiceId: string): boolean => {
  const currentInvoices = getInvoicesFromStorage();
  const updatedInvoices = currentInvoices.filter(inv => inv.id !== invoiceId);
  
  if (updatedInvoices.length === currentInvoices.length) {
    return false; // 沒有找到要刪除的發票
  }

  saveInvoicesToStorage(updatedInvoices);
  return true;
};

// 獲取發票摘要統計
export const getInvoiceSummary = (invoices: Invoice[]): InvoiceSummary => {
  const totalInvoices = invoices.length;
  const draftInvoices = invoices.filter(inv => inv.status === 'draft').length;
  const sentInvoices = invoices.filter(inv => inv.status === 'sent').length;
  const paidInvoices = invoices.filter(inv => inv.status === 'paid').length;
  const overdueInvoices = invoices.filter(inv => inv.status === 'overdue').length;
  
  const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const pendingAmount = invoices
    .filter(inv => inv.status === 'draft' || inv.status === 'sent')
    .reduce((sum, inv) => sum + inv.amount, 0);
  const overdueAmount = invoices
    .filter(inv => inv.status === 'overdue')
    .reduce((sum, inv) => sum + inv.amount, 0);

  return {
    totalInvoices,
    draftInvoices,
    sentInvoices,
    paidInvoices,
    overdueInvoices,
    totalAmount,
    pendingAmount,
    overdueAmount
  };
};

// 獲取逾期發票列表
export const getOverdueInvoices = (invoices: Invoice[]): Invoice[] => {
  return invoices.filter(inv => inv.status === 'overdue');
};

// 獲取即將到期的發票（7天內）
export const getUpcomingDueInvoices = (invoices: Invoice[]): Invoice[] => {
  const today = new Date();
  const sevenDaysFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  
  return invoices.filter(inv => {
    if (inv.status === 'paid' || inv.status === 'cancelled') return false;
    
    const dueDate = new Date(inv.customDueDate || inv.dueDate);
    return dueDate <= sevenDaysFromNow && dueDate > today;
  });
};

// 初始化 localStorage 數據（如果為空）
export const initializeStorageData = (): void => {
  const invoices = getInvoicesFromStorage();
  const upcomingInvoices = getUpcomingInvoicesFromStorage();
  
  // 如果沒有數據，從模擬數據初始化
  if (invoices.length === 0) {
    // 這裡可以導入模擬數據
    console.log('Initializing invoices storage with mock data...');
  }
  
  if (upcomingInvoices.length === 0) {
    // 這裡可以導入模擬數據
    console.log('Initializing upcoming invoices storage with mock data...');
  }
};

// 定期檢查逾期狀態（每小時執行一次）
export const startOverdueCheck = (): void => {
  setInterval(() => {
    const currentInvoices = getInvoicesFromStorage();
    const { updatedInvoices, hasChanges } = processOverdueStatus(currentInvoices);
    if (hasChanges) {
      saveInvoicesToStorage(updatedInvoices);
    }
  }, 60 * 60 * 1000); // 每小時檢查一次
};
