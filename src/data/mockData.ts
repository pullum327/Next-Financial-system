import { Contract } from '../types/contract';

export const mockContracts: Contract[] = [
  {
    id: '1',
    clientName: '科技創新公司',
    contractNumber: 'CT-2024-001',
    startDate: '2024-01-15',
    endDate: '2024-06-15',
    totalValue: 500000,
    currency: 'TWD',
    status: 'active',
    paymentTerms: [
      {
        id: 'pt1-1',
        description: '簽約後預付30%',
        percentage: 30,
        targetDate: '2024-01-20',
        status: 'completed',
        completedDate: '2024-01-18'
      },
      {
        id: 'pt1-2',
        description: '第一階段完成後付款40%',
        percentage: 40,
        targetDate: '2024-03-15',
        status: 'pending'
      },
      {
        id: 'pt1-3',
        description: '專案完成後付款30%',
        percentage: 30,
        targetDate: '2024-06-15',
        status: 'pending'
      }
    ],
    milestones: [
      {
        id: 'm1-1',
        name: '需求分析完成',
        description: '完成客戶需求分析與系統設計',
        dueDate: '2024-02-15',
        status: 'completed',
        completionDate: '2024-02-10'
      },
      {
        id: 'm1-2',
        name: '第一階段開發',
        description: '完成核心功能開發',
        dueDate: '2024-03-15',
        status: 'in-progress'
      },
      {
        id: 'm1-3',
        name: '專案交付',
        description: '完成所有功能並交付',
        dueDate: '2024-06-15',
        status: 'pending'
      }
    ],
    description: '企業資源管理系統開發專案',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-18'
  },
  {
    id: '2',
    clientName: '數位行銷工作室',
    contractNumber: 'CT-2024-002',
    startDate: '2024-02-01',
    endDate: '2024-05-01',
    totalValue: 300000,
    currency: 'TWD',
    status: 'active',
    paymentTerms: [
      {
        id: 'pt2-1',
        description: '預付50%',
        percentage: 50,
        targetDate: '2024-02-05',
        status: 'completed',
        completedDate: '2024-02-03'
      },
      {
        id: 'pt2-2',
        description: '完成後付款50%',
        percentage: 50,
        targetDate: '2024-05-01',
        status: 'pending'
      }
    ],
    milestones: [
      {
        id: 'm2-1',
        name: '網站設計',
        description: '完成網站視覺設計',
        dueDate: '2024-03-01',
        status: 'completed',
        completionDate: '2024-02-28'
      },
      {
        id: 'm2-2',
        name: '網站開發',
        description: '完成網站功能開發',
        dueDate: '2024-04-15',
        status: 'in-progress'
      },
      {
        id: 'm2-3',
        name: '上線測試',
        description: '完成測試並上線',
        dueDate: '2024-05-01',
        status: 'pending'
      }
    ],
    description: '企業形象網站建置專案',
    createdAt: '2024-01-25',
    updatedAt: '2024-02-03'
  },
  {
    id: '3',
    clientName: '智慧製造企業',
    contractNumber: 'CT-2024-003',
    startDate: '2024-03-01',
    endDate: '2024-08-01',
    totalValue: 800000,
    currency: 'TWD',
    status: 'active',
    paymentTerms: [
      {
        id: 'pt3-1',
        description: '簽約後預付25%',
        percentage: 25,
        targetDate: '2024-03-05',
        status: 'completed',
        completedDate: '2024-03-03'
      },
      {
        id: 'pt3-2',
        description: '第一階段完成後付款35%',
        percentage: 35,
        targetDate: '2024-05-15',
        status: 'pending'
      },
      {
        id: 'pt3-3',
        description: '第二階段完成後付款25%',
        percentage: 25,
        targetDate: '2024-07-01',
        status: 'pending'
      },
      {
        id: 'pt3-4',
        description: '專案完成後付款15%',
        percentage: 15,
        targetDate: '2024-08-01',
        status: 'pending'
      }
    ],
    milestones: [
      {
        id: 'm3-1',
        name: '系統架構設計',
        description: '完成系統整體架構設計',
        dueDate: '2024-04-01',
        status: 'completed',
        completionDate: '2024-03-30'
      },
      {
        id: 'm3-2',
        name: '第一階段開發',
        description: '完成核心模組開發',
        dueDate: '2024-05-15',
        status: 'in-progress'
      },
      {
        id: 'm3-3',
        name: '第二階段開發',
        description: '完成進階功能開發',
        dueDate: '2024-07-01',
        status: 'pending'
      },
      {
        id: 'm3-4',
        name: '系統整合測試',
        description: '完成所有功能整合測試',
        dueDate: '2024-08-01',
        status: 'pending'
      }
    ],
    description: '智慧製造管理系統開發專案',
    createdAt: '2024-02-20',
    updatedAt: '2024-03-03'
  }
];

// 發票模擬數據
import { Invoice, UpcomingInvoice } from '../types/contract';

export const mockInvoices: Invoice[] = [
  {
    id: 'inv-001',
    contractId: '1',
    contractNumber: 'CT-2024-001',
    clientName: '科技創新公司',
    invoiceNumber: 'INV-2024-001',
    amount: 150000,
    currency: 'TWD',
    status: 'paid',
    dueDate: '2024-01-20',
    issueDate: '2024-01-18',
    paidDate: '2024-01-18',
    paymentTermId: 'pt1-1',
    paymentTermDescription: '簽約後預付30%',
    notes: '客戶準時付款，合作愉快',
    createdAt: '2024-01-18',
    updatedAt: '2024-01-18',
    isCustomDate: false,
    originalDueDate: '2024-01-20'
  },
  {
    id: 'inv-002',
    contractId: '2',
    contractNumber: 'CT-2024-002',
    clientName: '數位行銷集團',
    invoiceNumber: 'INV-2024-002',
    amount: 200000,
    currency: 'TWD',
    status: 'sent',
    dueDate: '2024-02-15',
    issueDate: '2024-02-10',
    paymentTermId: 'pt2-1',
    paymentTermDescription: '專案啟動後付款50%',
    notes: '已發送給客戶，等待付款確認',
    createdAt: '2024-02-10',
    updatedAt: '2024-02-10',
    isCustomDate: false,
    originalDueDate: '2024-02-15'
  },
  {
    id: 'inv-003',
    contractId: '3',
    contractNumber: 'CT-2024-003',
    clientName: '綠色能源科技',
    invoiceNumber: 'INV-2024-003',
    amount: 300000,
    currency: 'TWD',
    status: 'draft',
    dueDate: '2024-03-20',
    paymentTermId: 'pt3-1',
    paymentTermDescription: '專案完成後付款70%',
    notes: '準備發送給客戶',
    createdAt: '2024-03-01',
    updatedAt: '2024-03-01',
    isCustomDate: false,
    originalDueDate: '2024-03-20'
  },
  {
    id: 'inv-004',
    contractId: '4',
    contractNumber: 'CT-2024-004',
    clientName: '智慧製造解決方案',
    invoiceNumber: 'INV-2024-004',
    amount: 500000,
    currency: 'TWD',
    status: 'overdue',
    dueDate: '2024-01-30',
    issueDate: '2024-01-25',
    paymentTermId: 'pt4-1',
    paymentTermDescription: '專案交付後付款60%',
    notes: '客戶延遲付款，需要跟進',
    createdAt: '2024-01-25',
    updatedAt: '2024-01-25',
    isCustomDate: false,
    originalDueDate: '2024-01-30'
  },
  {
    id: 'inv-005',
    contractId: '5',
    contractNumber: 'CT-2024-005',
    clientName: '雲端服務提供商',
    invoiceNumber: 'INV-2024-005',
    amount: 180000,
    currency: 'TWD',
    status: 'sent',
    dueDate: '2024-02-28',
    issueDate: '2024-02-20',
    paymentTermId: 'pt5-1',
    paymentTermDescription: '服務啟用後付款40%',
    notes: '客戶確認收到，預計準時付款',
    createdAt: '2024-02-20',
    updatedAt: '2024-02-20',
    isCustomDate: false,
    originalDueDate: '2024-02-28'
  },
  {
    id: 'inv-006',
    contractId: '1',
    contractNumber: 'CT-2024-001',
    clientName: '科技創新公司',
    invoiceNumber: 'INV-2024-006',
    amount: 350000,
    currency: 'TWD',
    status: 'draft',
    dueDate: '2024-04-15',
    paymentTermId: 'pt1-2',
    paymentTermDescription: '專案完成後付款70%',
    notes: '里程碑完成，準備開立發票',
    createdAt: '2024-03-15',
    updatedAt: '2024-03-15',
    isCustomDate: false,
    originalDueDate: '2024-04-15'
  }
];

// 即將開立的發票數據
export const mockUpcomingInvoices: UpcomingInvoice[] = [
  {
    id: 'up-001',
    contractId: '1',
    contractNumber: 'CT-2024-001',
    clientName: '科技創新公司',
    expectedAmount: 150000,
    currency: 'TWD',
    expectedDate: '2024-06-15',
    paymentTermDescription: '專案完成後付款30%',
    milestoneName: '專案交付',
    daysUntilDue: 45,
    priority: 'medium'
  },
  {
    id: 'up-002',
    contractId: '2',
    contractNumber: 'CT-2024-002',
    clientName: '數位行銷工作室',
    expectedAmount: 150000,
    currency: 'TWD',
    expectedDate: '2024-05-01',
    paymentTermDescription: '完成後付款50%',
    milestoneName: '上線測試',
    daysUntilDue: 15,
    priority: 'high'
  },
  {
    id: 'up-003',
    contractId: '3',
    contractNumber: 'CT-2024-003',
    clientName: '智慧製造企業',
    expectedAmount: 200000,
    currency: 'TWD',
    expectedDate: '2024-07-01',
    paymentTermDescription: '第二階段完成後付款25%',
    milestoneName: '第二階段開發',
    daysUntilDue: 60,
    priority: 'low'
  },
  {
    id: 'up-004',
    contractId: '3',
    contractNumber: 'CT-2024-003',
    clientName: '智慧製造企業',
    expectedAmount: 120000,
    currency: 'TWD',
    expectedDate: '2024-08-01',
    paymentTermDescription: '專案完成後付款15%',
    milestoneName: '系統整合測試',
    daysUntilDue: 90,
    priority: 'low'
  }
];
