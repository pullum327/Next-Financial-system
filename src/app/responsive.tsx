'use client';

import { useState } from 'react';
import Navigation from '../components/Navigation';
import { 
  Smartphone, 
  Tablet, 
  Monitor, 
  CheckCircle, 
  AlertCircle, 
  Info 
} from 'lucide-react';

export default function ResponsivePage() {
  const [selectedDevice, setSelectedDevice] = useState('all');

  const devices = [
    { id: 'all', name: '所有設備', icon: Monitor, description: '響應式設計展示' },
    { id: 'sm', name: '小型設備', icon: Smartphone, description: '手機 (≤640px)' },
    { id: 'md', name: '中等設備', icon: Tablet, description: '平板 (≤768px)' },
    { id: 'lg', name: '大型設備', icon: Monitor, description: '桌面 (≤1024px)' }
  ];

  const responsiveFeatures = [
    {
      title: '響應式網格系統',
      description: '使用 Tailwind CSS 的響應式網格類別',
      examples: [
        'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        'gap-4 md:gap-6 lg:gap-8',
        'p-4 md:p-6 lg:p-8'
      ],
      status: 'completed'
    },
    {
      title: '響應式文字大小',
      description: '根據設備尺寸調整文字大小',
      examples: [
        'text-sm md:text-base lg:text-lg',
        'text-2xl md:text-3xl lg:text-4xl',
        'text-xs md:text-sm'
      ],
      status: 'completed'
    },
    {
      title: '響應式間距',
      description: '根據設備尺寸調整內邊距和外邊距',
      examples: [
        'px-3 md:px-6 lg:px-8',
        'py-2 md:py-4 lg:py-6',
        'mb-4 md:mb-6 lg:mb-8'
      ],
      status: 'completed'
    },
    {
      title: '響應式表格',
      description: '在小設備上隱藏非關鍵列',
      examples: [
        'hidden sm:table-cell',
        'hidden md:table-cell',
        'hidden lg:table-cell'
      ],
      status: 'completed'
    },
    {
      title: '響應式圖表',
      description: '根據設備尺寸調整圖表高度',
      examples: [
        'h-[250px] sm:h-[300px]',
        'outerRadius={70} md:outerRadius={90}'
      ],
      status: 'completed'
    },
    {
      title: '響應式導航',
      description: '在小設備上使用漢堡選單',
      examples: [
        'hidden md:flex',
        'md:hidden',
        'h-14 md:h-16'
      ],
      status: 'completed'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'pending':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* 頁面標題 */}
      <div className="bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold gradient-text mb-2 md:mb-3">
            響應式設計測試
          </h1>
          <p className="text-base md:text-lg text-gray-600">
            測試合約管理系統在不同設備上的顯示效果
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* 設備選擇器 */}
        <div className="mb-8">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">選擇測試設備</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {devices.map((device) => (
              <button
                key={device.id}
                onClick={() => setSelectedDevice(device.id)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedDevice === device.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="text-center">
                  <device.icon className={`h-8 w-8 mx-auto mb-2 ${
                    selectedDevice === device.id ? 'text-blue-600' : 'text-gray-600'
                  }`} />
                  <h3 className="font-medium text-sm md:text-base text-gray-900 mb-1">
                    {device.name}
                  </h3>
                  <p className="text-xs text-gray-600">{device.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 響應式特性展示 */}
        <div className="mb-8">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">響應式特性</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {responsiveFeatures.map((feature, index) => (
              <div key={index} className="card p-4 md:p-6">
                <div className="flex items-start mb-3">
                  {getStatusIcon(feature.status)}
                  <div className="ml-3">
                    <h3 className="font-semibold text-gray-900 text-sm md:text-base">
                      {feature.title}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-600 mt-1">
                      {feature.description}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  {feature.examples.map((example, idx) => (
                    <div key={idx} className="bg-gray-50 p-2 rounded text-xs font-mono text-gray-700">
                      {example}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 響應式測試區域 */}
        <div className="space-y-6 md:space-y-8">
          {/* 響應式網格測試 */}
          <div className="card p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">響應式網格測試</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {[1, 2, 3, 4].map((num) => (
                <div key={num} className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 md:p-4 rounded-lg text-center">
                  <p className="text-sm md:text-base font-medium">項目 {num}</p>
                  <p className="text-xs md:text-sm opacity-90">響應式網格</p>
                </div>
              ))}
            </div>
          </div>

          {/* 響應式文字測試 */}
          <div className="card p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">響應式文字測試</h3>
            <div className="space-y-3 md:space-y-4">
              <h4 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900">
                標題文字大小測試
              </h4>
              <p className="text-sm md:text-base lg:text-lg text-gray-700">
                這是正文文字，會根據設備尺寸調整大小。在小設備上較小，在大設備上較大。
              </p>
              <p className="text-xs md:text-sm text-gray-600">
                這是小字體文字，同樣具有響應式特性。
              </p>
            </div>
          </div>

          {/* 響應式間距測試 */}
          <div className="card p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">響應式間距測試</h3>
            <div className="space-y-3 md:space-y-4">
              <div className="bg-blue-100 p-3 md:p-4 lg:p-6 rounded-lg">
                <p className="text-sm md:text-base text-blue-800">
                  這個區塊的內邊距會根據設備尺寸調整：小設備 p-3，中等設備 p-4，大設備 p-6
                </p>
              </div>
              <div className="bg-green-100 p-2 md:p-3 lg:p-4 rounded-lg">
                <p className="text-sm md:text-base text-green-800">
                  這個區塊使用較小的間距：小設備 p-2，中等設備 p-3，大設備 p-4
                </p>
              </div>
            </div>
          </div>

          {/* 響應式按鈕測試 */}
          <div className="card p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">響應式按鈕測試</h3>
            <div className="flex flex-wrap gap-3 md:gap-4">
              <button className="btn-primary">主要按鈕</button>
              <button className="btn-secondary">次要按鈕</button>
              <button className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-3 py-2 md:px-4 md:py-2 rounded-lg font-medium text-xs md:text-sm hover:from-green-600 hover:to-teal-700 transition-all duration-200">
                自定義按鈕
              </button>
            </div>
          </div>

          {/* 響應式表格測試 */}
          <div className="card p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">響應式表格測試</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 md:px-4 md:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      名稱
                    </th>
                    <th className="px-3 py-2 md:px-4 md:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                      描述
                    </th>
                    <th className="px-3 py-2 md:px-4 md:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                      狀態
                    </th>
                    <th className="px-3 py-2 md:px-4 md:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      操作
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td className="px-3 py-2 md:px-4 md:py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      測試項目 1
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">
                      這是一個測試描述
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                      進行中
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 whitespace-nowrap text-sm text-gray-500">
                      <button className="btn-secondary text-xs">查看</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 md:px-4 md:py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      測試項目 2
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 whitespace-nowrap text-sm text-gray-500 hidden sm:table-cell">
                      另一個測試描述
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 whitespace-nowrap text-sm text-gray-500 hidden md:table-cell">
                      已完成
                    </td>
                    <td className="px-3 py-2 md:px-4 md:py-3 whitespace-nowrap text-sm text-gray-500">
                      <button className="btn-secondary text-xs">查看</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 響應式提示 */}
        <div className="mt-8 p-4 md:p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start">
            <Info className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
            <div>
              <h4 className="font-medium text-blue-900 text-sm md:text-base mb-2">響應式設計提示</h4>
              <ul className="text-xs md:text-sm text-blue-800 space-y-1">
                <li>• 調整瀏覽器視窗大小來測試響應式效果</li>
                <li>• 使用瀏覽器的開發者工具切換不同設備尺寸</li>
                <li>• 注意文字大小、間距和佈局的變化</li>
                <li>• 表格列會根據設備尺寸自動隱藏</li>
                <li>• 網格系統會自動調整列數</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
