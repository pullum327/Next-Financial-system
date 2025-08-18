# 合約管理系統樣式指南

## 🎨 設計理念

本系統採用現代化的設計語言，結合了：
- **漸層色彩**：使用藍色到紫色的漸層作為主色調
- **玻璃擬態效果**：半透明背景和模糊效果
- **圓角設計**：統一的圓角設計語言
- **動畫效果**：平滑的過渡和微互動
- **響應式設計**：支援各種設備和螢幕尺寸

## 🌈 色彩系統

### 主色調
```css
/* 藍色漸層 */
--primary-500: #3b82f6;  /* 主要藍色 */
--primary-600: #2563eb;  /* 深藍色 */
--primary-700: #1d4ed8;  /* 更深的藍色 */

/* 紫色漸層 */
--purple-500: #8b5cf6;   /* 主要紫色 */
--purple-600: #7c3aed;   /* 深紫色 */
```

### 狀態色彩
```css
/* 成功狀態 */
--success-500: #22c55e;  /* 綠色 */

/* 警告狀態 */
--warning-500: #f59e0b;  /* 橙色 */

/* 危險狀態 */
--danger-500: #ef4444;   /* 紅色 */

/* 資訊狀態 */
--info-500: #3b82f6;     /* 藍色 */
```

### 中性色彩
```css
--gray-50: #f9fafb;      /* 最淺灰 */
--gray-100: #f3f4f6;     /* 淺灰 */
--gray-500: #6b7280;     /* 中灰 */
--gray-900: #111827;     /* 最深灰 */
```

## 🧩 組件樣式

### 1. 卡片組件
```css
.card {
  @apply bg-white rounded-xl shadow-lg border border-gray-100;
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.95);
}

.card-hover {
  @apply transition-all duration-300 hover:shadow-xl hover:-translate-y-1;
}
```

**使用場景**：
- 內容區塊
- 資訊展示
- 表單容器

### 2. 統計卡片
```css
.stat-card {
  @apply bg-white rounded-xl shadow-lg p-6 border border-gray-100;
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.95);
  @apply transition-all duration-300 hover:shadow-xl hover:-translate-y-1;
}

.stat-icon {
  @apply p-3 rounded-xl;
  background: linear-gradient(135deg, var(--primary-100) 0%, var(--primary-200) 100%);
}
```

**使用場景**：
- 數據統計
- 關鍵指標
- 儀表板卡片

### 3. 圖表容器
```css
.chart-container {
  @apply bg-white rounded-xl shadow-lg p-6;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}
```

**使用場景**：
- 圓餅圖
- 柱狀圖
- 折線圖

### 4. 表格樣式
```css
.table-container {
  @apply bg-white rounded-xl shadow-lg overflow-hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.table-header {
  @apply bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200;
}

.table-row {
  @apply hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200;
}
```

**使用場景**：
- 數據列表
- 合約列表
- 客戶資訊

## 🔘 按鈕樣式

### 主要按鈕
```css
.btn-primary {
  @apply bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium;
  @apply hover:from-blue-600 hover:to-purple-700 transition-all duration-200;
  @apply focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2;
  @apply shadow-lg hover:shadow-xl transform hover:-translate-y-0.5;
}
```

### 次要按鈕
```css
.btn-secondary {
  @apply bg-white text-gray-700 px-6 py-3 rounded-lg font-medium border border-gray-200;
  @apply hover:bg-gray-50 hover:border-gray-300 transition-all duration-200;
  @apply focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2;
}
```

## 🏷️ 狀態標籤

### 狀態樣式類別
```css
.status-badge {
  @apply inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold;
  @apply transition-all duration-200;
}

.status-active {
  @apply bg-green-100 text-green-800 border border-green-200;
}

.status-completed {
  @apply bg-blue-100 text-blue-800 border border-blue-200;
}

.status-pending {
  @apply bg-yellow-100 text-yellow-800 border border-yellow-200;
}

.status-in-progress {
  @apply bg-purple-100 text-purple-800 border border-purple-200;
}

.status-cancelled {
  @apply bg-red-100 text-red-800 border border-red-200;
}
```

## 🎭 動畫效果

### 淡入上升動畫
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}
```

### 使用方式
```jsx
<div className="stat-card animate-fade-in-up" style={{animationDelay: '0.1s'}}>
  {/* 內容 */}
</div>
```

## 🎨 特殊效果

### 漸層文字
```css
.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

### 玻璃擬態效果
```css
.glass-effect {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.18);
}
```

### 懸停效果
```css
.hover-lift {
  @apply transition-all duration-300 hover:shadow-xl hover:-translate-y-1;
}
```

## 📱 響應式設計

### 斷點系統
```css
/* 小螢幕 */
@media (max-width: 640px) { /* sm */ }

/* 中等螢幕 */
@media (max-width: 768px) { /* md */ }

/* 大螢幕 */
@media (max-width: 1024px) { /* lg */ }

/* 超大螢幕 */
@media (max-width: 1280px) { /* xl */ }
```

### 響應式網格
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* 響應式卡片 */}
</div>
```

## 🌙 深色模式支援

### 深色模式變數
```css
@media (prefers-color-scheme: dark) {
  :root {
    --primary-50: #1e3a8a;
    --primary-100: #1e40af;
    /* ... 其他深色模式色彩 */
  }
  
  body {
    background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
    color: var(--gray-100);
  }
}
```

## 🚀 使用建議

### 1. 一致性
- 使用預定義的CSS類別
- 保持色彩和間距的一致性
- 遵循設計系統的規範

### 2. 可訪問性
- 確保色彩對比度符合標準
- 提供適當的焦點指示器
- 支援鍵盤導航

### 3. 性能優化
- 使用CSS變數減少重複
- 合理使用動畫效果
- 避免過度使用陰影和模糊

### 4. 維護性
- 使用語義化的類別名稱
- 保持CSS結構的清晰
- 定期更新設計系統

## 📚 參考資源

- [Tailwind CSS 官方文檔](https://tailwindcss.com/docs)
- [CSS Grid 佈局指南](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [CSS 動畫最佳實踐](https://web.dev/animations/)
- [響應式設計原則](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)

---

**記住**：好的設計不僅要美觀，更要實用和易於維護。在開發過程中，始終以使用者體驗為中心，創造出既美觀又實用的介面。
