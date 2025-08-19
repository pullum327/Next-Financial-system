'use client';

import { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { Contract, ContractSummary } from '../types/contract';
import { mockContracts } from '../data/mockData';

interface ContractContextType {
  contracts: Contract[];
  contractSummary: ContractSummary;
  loading: boolean;
  error: string | null;
  addContract: (contract: Contract) => void;
  updateContract: (contractId: string, updates: Partial<Contract>) => void;
  deleteContract: (contractId: string) => void;
  getContractById: (contractId: string) => Contract | undefined;
  updateMilestoneStatus: (contractId: string, milestoneId: string, status: string) => void;
  updatePaymentTermStatus: (contractId: string, paymentTermId: string, status: string) => void;
}

const ContractContext = createContext<ContractContextType | undefined>(undefined);

export function useContracts() {
  const context = useContext(ContractContext);
  if (context === undefined) {
    throw new Error('useContracts must be used within a ContractProvider');
  }
  return context;
}

interface ContractProviderProps {
  children: ReactNode;
}

export function ContractProvider({ children }: ContractProviderProps) {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 初始化合約數據
  useEffect(() => {
    try {
      // 從 localStorage 讀取合約數據，如果沒有則使用模擬數據
      const storedContracts = localStorage.getItem('contracts');
      if (storedContracts) {
        setContracts(JSON.parse(storedContracts));
      } else {
        setContracts(mockContracts);
        // 將模擬數據保存到 localStorage
        localStorage.setItem('contracts', JSON.stringify(mockContracts));
      }
    } catch (err) {
      console.error('Error loading contracts:', err);
      setError('載入合約數據時發生錯誤');
      // 如果 localStorage 讀取失敗，使用模擬數據
      setContracts(mockContracts);
    } finally {
      setLoading(false);
    }
  }, []);

  // 計算合約摘要統計
  const contractSummary = useMemo(() => {
    const totalContracts = contracts.length;
    const activeContracts = contracts.filter(c => c.status === 'active').length;
    const totalValue = contracts.reduce((sum, c) => sum + c.totalValue, 0);
    const pendingPayments = contracts.reduce((sum, c) =>
      sum + c.paymentTerms
        .filter(pt => pt.status === 'pending')
        .reduce((ptSum, pt) => ptSum + (c.totalValue * pt.percentage / 100), 0),
      0
    );
    const completedPayments = contracts.reduce((sum, c) =>
      sum + c.paymentTerms
        .filter(pt => pt.status === 'completed')
        .reduce((ptSum, pt) => ptSum + (c.totalValue * pt.percentage / 100), 0),
      0
    );

    return {
      totalContracts,
      activeContracts,
      totalValue,
      pendingPayments,
      completedPayments
    };
  }, [contracts]);

  // 保存合約到 localStorage
  const saveContractsToStorage = (contractsData: Contract[]) => {
    try {
      localStorage.setItem('contracts', JSON.stringify(contractsData));
    } catch (err) {
      console.error('Error saving contracts to localStorage:', err);
    }
  };

  // 新增合約
  const addContract = (contract: Contract) => {
    const newContracts = [...contracts, contract];
    setContracts(newContracts);
    saveContractsToStorage(newContracts);
  };

  // 更新合約
  const updateContract = (contractId: string, updates: Partial<Contract>) => {
    const updatedContracts = contracts.map(contract =>
      contract.id === contractId
        ? { ...contract, ...updates, updatedAt: new Date().toISOString().split('T')[0] }
        : contract
    );
    setContracts(updatedContracts);
    saveContractsToStorage(updatedContracts);
  };

  // 刪除合約
  const deleteContract = (contractId: string) => {
    const filteredContracts = contracts.filter(contract => contract.id !== contractId);
    setContracts(filteredContracts);
    saveContractsToStorage(filteredContracts);
  };

  // 根據 ID 獲取合約
  const getContractById = (contractId: string) => {
    return contracts.find(contract => contract.id === contractId);
  };

  // 更新里程碑狀態
  const updateMilestoneStatus = (contractId: string, milestoneId: string, status: string) => {
    const updatedContracts = contracts.map(contract => {
      if (contract.id === contractId) {
        const updatedMilestones = contract.milestones.map(milestone => 
          milestone.id === milestoneId 
            ? { ...milestone, status: status as 'pending' | 'in-progress' | 'completed' }
            : milestone
        );
        return { ...contract, milestones: updatedMilestones, updatedAt: new Date().toISOString().split('T')[0] };
      }
      return contract;
    });
    setContracts(updatedContracts);
    saveContractsToStorage(updatedContracts);
  };

  // 更新付款條件狀態
  const updatePaymentTermStatus = (contractId: string, paymentTermId: string, status: string) => {
    const updatedContracts = contracts.map(contract => {
      if (contract.id === contractId) {
        const updatedPaymentTerms = contract.paymentTerms.map(term => 
          term.id === paymentTermId 
            ? { ...term, status: status as 'pending' | 'completed' }
            : term
        );
        return { ...contract, paymentTerms: updatedPaymentTerms, updatedAt: new Date().toISOString().split('T')[0] };
      }
      return contract;
    });
    setContracts(updatedContracts);
    saveContractsToStorage(updatedContracts);
  };

  const value: ContractContextType = {
    contracts,
    contractSummary,
    loading,
    error,
    addContract,
    updateContract,
    deleteContract,
    getContractById,
    updateMilestoneStatus,
    updatePaymentTermStatus
  };

  return (
    <ContractContext.Provider value={value}>
      {children}
    </ContractContext.Provider>
  );
}
