import { Contract } from '../types/contract';

export const mockContracts: Contract[] = [
  {
    id: '1',
    clientName: '科技創新有限公司',
    contractNumber: 'CT-2024-001',
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    totalValue: 500000,
    currency: 'TWD',
    status: 'active',
    description: '企業資源規劃系統開發專案',
    paymentTerms: [
      {
        id: 'pt1',
        description: '專案啟動預付款',
        percentage: 30,
        targetDate: '2024-01-15',
        status: 'completed',
        completedDate: '2024-01-15'
      },
      {
        id: 'pt2',
        description: '第一階段完成付款',
        percentage: 30,
        targetDate: '2024-03-15',
        status: 'completed',
        completedDate: '2024-03-20'
      },
      {
        id: 'pt3',
        description: '專案完成付款',
        percentage: 40,
        targetDate: '2024-06-30',
        status: 'pending'
      }
    ],
    milestones: [
      {
        id: 'm1',
        name: '需求分析完成',
        description: '完成客戶需求訪談與分析',
        dueDate: '2024-02-15',
        status: 'completed',
        completionDate: '2024-02-10'
      },
      {
        id: 'm2',
        name: '系統設計完成',
        description: '完成系統架構與介面設計',
        dueDate: '2024-03-15',
        status: 'completed',
        completionDate: '2024-03-12'
      },
      {
        id: 'm3',
        name: '開發測試完成',
        description: '完成系統開發與測試',
        dueDate: '2024-05-15',
        status: 'in-progress'
      },
      {
        id: 'm4',
        name: '上線部署完成',
        description: '完成系統上線與部署',
        dueDate: '2024-06-30',
        status: 'pending'
      }
    ],
    createdAt: '2024-01-10',
    updatedAt: '2024-03-25'
  },
  {
    id: '2',
    clientName: '綠色能源科技',
    contractNumber: 'CT-2024-002',
    startDate: '2024-02-01',
    endDate: '2024-08-31',
    totalValue: 800000,
    currency: 'TWD',
    status: 'active',
    description: '智慧電網監控系統建置',
    paymentTerms: [
      {
        id: 'pt4',
        description: '預付款',
        percentage: 50,
        targetDate: '2024-02-01',
        status: 'completed',
        completedDate: '2024-02-01'
      },
      {
        id: 'pt5',
        description: '完成後付款',
        percentage: 50,
        targetDate: '2024-08-31',
        status: 'pending'
      }
    ],
    milestones: [
      {
        id: 'm5',
        name: '硬體採購完成',
        description: '完成所有硬體設備採購',
        dueDate: '2024-03-01',
        status: 'completed',
        completionDate: '2024-02-28'
      },
      {
        id: 'm6',
        name: '系統整合測試',
        description: '完成系統整合與測試',
        dueDate: '2024-07-15',
        status: 'in-progress'
      },
      {
        id: 'm7',
        name: '現場安裝完成',
        description: '完成現場設備安裝',
        dueDate: '2024-08-31',
        status: 'pending'
      }
    ],
    createdAt: '2024-01-25',
    updatedAt: '2024-03-25'
  },
  {
    id: '3',
    clientName: '數位行銷集團',
    contractNumber: 'CT-2024-003',
    startDate: '2024-03-01',
    endDate: '2024-12-31',
    totalValue: 300000,
    currency: 'TWD',
    status: 'active',
    description: '品牌網站重新設計專案',
    paymentTerms: [
      {
        id: 'pt6',
        description: '設計稿確認付款',
        percentage: 40,
        targetDate: '2024-04-15',
        status: 'pending'
      },
      {
        id: 'pt7',
        description: '開發完成付款',
        percentage: 30,
        targetDate: '2024-08-15',
        status: 'pending'
      },
      {
        id: 'pt8',
        description: '上線後付款',
        percentage: 30,
        targetDate: '2024-12-31',
        status: 'pending'
      }
    ],
    milestones: [
      {
        id: 'm8',
        name: '設計稿完成',
        description: '完成網站設計稿',
        dueDate: '2024-04-15',
        status: 'in-progress'
      },
      {
        id: 'm9',
        name: '前端開發完成',
        description: '完成前端頁面開發',
        dueDate: '2024-08-15',
        status: 'pending'
      },
      {
        id: 'm10',
        name: '測試上線完成',
        description: '完成測試與上線',
        dueDate: '2024-12-31',
        status: 'pending'
      }
    ],
    createdAt: '2024-02-15',
    updatedAt: '2024-03-25'
  }
];
