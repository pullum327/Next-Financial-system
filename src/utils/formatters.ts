// 格式化貨幣
export const formatCurrency = (amount: number, currency: string = 'HKD'): string => {
  // 如果金額大於 1,000,000，使用 k 單位
  if (amount > 1000000) {
    const kAmount = (amount / 1000).toFixed(0);
    return `${currency} ${kAmount}k`;
  }
  
  return new Intl.NumberFormat('zh-HK', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0
  }).format(amount);
};

// 格式化日期
export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('zh-TW');
};

// 獲取狀態標籤樣式
export const getStatusBadgeClass = (status: string): string => {
  switch (status) {
    case 'draft':
      return 'status-pending';
    case 'sent':
      return 'status-in-progress';
    case 'paid':
      return 'status-completed';
    case 'overdue':
      return 'status-overdue';
    case 'cancelled':
      return 'status-cancelled';
    default:
      return 'status-pending';
  }
};

// 獲取狀態中文名稱
export const getStatusText = (status: string): string => {
  switch (status) {
    case 'draft':
      return '草稿';
    case 'sent':
      return '已發送';
    case 'paid':
      return '已付款';
    case 'overdue':
      return '逾期';
    case 'cancelled':
      return '已取消';
    default:
      return '未知';
  }
};

// 獲取優先級標籤樣式
export const getPriorityBadgeClass = (priority: string): string => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low':
      return 'bg-green-100 text-green-800 border-green-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

// 獲取優先級中文名稱
export const getPriorityText = (priority: string): string => {
  switch (priority) {
    case 'high':
      return '高';
    case 'medium':
      return '中';
    case 'low':
      return '低';
    default:
      return '未知';
  }
};
