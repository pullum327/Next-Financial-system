'use client';

import { useState } from 'react';
import Navigation from '../components/Navigation';

export default function StylesPage() {
  const [selectedTheme, setSelectedTheme] = useState('light');

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* 頁面標題 */}
      <div className="bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold gradient-text mb-3">樣式主題展示</h1>
          <p className="text-lg text-gray-600">展示合約管理系統的現代化設計元素</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 主題切換 */}
        <div className="mb-8">
          <div className="flex space-x-4">
            <button
              onClick={() => setSelectedTheme('light')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                selectedTheme === 'light' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              淺色主題
            </button>
            <button
              onClick={() => setSelectedTheme('dark')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                selectedTheme === 'dark' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              深色主題
            </button>
          </div>
        </div>

        {/* 按鈕樣式展示 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">按鈕樣式</h3>
            <div className="space-y-4">
              <button className="btn-primary">主要按鈕</button>
              <button className="btn-secondary">次要按鈕</button>
              <button className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:from-green-600 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                成功按鈕
              </button>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">狀態標籤</h3>
            <div className="space-y-3">
              <span className="status-badge status-active">進行中</span>
              <span className="status-badge status-completed">已完成</span>
              <span className="status-badge status-pending">待處理</span>
              <span className="status-badge status-in-progress">進行中</span>
              <span className="status-badge status-cancelled">已取消</span>
            </div>
          </div>
        </div>

        {/* 卡片樣式展示 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="stat-card">
            <div className="text-center">
              <div className="stat-icon mx-auto mb-4">
                <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl font-bold">📊</span>
                </div>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">統計卡片</h4>
              <p className="text-3xl font-bold text-blue-600">1,234</p>
              <p className="text-sm text-gray-600">總合約數</p>
            </div>
          </div>

          <div className="chart-container">
            <div className="text-center">
              <div className="h-12 w-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl font-bold">📈</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">圖表容器</h4>
              <p className="text-3xl font-bold text-green-600">89%</p>
              <p className="text-sm text-gray-600">完成率</p>
            </div>
          </div>

          <div className="card p-6">
            <div className="text-center">
              <div className="h-12 w-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl font-bold">🎨</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">通用卡片</h4>
              <p className="text-3xl font-bold text-purple-600">$50K</p>
              <p className="text-sm text-gray-600">合約金額</p>
            </div>
          </div>
        </div>

        {/* 表格樣式展示 */}
        <div className="table-container mb-8">
          <div className="table-header">
            <h3 className="text-xl font-semibold text-gray-900">表格樣式展示</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    項目
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    狀態
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    進度
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr className="table-row">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    專案規劃
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="status-badge status-completed">已完成</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    100%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button className="btn-secondary">查看</button>
                  </td>
                </tr>
                <tr className="table-row">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    系統開發
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="status-badge status-in-progress">進行中</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    75%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button className="btn-secondary">查看</button>
                  </td>
                </tr>
                <tr className="table-row">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    測試部署
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="status-badge status-pending">待開始</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    0%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button className="btn-secondary">查看</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 動畫效果展示 */}
        <div className="card p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">動畫效果</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.1s'}}>
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">1</p>
                <p className="text-sm text-gray-600">延遲 0.1s</p>
              </div>
            </div>
            <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">2</p>
                <p className="text-sm text-gray-600">延遲 0.2s</p>
              </div>
            </div>
            <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.3s'}}>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">3</p>
                <p className="text-sm text-gray-600">延遲 0.3s</p>
              </div>
            </div>
            <div className="stat-card animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <div className="text-center">
                <p className="text-2xl font-bold text-orange-600">4</p>
                <p className="text-sm text-gray-600">延遲 0.4s</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
