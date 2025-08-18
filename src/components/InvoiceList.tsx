'use client';

import { useState, useCallback, useEffect } from 'react';
import { FixedSizeList as List } from 'react-window';
import { Eye, Edit3, Search, FileText, Clock, CheckCircle, AlertCircle, AlertTriangle, Calendar, Trash2, DollarSign } from 'lucide-react';
import { Invoice } from '../types/contract';
import { formatCurrency, formatDate, getStatusBadgeClass, getStatusText } from '../utils/formatters';

interface InvoiceListProps {
  invoices: Invoice[];
  filterStatus: string;
  searchTerm: string;
  onFilterChange: (status: string) => void;
  onSearchChange: (term: string) => void;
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

// 檢查發票是否逾期
const isInvoiceOverdue = (invoice: Invoice): boolean => {
  const today = new Date();
  const dueDate = new Date(invoice.customDueDate || invoice.dueDate);
  return today > dueDate && invoice.status !== 'paid' && invoice.status !== 'cancelled';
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

// 行渲染器組件
const InvoiceRow = ({ 
  index, 
  style, 
  data 
}: { 
  index: number; 
  style: React.CSSProperties; 
  data: { 
    invoices: Invoice[]; 
    onViewInvoice: (invoice: Invoice) => void; 
    onStatusUpdate: (invoiceId: string, newStatus: string) => void;
    onDeleteInvoice: (invoiceId: string) => void;
  } 
}) => {
  const invoice = data.invoices[index];
  const { textColor, statusText } = getDueDateDisplay(invoice);

  return (
    <div style={style} className="flex items-center border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150">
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
        <div className="flex items-center space-x-2">
          {/* 查看詳情按鈕 - 只有非已付款狀態才顯示 */}
          {invoice.status !== 'paid' && (
            <button
              onClick={() => data.onViewInvoice(invoice)}
              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-150"
              title="查看詳情"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}

          {/* 已付款按鈕 - 只有非已付款狀態才顯示 */}
          {invoice.status !== 'paid' && (
            <button
              onClick={() => data.onStatusUpdate(invoice.id, 'paid')}
              className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-150"
              title="標記為已付款"
            >
              <DollarSign className="h-4 w-4" />
            </button>
          )}

          {/* 編輯按鈕 - 只有草稿狀態才顯示 */}
          {invoice.status === 'draft' && (
            <button
              onClick={() => data.onViewInvoice(invoice)}
              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-150"
              title="編輯發票"
            >
              <Edit3 className="h-4 w-4" />
            </button>
          )}

          {/* 刪除按鈕 */}
          <button
            onClick={() => data.onDeleteInvoice(invoice.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-150"
            title="刪除發票"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function InvoiceList({
  invoices,
  filterStatus,
  searchTerm,
  onFilterChange,
  onSearchChange,
  onViewInvoice,
  onStatusUpdate,
  onDeleteInvoice
}: InvoiceListProps) {
  const [listHeight, setListHeight] = useState(400);

  // 計算列表高度
  const updateListHeight = useCallback(() => {
    const container = document.querySelector('.table-container');
    if (container) {
      const rect = container.getBoundingClientRect();
      const availableHeight = window.innerHeight - rect.top - 100; // 預留空間
      setListHeight(Math.max(400, Math.min(availableHeight, 600)));
    }
  }, []);

  // 監聽視窗大小變化
  useEffect(() => {
    updateListHeight();
    window.addEventListener('resize', updateListHeight);
    return () => window.removeEventListener('resize', updateListHeight);
  }, [updateListHeight]);

  return (
    <div className="table-container animate-fade-in-up" style={{animationDelay: '0.5s'}}>
      <div className="table-header">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h3 className="text-lg md:text-xl font-semibold text-gray-900">發票列表</h3>
          
          <div className="flex flex-col sm:flex-row gap-3">
            {/* 搜尋框 */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜尋客戶、發票號碼..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
            
            {/* 狀態過濾器 */}
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'all', label: '全部', color: 'bg-gray-100 text-gray-700' },
                { value: 'draft', label: '草稿', color: 'bg-gray-100 text-gray-700' },
                { value: 'sent', label: '已發送', color: 'bg-blue-100 text-blue-700' },
                { value: 'paid', label: '已付款', color: 'bg-green-100 text-green-700' },
                { value: 'overdue', label: '逾期', color: 'bg-red-100 text-red-700' }
              ].map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => onFilterChange(filter.value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    filterStatus === filter.value
                      ? filter.color
                      : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 表格標題 */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider">
          <div className="flex-1 px-4 py-3">發票號碼</div>
          <div className="flex-1 px-4 py-3">客戶名稱</div>
          <div className="flex-1 px-4 py-3">金額</div>
          <div className="flex-1 px-4 py-3">狀態</div>
          <div className="flex-1 px-4 py-3">到期日</div>
          <div className="flex-1 px-4 py-3">操作</div>
        </div>
      </div>

      {/* 使用 react-window 的虛擬化列表 */}
      {invoices.length > 0 ? (
        <List
          height={listHeight}
          width="100%"
          itemCount={invoices.length}
          itemSize={72} // 每行高度
          itemData={{
            invoices,
            onViewInvoice,
            onStatusUpdate,
            onDeleteInvoice
          }}
        >
          {InvoiceRow}
        </List>
      ) : (
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">沒有找到發票</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || filterStatus !== 'all' 
              ? '嘗試調整搜尋條件或過濾器' 
              : '開始創建您的第一張發票'
            }
          </p>
        </div>
      )}
    </div>
  );
}
