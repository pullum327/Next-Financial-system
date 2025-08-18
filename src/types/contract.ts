export interface PaymentTerm {
  id: string;
  description: string;
  percentage: number;
  targetDate: string;
  status: 'pending' | 'completed';
  completedDate?: string;
}

export interface Milestone {
  id: string;
  name: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'in-progress' | 'completed';
  completionDate?: string;
}

export interface Contract {
  id: string;
  clientName: string;
  contractNumber: string;
  startDate: string;
  endDate: string;
  totalValue: number;
  currency: string;
  status: 'active' | 'completed' | 'cancelled';
  paymentTerms: PaymentTerm[];
  milestones: Milestone[];
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContractSummary {
  totalContracts: number;
  activeContracts: number;
  totalValue: number;
  pendingPayments: number;
  completedPayments: number;
}

// 發票相關類型定義
export interface Invoice {
  id: string;
  contractId: string;
  contractNumber: string;
  clientName: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  dueDate: string;
  issueDate?: string;
  paidDate?: string;
  paymentTermId: string;
  paymentTermDescription: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
  // 新增：自設定日期相關字段
  customDueDate?: string;
  isCustomDate: boolean;
  originalDueDate?: string;
}

export interface InvoiceSummary {
  totalInvoices: number;
  draftInvoices: number;
  sentInvoices: number;
  paidInvoices: number;
  overdueInvoices: number;
  totalAmount: number;
  pendingAmount: number;
  overdueAmount: number;
}

export interface UpcomingInvoice {
  id: string;
  contractId: string;
  contractNumber: string;
  clientName: string;
  expectedAmount: number;
  currency: string;
  expectedDate: string;
  paymentTermDescription: string;
  milestoneName?: string;
  daysUntilDue: number;
  priority: 'high' | 'medium' | 'low';
}
