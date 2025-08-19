# 合約與付款期限管理系統

這是一個使用 Next.js 15 和 SSG (Static Site Generation) 架構建立的現代化合約管理系統，專為企業客戶設計，提供完整的合約追蹤、里程碑管理和付款進度監控功能。
<img width="1933" height="1172" alt="image" src="https://github.com/user-attachments/assets/7c2fa665-9243-4a81-b8b2-941224ee8c06" />
<img width="1935" height="1075" alt="image" src="https://github.com/user-attachments/assets/34062e09-b62f-4c70-a45e-0c2b3e9b4822" />
<img width="1901" height="845" alt="image" src="https://github.com/user-attachments/assets/e847a19b-a577-41ca-835f-7c6d1b95ca1c" />
<img width="1933" height="1164" alt="image" src="https://github.com/user-attachments/assets/0722f349-5ea2-4f2c-b13e-b6d0ae4ad30b" />

## 🚀 主要功能

### 1. 合約管理
- **客戶合約追蹤**：管理每個客戶的所有有效合約
- **合約生命週期**：從開始到結束的完整追蹤
- **合約狀態管理**：進行中、已完成、已取消等狀態

### 2. 付款條件管理
- **靈活付款條件**：支援多種付款模式
  - 預付款模式（如：預付 50%，完成後付款 50%）
  - 里程碑付款模式（如：第一階段完成後付款 30%，專案啟用後付款 70%）
- **付款進度追蹤**：即時監控付款狀態和進度
- **目標日期管理**：每個付款條件都有明確的目標日期

### 3. 里程碑追蹤
- **專案里程碑**：定義和管理專案關鍵節點
- **進度狀態**：待開始、進行中、已完成等狀態追蹤
- **截止日期管理**：確保專案按時完成

### 4. 視覺化分析
- **圓餅圖展示**：
  - 付款進度概覽：已完成付款 vs 待付款
  - 合約價值分布：各客戶合約金額占比
- **統計儀表板**：關鍵指標一目了然
- **響應式設計**：支援各種設備和螢幕尺寸

## 🛠️ 技術架構

### 前端技術
- **Next.js 15**：最新的 React 框架，支援 App Router
- **TypeScript**：型別安全的 JavaScript 開發
- **Tailwind CSS**：實用優先的 CSS 框架
- **Recharts**：專業的 React 圖表庫
- **Lucide React**：現代化的圖示庫

### 資料結構
```typescript
interface Contract {
  id: string;
  clientName: string;
  contractNumber: string;
  startDate: string;
  endDate: string;
  totalValue: number;
  currency: string;
  status: 'active' | 'completed' | 'cancelled';
  paymentTerms: PaymentTerm[];
  milestones: Milestone[];
  description: string;
  createdAt: string;
  updatedAt: string;
}
```

## 📊 系統特色

### 1. 直觀的使用者介面
- 清晰的導航結構
- 現代化的設計風格
- 響應式佈局設計

### 2. 強大的資料視覺化
- 互動式圓餅圖
- 即時資料更新
- 自定義顏色主題

### 3. 完整的合約資訊
- 詳細的合約詳情頁面
- 付款條件和里程碑列表
- 狀態標籤和進度指示器

### 4. 多語言支援
- 繁體中文介面
- 本地化的日期和貨幣格式
- 符合台灣企業使用習慣

## 🚀 快速開始

### 安裝依賴
```bash
npm install
```

### 開發模式
```bash
npm run dev
```

### 建置生產版本
```bash
npm run build
npm start
```

## 📱 使用說明

### 1. 查看合約概覽
- 首頁顯示所有合約的統計資訊
- 包含總合約數、活躍合約、合約總值等關鍵指標

### 2. 分析付款進度
- 使用圓餅圖查看已完成和待付款的分布
- 即時了解現金流狀況

### 3. 合約詳情管理
- 點擊「查看詳情」按鈕查看完整合約資訊
- 包含付款條件、里程碑和基本資訊

### 4. 資料篩選和搜尋
- 支援按狀態、客戶等條件篩選
- 快速找到需要的合約資訊

## 🔧 自定義配置

### 修改顏色主題
在 `src/app/page.tsx` 中修改 `COLORS` 陣列：
```typescript
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];
```

### 新增合約狀態
在 `src/types/contract.ts` 中擴展狀態類型：
```typescript
status: 'active' | 'completed' | 'cancelled' | 'on-hold';
```

### 自定義付款條件
支援靈活的付款條件配置，可以根據業務需求調整。

## 📈 未來擴展

### 計劃中的功能
- 合約模板管理
- 自動化提醒系統
- 報表匯出功能
- 多使用者權限管理
- 整合會計系統

### API 整合
- RESTful API 設計
- 資料庫整合
- 第三方服務整合

## 🤝 貢獻指南

歡迎提交 Issue 和 Pull Request 來改善這個系統。

## 📄 授權

本專案採用 MIT 授權條款。

---

**合約與付款期限管理系統** - 讓企業合約管理更簡單、更有效率！
