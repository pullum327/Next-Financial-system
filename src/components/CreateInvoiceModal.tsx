'use client';

import { useState, useEffect } from 'react';
import { Invoice, UpcomingInvoice } from '../types/contract';
import { formatCurrency } from '../utils/formatters';

interface CreateInvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (invoice: Invoice) => void;
  upcomingInvoice?: UpcomingInvoice;
}

export default function CreateInvoiceModal({ 
  isOpen, 
  onClose, 
  onCreate, 
  upcomingInvoice 
}: CreateInvoiceModalProps) {
  const [formData, setFormData] = useState({
    invoiceNumber: '',
    amount: '',
    currency: 'HKD',
    dueDate: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // 當 upcomingInvoice 改變時，預填表單
  useEffect(() => {
    if (upcomingInvoice) {
      setFormData(prev => ({
        ...prev,
        amount: upcomingInvoice.expectedAmount.toString(),
        currency: upcomingInvoice.currency,
        dueDate: upcomingInvoice.expectedDate,
        notes: `基於合約 ${upcomingInvoice.contractNumber} 的 ${upcomingInvoice.paymentTermDescription}`
      }));
    }
  }, [upcomingInvoice]);

  // 生成發票編號
  const generateInvoiceNumber = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `INV-${year}${month}${day}-${random}`;
  };

  // 驗證表單
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.invoiceNumber.trim()) {
      newErrors.invoiceNumber = '發票編號為必填項';
    }
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = '發票金額必須大於0';
    }
    if (!formData.dueDate) {
      newErrors.dueDate = '到期日期為必填項';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 處理表單提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (!upcomingInvoice) {
      alert('缺少即將開立發票的資訊');
      return;
    }

    const newInvoice: Invoice = {
      id: `invoice-${Date.now()}`,
      contractId: upcomingInvoice.contractId,
      contractNumber: upcomingInvoice.contractNumber,
      clientName: upcomingInvoice.clientName,
      invoiceNumber: formData.invoiceNumber.trim(),
      amount: parseFloat(formData.amount),
      currency: formData.currency,
      status: 'draft',
      dueDate: formData.dueDate,
      issueDate: new Date().toISOString().split('T')[0],
      paymentTermId: upcomingInvoice.id,
      paymentTermDescription: upcomingInvoice.paymentTermDescription,
      notes: formData.notes.trim(),
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      customDueDate: formData.dueDate,
      isCustomDate: true,
      originalDueDate: upcomingInvoice.expectedDate
    };

    onCreate(newInvoice);
    onClose();
    resetForm();
  };

  // 重置表單
  const resetForm = () => {
    setFormData({
      invoiceNumber: '',
      amount: '',
      currency: 'TWD',
      dueDate: '',
      notes: ''
    });
    setErrors({});
  };

  // 自動生成發票編號
  const handleAutoGenerate = () => {
    setFormData(prev => ({
      ...prev,
      invoiceNumber: generateInvoiceNumber()
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content max-w-2xl">
        <div className="mt-3">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900">創建發票</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {upcomingInvoice && (
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-2">即將開立發票資訊</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-blue-700 font-medium">客戶：</span>
                  <span className="text-blue-800">{upcomingInvoice.clientName}</span>
                </div>
                <div>
                  <span className="text-blue-700 font-medium">合約編號：</span>
                  <span className="text-blue-800">{upcomingInvoice.contractNumber}</span>
                </div>
                <div>
                  <span className="text-blue-700 font-medium">付款條件：</span>
                  <span className="text-blue-800">{upcomingInvoice.paymentTermDescription}</span>
                </div>
                <div>
                  <span className="text-blue-700 font-medium">預期金額：</span>
                  <span className="text-blue-800">{formatCurrency(upcomingInvoice.expectedAmount, upcomingInvoice.currency)}</span>
                </div>
                {upcomingInvoice.milestoneName && (
                  <div className="md:col-span-2">
                    <span className="text-blue-700 font-medium">里程碑：</span>
                    <span className="text-blue-800">{upcomingInvoice.milestoneName}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 發票編號 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                發票編號 *
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={formData.invoiceNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, invoiceNumber: e.target.value }))}
                  className={`flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.invoiceNumber ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="例如：INV-2025-001"
                />
                <button
                  type="button"
                  onClick={handleAutoGenerate}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 text-sm"
                >
                  自動生成
                </button>
              </div>
              {errors.invoiceNumber && (
                <p className="text-red-500 text-xs mt-1">{errors.invoiceNumber}</p>
              )}
            </div>

            {/* 金額和貨幣 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  發票金額 *
                </label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.amount ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
                {errors.amount && (
                  <p className="text-red-500 text-xs mt-1">{errors.amount}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  貨幣
                </label>
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData(prev => ({ ...prev, currency: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="HKD">HKD</option>
                  <option value="TWD">TWD</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>
            </div>

            {/* 到期日期 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                到期日期 *
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.dueDate ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.dueDate && (
                <p className="text-red-500 text-xs mt-1">{errors.dueDate}</p>
              )}
            </div>

            {/* 備註 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                備註
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="發票相關說明或備註"
              />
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
                創建發票
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
