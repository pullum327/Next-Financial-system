'use client';

import { useState } from 'react';
import { Contract, PaymentTerm, Milestone } from '../types/contract';
import { formatCurrency } from '../utils/formatters';

interface ContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (contract: Contract) => void;
}

export default function ContractModal({ isOpen, onClose, onSave }: ContractModalProps) {
  const [formData, setFormData] = useState({
    clientName: '',
    contractNumber: '',
    startDate: '',
    endDate: '',
    totalValue: '',
    currency: 'HKD',
    description: '',
    paymentTerms: [
      {
        id: `pt-${Date.now()}-1`,
        description: '',
        percentage: '',
        targetDate: '',
        status: 'pending' as const
      }
    ],
    milestones: [
      {
        id: `m-${Date.now()}-1`,
        name: '',
        description: '',
        dueDate: '',
        status: 'pending' as const
      }
    ]
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // 驗證表單
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.clientName.trim()) {
      newErrors.clientName = '客戶名稱為必填項';
    }
    if (!formData.contractNumber.trim()) {
      newErrors.contractNumber = '合約編號為必填項';
    }
    if (!formData.startDate) {
      newErrors.startDate = '開始日期為必填項';
    }
    if (!formData.endDate) {
      newErrors.endDate = '結束日期為必填項';
    }
    if (!formData.totalValue || parseFloat(formData.totalValue) <= 0) {
      newErrors.totalValue = '合約金額必須大於0';
    }
    if (!formData.description.trim()) {
      newErrors.description = '合約描述為必填項';
    }

    // 驗證付款條件
    formData.paymentTerms.forEach((term, index) => {
      if (!term.description.trim()) {
        newErrors[`paymentTerm${index}Description`] = '付款條件描述為必填項';
      }
      if (!term.percentage || parseFloat(term.percentage) <= 0) {
        newErrors[`paymentTerm${index}Percentage`] = '付款百分比必須大於0';
      }
      if (!term.targetDate) {
        newErrors[`paymentTerm${index}TargetDate`] = '目標日期為必填項';
      }
    });

    // 驗證里程碑
    formData.milestones.forEach((milestone, index) => {
      if (!milestone.name.trim()) {
        newErrors[`milestone${index}Name`] = '里程碑名稱為必填項';
      }
      if (!milestone.dueDate) {
        newErrors[`milestone${index}DueDate`] = '截止日期為必填項';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 處理表單提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const newContract: Contract = {
      id: `contract-${Date.now()}`,
      clientName: formData.clientName.trim(),
      contractNumber: formData.contractNumber.trim(),
      startDate: formData.startDate,
      endDate: formData.endDate,
      totalValue: parseFloat(formData.totalValue),
      currency: formData.currency,
      status: 'active',
      description: formData.description.trim(),
      paymentTerms: formData.paymentTerms.map(term => ({
        ...term,
        percentage: parseFloat(term.percentage),
        targetDate: term.targetDate
      })),
      milestones: formData.milestones.map(milestone => ({
        ...milestone,
        dueDate: milestone.dueDate
      })),
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    onSave(newContract);
    onClose();
    resetForm();
  };

  // 重置表單
  const resetForm = () => {
    setFormData({
      clientName: '',
      contractNumber: '',
      startDate: '',
      endDate: '',
      totalValue: '',
      currency: 'HKD',
      description: '',
      paymentTerms: [
        {
          id: `pt-${Date.now()}-1`,
          description: '',
          percentage: '',
          targetDate: '',
          status: 'pending' as const
        }
      ],
      milestones: [
        {
          id: `m-${Date.now()}-1`,
          name: '',
          description: '',
          dueDate: '',
          status: 'pending' as const
        }
      ]
    });
    setErrors({});
  };

  // 添加付款條件
  const addPaymentTerm = () => {
    setFormData(prev => ({
      ...prev,
      paymentTerms: [
        ...prev.paymentTerms,
        {
          id: `pt-${Date.now()}-${prev.paymentTerms.length + 1}`,
          description: '',
          percentage: '',
          targetDate: '',
          status: 'pending' as const
        }
      ]
    }));
  };

  // 移除付款條件
  const removePaymentTerm = (index: number) => {
    if (formData.paymentTerms.length > 1) {
      setFormData(prev => ({
        ...prev,
        paymentTerms: prev.paymentTerms.filter((_, i) => i !== index)
      }));
    }
  };

  // 更新付款條件
  const updatePaymentTerm = (index: number, field: keyof PaymentTerm, value: string) => {
    setFormData(prev => ({
      ...prev,
      paymentTerms: prev.paymentTerms.map((term, i) =>
        i === index ? { ...term, [field]: value } : term
      )
    }));
  };

  // 添加里程碑
  const addMilestone = () => {
    setFormData(prev => ({
      ...prev,
      milestones: [
        ...prev.milestones,
        {
          id: `m-${Date.now()}-${prev.milestones.length + 1}`,
          name: '',
          description: '',
          dueDate: '',
          status: 'pending' as const
        }
      ]
    }));
  };

  // 移除里程碑
  const removeMilestone = (index: number) => {
    if (formData.milestones.length > 1) {
      setFormData(prev => ({
        ...prev,
        milestones: prev.milestones.filter((_, i) => i !== index)
      }));
    }
  };

  // 更新里程碑
  const updateMilestone = (index: number, field: keyof Milestone, value: string) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.map((milestone, i) =>
        i === index ? { ...milestone, [field]: value } : milestone
      )
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="mt-3">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900">新增合約</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 基本資訊 */}
            <div className="card p-6">
              <h4 className="font-semibold text-gray-900 mb-4">基本資訊</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    客戶名稱 *
                  </label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData(prev => ({ ...prev, clientName: e.target.value }))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.clientName ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="輸入客戶名稱"
                  />
                  {errors.clientName && (
                    <p className="text-red-500 text-xs mt-1">{errors.clientName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    合約編號 *
                  </label>
                  <input
                    type="text"
                    value={formData.contractNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, contractNumber: e.target.value }))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.contractNumber ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="例如：CT-2025-001"
                  />
                  {errors.contractNumber && (
                    <p className="text-red-500 text-xs mt-1">{errors.contractNumber}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    開始日期 *
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.startDate ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.startDate && (
                    <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    結束日期 *
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.endDate ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.endDate && (
                    <p className="text-red-500 text-xs mt-1">{errors.endDate}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    合約金額 *
                  </label>
                  <div className="flex">
                    <input
                      type="number"
                      value={formData.totalValue}
                      onChange={(e) => setFormData(prev => ({ ...prev, totalValue: e.target.value }))}
                      className={`flex-1 px-3 py-2 border rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        errors.totalValue ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="0"
                      min="0"
                      step="0.01"
                    />
                    <select
                      value={formData.currency}
                      onChange={(e) => setFormData(prev => ({ ...prev, currency: e.target.value }))}
                      className="px-3 py-2 border border-l-0 border-gray-300 rounded-r-lg bg-gray-50"
                    >
                      <option value="HKD">HKD</option>
                      <option value="TWD">TWD</option>
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                    </select>
                  </div>
                  {errors.totalValue && (
                    <p className="text-red-500 text-xs mt-1">{errors.totalValue}</p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    合約描述 *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors.description ? 'border-red-500' : 'border-gray-300'
                    }`}
                    rows={3}
                    placeholder="描述合約的主要內容和目標"
                  />
                  {errors.description && (
                    <p className="text-red-500 text-xs mt-1">{errors.description}</p>
                  )}
                </div>
              </div>
            </div>

            {/* 付款條件 */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-semibold text-gray-900">付款條件</h4>
                <button
                  type="button"
                  onClick={addPaymentTerm}
                  className="btn-secondary text-sm"
                >
                  <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  添加付款條件
                </button>
              </div>

              <div className="space-y-4">
                {formData.paymentTerms.map((term, index) => (
                  <div key={term.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-3">
                      <h5 className="font-medium text-gray-900">付款條件 {index + 1}</h5>
                      {formData.paymentTerms.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removePaymentTerm(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          描述 *
                        </label>
                        <input
                          type="text"
                          value={term.description}
                          onChange={(e) => updatePaymentTerm(index, 'description', e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            errors[`paymentTerm${index}Description`] ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="例如：預付款、里程碑付款"
                        />
                        {errors[`paymentTerm${index}Description`] && (
                          <p className="text-red-500 text-xs mt-1">{errors[`paymentTerm${index}Description`]}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          百分比 *
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            value={term.percentage}
                            onChange={(e) => updatePaymentTerm(index, 'percentage', e.target.value)}
                            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                              errors[`paymentTerm${index}Percentage`] ? 'border-red-500' : 'border-gray-300'
                            }`}
                            placeholder="0"
                            min="0"
                            max="100"
                            step="0.01"
                          />
                          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                            <span className="text-gray-500 text-sm">%</span>
                          </div>
                        </div>
                        {errors[`paymentTerm${index}Percentage`] && (
                          <p className="text-red-500 text-xs mt-1">{errors[`paymentTerm${index}Percentage`]}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          目標日期 *
                        </label>
                        <input
                          type="date"
                          value={term.targetDate}
                          onChange={(e) => updatePaymentTerm(index, 'targetDate', e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            errors[`paymentTerm${index}TargetDate`] ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {errors[`paymentTerm${index}TargetDate`] && (
                          <p className="text-red-500 text-xs mt-1">{errors[`paymentTerm${index}TargetDate`]}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 里程碑 */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-semibold text-gray-900">里程碑</h4>
                <button
                  type="button"
                  onClick={addMilestone}
                  className="btn-secondary text-sm"
                >
                  <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  添加里程碑
                </button>
              </div>

              <div className="space-y-4">
                {formData.milestones.map((milestone, index) => (
                  <div key={milestone.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-3">
                      <h5 className="font-medium text-gray-900">里程碑 {index + 1}</h5>
                      {formData.milestones.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeMilestone(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          名稱 *
                        </label>
                        <input
                          type="text"
                          value={milestone.name}
                          onChange={(e) => updateMilestone(index, 'name', e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            errors[`milestone${index}Name`] ? 'border-red-500' : 'border-gray-300'
                          }`}
                          placeholder="例如：需求分析完成"
                        />
                        {errors[`milestone${index}Name`] && (
                          <p className="text-red-500 text-xs mt-1">{errors[`milestone${index}Name`]}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          描述
                        </label>
                        <input
                          type="text"
                          value={milestone.description}
                          onChange={(e) => updateMilestone(index, 'description', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="里程碑描述"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          截止日期 *
                        </label>
                        <input
                          type="date"
                          value={milestone.dueDate}
                          onChange={(e) => updateMilestone(index, 'dueDate', e.target.value)}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            errors[`milestone${index}DueDate`] ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {errors[`milestone${index}DueDate`] && (
                          <p className="text-red-500 text-xs mt-1">{errors[`milestone${index}DueDate`]}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 按鈕 */}
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary flex-1"
              >
                取消
              </button>
              <button
                type="submit"
                className="btn-primary flex-1"
              >
                創建合約
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
