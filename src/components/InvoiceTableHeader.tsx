'use client';

export default function InvoiceTableHeader() {
  return (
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
  );
}
