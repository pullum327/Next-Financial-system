'use client';

import { FileText, Clock, CheckCircle, AlertCircle, AlertTriangle, Calendar } from 'lucide-react';
import { Invoice } from '../types/contract';
import { formatCurrency, formatDate, getStatusBadgeClass, getStatusText } from '../utils/formatters';
import InvoiceActionButtons from './InvoiceActionButtons';

interface InvoiceRowProps {
  invoice: Invoice;
  onViewInvoice: (invoice: Invoice) => void;
  onStatusUpdate: (invoiceId: string, newStatus: string) => void;
  onDeleteInvoice: (invoiceId: string) => void;
}

// 獲取狀態圖標
const getStatusIcon = (status: string) => {
  switch (status) {
    case 'draft':
      return <FileText className="h-4 w-4 text-gray-500" />;
    case 'sent':
      return <Clock className="h-4 w-4 text-blue-500" />;
    case 'paid':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'overdue':
      return <AlertCircle className="h-4 w-4 text-red-500" />;
    case 'cancelled':
      return <AlertTriangle className="h-4 w-4 text-gray-400" />;
    default:
      return <FileText className="h-4 w-4 text-gray-500" />;
  }
};

// 獲取到期日顯示樣式
const getDueDateDisplay = (invoice: Invoice) => {
  const dueDate = invoice.customDueDate || invoice.dueDate;
  const today = new Date();
  const dueDateObj = new Date(dueDate);
  const daysUntilDue = Math.ceil((dueDateObj.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  let textColor = 'text-gray-500';
  let statusText = '';
  
  if (invoice.status === 'paid' || invoice.status === 'cancelled') {
    textColor = 'text-gray-400';
    statusText = '已完成';
  } else if (daysUntilDue < 0) {
    textColor = 'text-red-600';
    statusText = `逾期 ${Math.abs(daysUntilDue)} 天`;
  } else if (daysUntilDue === 0) {
    textColor = 'text-orange-600';
    statusText = '今天到期';
  } else if (daysUntilDue <= 7) {
    textColor = 'text-yellow-600';
    statusText = `${daysUntilDue} 天後到期`;
  } else {
    textColor = 'text-green-600';
    statusText = `${daysUntilDue} 天後到期`;
  }
  
  return { textColor, statusText };
};

export default function InvoiceRow({
  invoice,
  onViewInvoice,
  onStatusUpdate,
  onDeleteInvoice
}: InvoiceRowProps) {
  const { textColor, statusText } = getDueDateDisplay(invoice);

  return (
    <div className="flex items-center border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150">
      {/* 發票號碼 */}
      <div className="flex-1 min-w-0 px-4 py-3">
        <div className="flex items-center space-x-2">
          {getStatusIcon(invoice.status)}
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {invoice.invoiceNumber}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {invoice.contractNumber}
            </p>
          </div>
        </div>
      </div>

      {/* 客戶名稱 */}
      <div className="flex-1 min-w-0 px-4 py-3">
        <p className="text-sm text-gray-900 truncate">{invoice.clientName}</p>
      </div>

      {/* 金額 */}
      <div className="flex-1 min-w-0 px-4 py-3">
        <p className="text-sm font-medium text-gray-900">
          {formatCurrency(invoice.amount, invoice.currency)}
        </p>
      </div>

      {/* 狀態 */}
      <div className="flex-1 min-w-0 px-4 py-3">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeClass(invoice.status)}`}>
          {getStatusText(invoice.status)}
        </span>
      </div>

      {/* 到期日 */}
      <div className="flex-1 min-w-0 px-4 py-3">
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-gray-400" />
          <div>
            <p className={`text-sm ${textColor}`}>{formatDate(invoice.customDueDate || invoice.dueDate)}</p>
            <p className={`text-xs ${textColor}`}>{statusText}</p>
          </div>
        </div>
      </div>

      {/* 操作按鈕 */}
      <div className="flex-1 min-w-0 px-4 py-3">
        <InvoiceActionButtons
          invoice={invoice}
          onViewInvoice={onViewInvoice}
          onStatusUpdate={onStatusUpdate}
          onDeleteInvoice={onDeleteInvoice}
        />
      </div>
    </div>
  );
}
