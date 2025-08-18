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
