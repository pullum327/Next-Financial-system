'use client';

import { useState } from 'react';
import { Edit3, Calendar, AlertTriangle, DollarSign, CheckCircle } from 'lucide-react';
import { Invoice } from '../types/contract';
import { formatCurrency, formatDate, getStatusBadgeClass, getStatusText } from '../utils/formatters';
import DatePicker from './DatePicker';

interface InvoiceModalProps {
  invoice: Invoice | null;
  onClose: () => void;
  onStatusUpdate: (invoiceId: string, newStatus: string) => void;
  onNotesUpdate: (invoiceId: string, notes: string) => void;
  onDueDateUpdate: (invoiceId: string, newDueDate: string) => void;
}

export default function InvoiceModal({ 
  invoice, 
  onClose, 
  onStatusUpdate, 
  onNotesUpdate,
  onDueDateUpdate
}: InvoiceModalProps) {
  const [editingNotes, setEditingNotes] = useState<string>('');
  const [editingDueDate, setEditingDueDate] = useState<string>('');
  const [isEditingDueDate, setIsEditingDueDate] = useState<boolean>(false);

  if (!invoice) return null;

  const handleNotesUpdate = () => {
    onNotesUpdate(invoice.id, editingNotes);
    setEditingNotes('');
  };

  const handleCancelEdit = () => {
    setEditingNotes('');
  };

  const handleDueDateUpdate = () => {
    onDueDateUpdate(invoice.id, editingDueDate);
    setIsEditingDueDate(false);
    setEditingDueDate('');
  };

  const handleCancelDueDateEdit = () => {
    setIsEditingDueDate(false);
    setEditingDueDate('');
  };

  const handleStartDueDateEdit = () => {
    setEditingDueDate(invoice.customDueDate || invoice.dueDate);
    setIsEditingDueDate(true);
  };

  const handleResetDueDate = () => {
    if (invoice.originalDueDate) {
      onDueDateUpdate(invoice.id, invoice.originalDueDate);
    }
  };

  const isOverdue = new Date(invoice.customDueDate || invoice.dueDate) < new Date() && 
                    invoice.status !== 'paid' && 
                    invoice.status !== 'cancelled';

  const daysUntilDue = Math.ceil(
    (new Date(invoice.customDueDate || invoice.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="mt-3">
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <h3 className="text-lg md:text-xl font-semibold text-gray-900">
              {invoice.invoiceNumber} - 發票詳情
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-4 md:space-y-6">
            {/* 逾期警告 */}
            {isOverdue && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center">
                  <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
                  <div>
                    <h4 className="text-sm font-medium text-red-800">發票已逾期</h4>
                    <p className="text-sm text-red-700">
                      此發票已逾期 {Math.abs(daysUntilDue)} 天，請及時處理
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 即將到期提醒 */}
            {!isOverdue && daysUntilDue <= 7 && daysUntilDue > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-yellow-600 mr-2" />
                  <div>
                    <h4 className="text-sm font-medium text-yellow-800">即將到期提醒</h4>
                    <p className="text-sm text-yellow-700">
                      此發票將在 {daysUntilDue} 天後到期，請注意跟進
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="card p-4 md:p-6">
              <h4 className="font-semibold text-gray-900 mb-3 md:mb-4 text-base md:text-lg">基本資訊</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 text-sm">
                <div>
                  <span className="text-gray-600">發票號碼：</span>
                  <span className="font-medium">{invoice.invoiceNumber}</span>
                </div>
                <div>
                  <span className="text-gray-600">客戶名稱：</span>
                  <span className="font-medium">{invoice.clientName}</span>
                </div>
                <div>
                  <span className="text-gray-600">合約編號：</span>
                  <span className="font-medium">{invoice.contractNumber}</span>
                </div>
                <div>
                  <span className="text-gray-600">發票金額：</span>
                  <span className="font-medium">{formatCurrency(invoice.amount, invoice.currency)}</span>
                </div>
                <div>
                  <span className="text-gray-600">狀態：</span>
                  <span className={`ml-2 status-badge ${getStatusBadgeClass(invoice.status)}`}>
                    {getStatusText(invoice.status)}
                  </span>
                </div>
                {invoice.issueDate && (
                  <div>
                    <span className="text-gray-600">開立日期：</span>
                    <span className="font-medium">{formatDate(invoice.issueDate)}</span>
                  </div>
                )}
                {invoice.paidDate && (
                  <div>
                    <span className="text-gray-600">付款日期：</span>
                    <span className="font-medium">{formatDate(invoice.paidDate)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* 到期日期管理 */}
            <div className="card p-4 md:p-6">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold text-gray-900 text-base md:text-lg">到期日期管理</h4>
                {!isEditingDueDate && (
                  <button
                    onClick={handleStartDueDateEdit}
                    className="btn-secondary text-sm"
                  >
                    <Calendar className="h-4 w-4 mr-1" />
                    修改日期
                  </button>
                )}
              </div>
              
              {isEditingDueDate ? (
                <div className="space-y-3">
                  <DatePicker
                    currentDate={editingDueDate}
                    onDateChange={setEditingDueDate}
                    label="新的到期日期"
                  />
                  <div className="flex space-x-3">
                    <button
                      onClick={handleDueDateUpdate}
                      className="btn-primary text-sm"
                    >
                      保存
                    </button>
                    <button
                      onClick={handleCancelDueDateEdit}
                      className="btn-secondary text-sm"
                    >
                      取消
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">當前到期日：</span>
                    <span className={`font-medium ${isOverdue ? 'text-red-600' : daysUntilDue <= 7 ? 'text-yellow-600' : 'text-green-600'}`}>
                      {formatDate(invoice.customDueDate || invoice.dueDate)}
                    </span>
                  </div>
                  
                  {invoice.isCustomDate && invoice.originalDueDate && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">原始到期日：</span>
                      <span className="font-medium text-gray-500">
                        {formatDate(invoice.originalDueDate)}
                      </span>
                    </div>
                  )}
                  
                  {invoice.isCustomDate && invoice.originalDueDate && (
                    <button
                      onClick={handleResetDueDate}
                      className="text-xs text-blue-600 hover:text-blue-800"
                    >
                      重置為原始日期
                    </button>
                  )}
                  
                  <div className="text-xs text-gray-500">
                    {isOverdue ? (
                      <span className="text-red-600">已逾期 {Math.abs(daysUntilDue)} 天</span>
                    ) : daysUntilDue === 0 ? (
                      <span className="text-orange-600">今天到期</span>
                    ) : daysUntilDue < 0 ? (
                      <span className="text-red-600">已逾期 {Math.abs(daysUntilDue)} 天</span>
                    ) : (
                      <span className="text-green-600">還有 {daysUntilDue} 天到期</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="card p-4 md:p-6">
              <h4 className="font-semibold text-gray-900 mb-3 md:mb-4 text-base md:text-lg">付款條件</h4>
              <p className="text-sm text-gray-700">{invoice.paymentTermDescription}</p>
            </div>

            <div className="card p-4 md:p-6">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold text-gray-900 text-base md:text-lg">備註與跟進</h4>
                <button
                  onClick={() => setEditingNotes(invoice.notes)}
                  className="btn-secondary text-sm"
                >
                  <Edit3 className="h-4 w-4 mr-1" />
                  編輯
                </button>
              </div>
              
              {editingNotes !== '' ? (
                <div className="space-y-3">
                  <textarea
                    value={editingNotes}
                    onChange={(e) => setEditingNotes(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="輸入備註或跟進內容..."
                  />
                  <div className="flex space-x-3">
                    <button
                      onClick={handleNotesUpdate}
                      className="btn-primary text-sm"
                    >
                      保存
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="btn-secondary text-sm"
                    >
                      取消
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 p-3 rounded-lg">
                  {invoice.notes ? (
                    <p className="text-sm text-gray-700">{invoice.notes}</p>
                  ) : (
                    <p className="text-sm text-gray-500 italic">暫無備註</p>
                  )}
                </div>
              )}
            </div>

            {invoice.status === 'draft' && (
              <div className="flex space-x-3">
                <button
                  onClick={() => onStatusUpdate(invoice.id, 'sent')}
                  className="btn-primary flex-1"
                >
                  發送發票
                </button>
                <button
                  onClick={onClose}
                  className="btn-secondary flex-1"
                >
                  關閉
                </button>
              </div>
            )}

            {invoice.status === 'sent' && (
              <div className="flex space-x-3">
                <button
                  onClick={() => onStatusUpdate(invoice.id, 'paid')}
                  className="btn-primary flex-1 bg-green-600 hover:bg-green-700"
                >
                  <DollarSign className="h-4 w-4 mr-2" />
                  標記為已付款
                </button>
                <button
                  onClick={onClose}
                  className="btn-secondary flex-1"
                >
                  關閉
                </button>
              </div>
            )}

            {invoice.status === 'paid' && (
              <div className="flex space-x-3">
                <button
                  onClick={onClose}
                  className="btn-primary flex-1 bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  已付款 - 關閉
                </button>
              </div>
            )}

            {invoice.status === 'overdue' && (
              <div className="flex space-x-3">
                <button
                  onClick={() => onStatusUpdate(invoice.id, 'paid')}
                  className="btn-primary flex-1 bg-green-600 hover:bg-green-700"
                >
                  <DollarSign className="h-4 w-4 mr-2" />
                  標記為已付款
                </button>
                <button
                  onClick={onClose}
                  className="btn-secondary flex-1"
                >
                  關閉
                </button>
              </div>
            )}

            {!['draft', 'sent', 'paid', 'overdue'].includes(invoice.status) && (
              <div className="flex space-x-3">
                <button
                  onClick={onClose}
                  className="btn-secondary flex-1"
                >
                  關閉
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
