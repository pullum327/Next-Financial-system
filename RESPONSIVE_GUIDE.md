# 合約管理系統響應式設計指南 (RWS)

## 🎯 概述

本系統採用 **RWS (Responsive Web Design)** 設計理念，確保在所有設備上都能提供最佳的使用者體驗。系統支援以下設備類型：

- **小型設備 (sm)**: ≤640px - 手機
- **中等設備 (md)**: ≤768px - 平板
- **大型設備 (lg)**: ≤1024px - 桌面
- **超大設備 (xl)**: >1280px - 大螢幕

## 📱 響應式斷點系統

### Tailwind CSS 斷點
```css
/* 小型設備 */
@media (min-width: 640px) { /* sm */ }

/* 中等設備 */
@media (min-width: 768px) { /* md */ }

/* 大型設備 */
@media (min-width: 1024px) { /* lg */ }

/* 超大設備 */
@media (min-width: 1280px) { /* xl */ }
```

### 自定義斷點
```css
/* 響應式設計 - 中等設備 (md) */
@media (max-width: 768px) {
  .card { @apply rounded-lg shadow-md; }
  .stat-card { @apply p-4; }
  .chart-container { @apply p-4; }
}

/* 響應式設計 - 小型設備 (sm) */
@media (max-width: 640px) {
  .card { @apply rounded-md shadow-sm; }
  .stat-card { @apply p-3; }
  .chart-container { @apply p-3; }
}
```

## 🧩 響應式組件設計

### 1. 響應式網格系統

#### 統計卡片網格
```jsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-6 md:mb-8">
  {/* 統計卡片 */}
</div>
```

**響應式行為**：
- 小設備：1列
- 中等設備：2列
- 大設備：5列

#### 圖表區域網格
```jsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
  {/* 圓餅圖 */}
</div>
```

**響應式行為**：
- 小/中等設備：1列（垂直堆疊）
- 大設備：2列（並排顯示）

### 2. 響應式文字系統

#### 標題文字
```jsx
<h1 className="text-2xl md:text-3xl lg:text-4xl font-bold gradient-text mb-2 md:mb-3">
  合約與付款期限管理系統
</h1>
```

**響應式行為**：
- 小設備：text-2xl (1.5rem)
- 中等設備：text-3xl (1.875rem)
- 大設備：text-4xl (2.25rem)

#### 正文文字
```jsx
<p className="text-base md:text-lg text-gray-600">
  追蹤客戶合約、里程碑與付款進度
</p>
```

**響應式行為**：
- 小設備：text-base (1rem)
- 中等設備：text-lg (1.125rem)

### 3. 響應式間距系統

#### 容器間距
```jsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
  {/* 內容 */}
</div>
```

**響應式行為**：
- 小設備：px-4 py-6
- 中等設備：px-6 py-8
- 大設備：px-8 py-8

#### 卡片間距
```jsx
<div className="stat-card p-4 md:p-6">
  {/* 卡片內容 */}
</div>
```

**響應式行為**：
- 小設備：p-4 (1rem)
- 中等設備：p-6 (1.5rem)

### 4. 響應式表格設計

#### 列隱藏策略
```jsx
<th className="px-3 py-3 md:px-6 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
  合約編號
</th>
<th className="px-3 py-3 md:px-6 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
  開始日期
</th>
<th className="px-3 py-3 md:px-6 md:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">
  結束日期
</th>
```

**響應式行為**：
- 小設備：只顯示客戶名稱、合約金額、狀態、操作
- 中等設備：增加顯示合約編號
- 大設備：顯示所有列

#### 表格間距
```jsx
<td className="px-3 py-3 md:px-6 md:py-4 whitespace-nowrap text-sm font-medium text-gray-900">
  {/* 表格內容 */}
</td>
```

**響應式行為**：
- 小設備：px-3 py-3
- 中等設備：px-6 py-4

### 5. 響應式圖表設計

#### 圖表高度
```jsx
<ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
  {/* 圖表內容 */}
</ResponsiveContainer>
```

**響應式行為**：
- 小設備：250px
- 中等設備：300px

#### 圖表半徑
```jsx
<Pie
  outerRadius={70}
  // 可以根據設備調整
  // outerRadius={70} md:outerRadius={90}
/>
```

### 6. 響應式導航設計

#### 導航高度
```jsx
<div className="flex justify-between h-14 md:h-16">
  {/* 導航內容 */}
</div>
```

**響應式行為**：
- 小設備：h-14 (3.5rem)
- 中等設備：h-16 (4rem)

#### 導航標題
```jsx
<span className="ml-2 md:ml-3 text-lg md:text-xl font-bold gradient-text hidden sm:block">
  合約管理系統
</span>
<span className="ml-2 md:ml-3 text-base md:text-lg font-bold gradient-text sm:hidden">
  合約管理
</span>
```

**響應式行為**：
- 小設備：顯示"合約管理"（較短）
- 中等設備：顯示"合約管理系統"（完整）

## 🔧 響應式工具類別

### 1. 顯示/隱藏類別
```css
/* 響應式顯示 */
.hidden sm:block      /* 小設備隱藏，中等設備顯示 */
.hidden md:block      /* 小/中等設備隱藏，大設備顯示 */
.hidden lg:block      /* 小/中等/大設備隱藏，超大設備顯示 */

/* 響應式隱藏 */
.block sm:hidden      /* 小設備顯示，中等設備隱藏 */
.block md:hidden      /* 小/中等設備顯示，大設備隱藏 */
```

### 2. 響應式間距類別
```css
/* 響應式內邊距 */
.p-3 md:p-4 lg:p-6
.px-3 md:px-6 lg:px-8
.py-2 md:py-4 lg:py-6

/* 響應式外邊距 */
.m-2 md:m-4 lg:m-6
.mx-3 md:mx-6 lg:mx-8
.my-2 md:my-4 lg:my-6
```

### 3. 響應式文字類別
```css
/* 響應式文字大小 */
.text-xs md:text-sm lg:text-base
.text-sm md:text-base lg:text-lg
.text-lg md:text-xl lg:text-2xl

/* 響應式字重 */
.font-normal md:font-medium lg:font-semibold
```

### 4. 響應式網格類別
```css
/* 響應式列數 */
.grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
.grid-cols-1 md:grid-cols-2 lg:grid-cols-4

/* 響應式間距 */
.gap-3 md:gap-4 lg:gap-6
.gap-4 md:gap-6 lg:gap-8
```

## 📱 設備特定優化

### 小型設備 (≤640px)
- **間距優化**：使用較小的內邊距和外邊距
- **文字優化**：使用較小的文字大小
- **佈局優化**：單列佈局，垂直堆疊
- **表格優化**：隱藏非關鍵列，保持核心資訊

### 中等設備 (≤768px)
- **間距優化**：使用中等大小的間距
- **文字優化**：使用中等大小的文字
- **佈局優化**：2列網格，適當的並排顯示
- **導航優化**：漢堡選單，響應式導航

### 大型設備 (≤1024px)
- **間距優化**：使用標準大小的間距
- **文字優化**：使用標準大小的文字
- **佈局優化**：多列網格，豐富的並排顯示
- **功能優化**：顯示所有功能和資訊

## 🎨 響應式設計原則

### 1. 移動優先 (Mobile First)
- 從小設備開始設計
- 逐步增加複雜性
- 確保核心功能在小設備上可用

### 2. 內容優先
- 重要內容優先顯示
- 次要內容根據設備能力顯示
- 保持資訊層次結構

### 3. 效能優化
- 小設備上減少不必要的元素
- 優化圖片和資源載入
- 保持流暢的互動體驗

### 4. 一致性
- 保持設計語言的一致性
- 確保跨設備的品牌體驗
- 統一的互動模式

## 🧪 測試方法

### 1. 瀏覽器開發者工具
- 使用 Chrome DevTools 的設備模擬器
- 測試不同螢幕尺寸
- 檢查響應式斷點

### 2. 實際設備測試
- 在不同設備上測試
- 檢查觸控互動
- 驗證載入效能

### 3. 響應式測試頁面
- 訪問 `/responsive` 頁面
- 查看響應式特性展示
- 測試各種響應式組件

## 📚 最佳實踐

### 1. CSS 組織
```css
/* 基礎樣式 */
.component {
  @apply base-styles;
}

/* 響應式樣式 */
@media (max-width: 768px) {
  .component {
    @apply md-styles;
  }
}

@media (max-width: 640px) {
  .component {
    @apply sm-styles;
  }
}
```

### 2. 組件設計
```jsx
// 使用響應式類別
<div className={`
  base-classes
  sm:sm-classes
  md:md-classes
  lg:lg-classes
`}>
  {/* 內容 */}
</div>
```

### 3. 狀態管理
```jsx
// 根據設備尺寸調整狀態
const [isMobile, setIsMobile] = useState(false);

useEffect(() => {
  const checkDevice = () => {
    setIsMobile(window.innerWidth <= 768);
  };
  
  checkDevice();
  window.addEventListener('resize', checkDevice);
  
  return () => window.removeEventListener('resize', checkDevice);
}, []);
```

## 🚀 未來改進

### 1. 觸控優化
- 增加觸控手勢支援
- 優化觸控目標大小
- 改善觸控回饋

### 2. 效能優化
- 實現懶載入
- 優化圖片載入
- 減少不必要的重新渲染

### 3. 無障礙性
- 改善鍵盤導航
- 增加螢幕閱讀器支援
- 優化色彩對比度

---

**記住**：響應式設計不僅是技術實現，更是使用者體驗的優化。始終以使用者為中心，確保在所有設備上都能提供最佳的使用體驗。
