'use client';

import { Eye, Edit3, Trash2, DollarSign } from 'lucide-react';
import { Invoice } from '../types/contract';

interface InvoiceActionButtonsProps {
  invoice: Invoice;
  onViewInvoice: (invoice: Invoice) => void;
  onStatusUpdate: (invoiceId: string, newStatus: string) => void;
  onDeleteInvoice: (invoiceId: string) => void;
}

export default function InvoiceActionButtons({
  invoice,
  onViewInvoice,
  onStatusUpdate,
  onDeleteInvoice
}: InvoiceActionButtonsProps) {
  const handleMarkAsPaid = () => {
    if (window.confirm(`確定要將發票 ${invoice.invoiceNumber} 標記為已付款嗎？`)) {
      onStatusUpdate(invoice.id, 'paid');
    }
  };

  const handleDelete = () => {
    if (window.confirm(`確定要刪除發票 ${invoice.invoiceNumber} 嗎？此操作無法撤銷。`)) {
      onDeleteInvoice(invoice.id);
    }
  };

  return (
    <div className="flex items-center space-x-2">
      {/* 查看詳情按鈕 - 只有非已付款狀態才顯示 */}
      {invoice.status !== 'paid' && (
        <button
          onClick={() => onViewInvoice(invoice)}
          className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-150"
          title="查看詳情"
        >
          <Eye className="h-4 w-4" />
        </button>
      )}

      {/* 已付款按鈕 - 只有非已付款狀態才顯示 */}
      {invoice.status !== 'paid' && (
        <button
          onClick={handleMarkAsPaid}
          className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-150"
          title="標記為已付款"
        >
          <DollarSign className="h-4 w-4" />
        </button>
      )}

      {/* 編輯按鈕 - 只有草稿狀態才顯示 */}
      {invoice.status === 'draft' && (
        <button
          onClick={() => onViewInvoice(invoice)}
          className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-150"
          title="編輯發票"
        >
          <Edit3 className="h-4 w-4" />
        </button>
      )}

      {/* 刪除按鈕 */}
      <button
        onClick={handleDelete}
        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-150"
        title="刪除發票"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
