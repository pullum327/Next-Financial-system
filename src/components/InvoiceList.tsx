'use client';

import { useState, useCallback, useEffect } from 'react';
import { FixedSizeList as List } from 'react-window';
import { Invoice } from '../types/contract';
import InvoiceFilters from './InvoiceFilters';
import InvoiceTableHeader from './InvoiceTableHeader';
import InvoiceRow from './InvoiceRow';
import EmptyState from './EmptyState';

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
          
          <InvoiceFilters
            filterStatus={filterStatus}
            searchTerm={searchTerm}
            onFilterChange={onFilterChange}
            onSearchChange={onSearchChange}
          />
        </div>
      </div>

      {/* 表格標題 */}
      <InvoiceTableHeader />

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
          {({ index, style, data }) => (
            <div style={style}>
              <InvoiceRow
                invoice={data.invoices[index]}
                onViewInvoice={data.onViewInvoice}
                onStatusUpdate={data.onStatusUpdate}
                onDeleteInvoice={data.onDeleteInvoice}
              />
            </div>
          )}
        </List>
      ) : (
        <EmptyState searchTerm={searchTerm} filterStatus={filterStatus} />
      )}
    </div>
  );
}
