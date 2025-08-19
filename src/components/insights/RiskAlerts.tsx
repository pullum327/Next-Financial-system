'use client';

import { AlertTriangle, Clock, DollarSign, TrendingDown, Calendar } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { useLanguage } from '../../contexts/LanguageContext';

interface RiskItem {
  id: string;
  contractId: string;
  contractNumber: string;
  clientName: string;
  expectedAmount: number;
  currency: string;
  expectedDate: string;
  paymentTermDescription: string;
  milestoneName?: string; // 使 milestoneName 可選
  daysUntilDue: number;
  priority: string;
  riskLevel: string;
}

interface RiskAlertsProps {
  riskItems: RiskItem[];
}

export default function RiskAlerts({ riskItems }: RiskAlertsProps) {
  const { t } = useLanguage();
  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRiskLevelIcon = (level: string) => {
    switch (level) {
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case 'medium':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'low':
        return <TrendingDown className="h-5 w-5 text-orange-600" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (riskItems.length === 0) {
    return (
      <div className="mb-8">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">
          {t('insights.riskAlerts')}
        </h2>
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Calendar className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-medium text-green-800">{t('insights.goodStatus')}</h3>
              <p className="text-green-700">
                {t('insights.noRiskItems')}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">
        {t('insights.riskAlerts')}
      </h2>

      {/* 風險概覽 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertTriangle className="h-6 w-6 text-red-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-red-800">{t('insights.highRiskItems')}</p>
              <p className="text-2xl font-bold text-red-900">
                {riskItems.filter(item => item.riskLevel === 'high').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center">
            <Clock className="h-6 w-6 text-yellow-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-yellow-800">{t('insights.mediumRiskItems')}</p>
              <p className="text-2xl font-bold text-yellow-900">
                {riskItems.filter(item => item.riskLevel === 'medium').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center">
            <TrendingDown className="h-6 w-6 text-orange-600 mr-3" />
            <div>
              <p className="text-sm font-medium text-orange-800">{t('insights.lowRiskItems')}</p>
              <p className="text-2xl font-bold text-orange-900">
                {riskItems.filter(item => item.riskLevel === 'low').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 風險項目列表 */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            {t('insights.itemsNeedingFollowUp')} ({riskItems.length})
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            {t('insights.followUpDescription')}
          </p>
        </div>

        <div className="divide-y divide-gray-200">
          {riskItems.map((item) => (
            <div key={item.id} className="p-6 hover:bg-gray-50 transition-colors duration-150">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRiskLevelColor(item.riskLevel)}`}>
                      {getRiskLevelIcon(item.riskLevel)}
                      <span className="ml-1">
                        {item.riskLevel === 'high' ? t('insights.highRisk') : 
                         item.riskLevel === 'medium' ? t('insights.mediumRisk') : t('insights.lowRisk')}
                      </span>
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(item.priority)}`}>
                      {item.priority === 'high' ? t('insights.highPriority') : 
                       item.priority === 'medium' ? t('insights.mediumPriority') : t('insights.lowPriority')}
                    </span>
                  </div>

                  <h4 className="text-lg font-medium text-gray-900 mb-1">
                    {item.clientName}
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">
                    {item.contractNumber} • {item.milestoneName || t('insights.noMilestoneSpecified')}
                  </p>
                  <p className="text-sm text-gray-700 mb-3">
                    {item.paymentTermDescription}
                  </p>

                  <div className="flex items-center space-x-6 text-sm">
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-gray-900 font-medium">
                        {formatCurrency(item.expectedAmount, item.currency)}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-gray-900">
                        {formatDate(item.expectedDate)}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-gray-400 mr-1" />
                      <span className={`font-medium ${
                        item.daysUntilDue <= 7 ? 'text-red-600' :
                        item.daysUntilDue <= 14 ? 'text-yellow-600' : 'text-orange-600'
                      }`}>
                        {item.daysUntilDue} {t('insights.daysUntilDue')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 建議行動 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
          </div>
          <div className="ml-3">
            <h4 className="text-sm font-medium text-blue-900 mb-2">{t('insights.recommendedActions')}</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• {t('insights.action1')}</li>
              <li>• {t('insights.action2')}</li>
              <li>• {t('insights.action3')}</li>
              <li>• {t('insights.action4')}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
