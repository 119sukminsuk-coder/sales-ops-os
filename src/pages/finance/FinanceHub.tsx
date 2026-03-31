import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TabBar from '@/components/common/TabBar';
import KpiCard from '@/components/common/KpiCard';
import StatusBadge from '@/components/common/StatusBadge';
import DataTable, { Column } from '@/components/common/DataTable';
import { settlements, projects } from '@/data/mock';
import { SettlementAR } from '@/types';
import { FileText, Receipt, CreditCard, TriangleAlert } from 'lucide-react';

export default function FinanceHub() {
  const params = useParams();
  const navigate = useNavigate();
  const subPath = params['*'] || '';

  const tabMap: Record<string, string> = {
    '': 'contract', 'settlement': 'settlement', 'ar': 'ar', 'risk': 'risk',
  };
  const activeTab = tabMap[subPath] || 'contract';

  const totalReceivable = settlements.reduce((sum, s) => sum + s.receivableAmount, 0);
  const overdueItems = settlements.filter(s => s.overdueDays > 0);
  const highRisk = settlements.filter(s => s.riskLevel === 'high');

  const tabs = [
    { id: 'contract', label: '계약', count: settlements.filter(s => s.contractStatus === '계약완료').length },
    { id: 'settlement', label: '정산', count: settlements.filter(s => ['청구예정', '청구완료', '입금대기'].includes(s.settlementStatus)).length },
    { id: 'ar', label: '미수금', count: settlements.filter(s => ['미수금', '장기연체'].includes(s.settlementStatus)).length },
    { id: 'risk', label: '리스크 현황', count: highRisk.length },
  ];

  const handleTabChange = (tabId: string) => {
    const pathMap: Record<string, string> = {
      'contract': '/finance', 'settlement': '/finance/settlement', 'ar': '/finance/ar', 'risk': '/finance/risk',
    };
    navigate(pathMap[tabId] || '/finance');
  };

  const getFilteredData = () => {
    switch (activeTab) {
      case 'settlement': return settlements.filter(s => ['청구예정', '청구완료', '입금대기'].includes(s.settlementStatus));
      case 'ar': return settlements.filter(s => ['미수금', '장기연체'].includes(s.settlementStatus));
      case 'risk': return settlements.filter(s => s.riskLevel === 'high');
      default: return settlements;
    }
  };

  const columns: Column<SettlementAR>[] = [
    { key: 'id', label: 'ID', width: '70px' },
    { key: 'projectId', label: '현장', render: (item) => {
      const p = projects.find(p => p.id === item.projectId);
      return <span className="font-medium text-gray-900">{p?.apartmentName || item.projectId}</span>;
    }},
    { key: 'contractStatus', label: '계약', width: '80px', render: (item) => <StatusBadge status={item.contractStatus} /> },
    { key: 'settlementStatus', label: '정산상태', width: '90px', render: (item) => <StatusBadge status={item.settlementStatus} /> },
    { key: 'receivableAmount', label: '미수금액', width: '100px', render: (item) => (
      <span className={`text-sm font-bold ${item.receivableAmount > 0 ? 'text-red-600' : 'text-gray-400'}`}>
        {item.receivableAmount > 0 ? `${(item.receivableAmount / 100000000).toFixed(1)}억` : '-'}
      </span>
    )},
    { key: 'overdueDays', label: '연체일', width: '70px', render: (item) => (
      <span className={`text-sm font-bold ${item.overdueDays > 14 ? 'text-red-600' : item.overdueDays > 0 ? 'text-amber-600' : 'text-gray-400'}`}>
        {item.overdueDays > 0 ? `${item.overdueDays}일` : '-'}
      </span>
    )},
    { key: 'riskLevel', label: '위험', width: '60px', render: (item) => <StatusBadge status={item.riskLevel} type="risk" /> },
    { key: 'expectedPaymentDate', label: '입금예정', width: '90px' },
    { key: 'note', label: '비고', render: (item) => <span className="text-xs text-gray-500">{item.note}</span> },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Finance Hub</h1>
        <p className="text-sm text-gray-500 mt-0.5">계약/정산/미수금/리스크 관리</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiCard title="총 미수금액" value={`${(totalReceivable / 100000000).toFixed(1)}억`} icon={CreditCard} color="text-red-600" />
        <KpiCard title="연체 건수" value={overdueItems.length} icon={TriangleAlert} color="text-amber-600" />
        <KpiCard title="고위험 건수" value={highRisk.length} icon={TriangleAlert} color="text-red-600" />
        <KpiCard title="계약 완료" value={settlements.filter(s => s.contractStatus === '계약완료').length} icon={FileText} color="text-blue-600" />
      </div>

      <TabBar tabs={tabs} activeTab={activeTab} onChange={handleTabChange} />

      <div className="os-card">
        <DataTable columns={columns} data={getFilteredData()} />
      </div>
    </div>
  );
}
