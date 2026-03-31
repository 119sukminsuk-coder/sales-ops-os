import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TabBar from '@/components/common/TabBar';
import StatusBadge from '@/components/common/StatusBadge';
import DataTable, { Column } from '@/components/common/DataTable';
import KpiCard from '@/components/common/KpiCard';
import { noticeBids, projects } from '@/data/mock';
import { NoticeBidCase } from '@/types';
import { Target, CalendarCheck, Trophy, ArrowRightLeft } from 'lucide-react';

export default function OpportunityHub() {
  const params = useParams();
  const navigate = useNavigate();
  const subPath = params['*'] || '';

  const tabMap: Record<string, string> = {
    '': 'status', 'schedule': 'schedule', 'result': 'result', 'convert': 'convert',
  };
  const activeTab = tabMap[subPath] || 'status';

  const active = noticeBids.filter(c => !['낙찰','유찰','공고취소','타공법낙찰'].includes(c.noticeStatus));
  const scheduleItems = noticeBids.filter(c => ['현설예정', '현설완료', '개찰예정'].includes(c.noticeStatus));
  const resultItems = noticeBids.filter(c => ['낙찰', '유찰', '타공법낙찰', '공고취소'].includes(c.noticeStatus));
  const convertWait = noticeBids.filter(c => c.noticeStatus === '낙찰' && !c.linkedProjectId);

  const tabs = [
    { id: 'status', label: '기회 현황', count: active.length },
    { id: 'schedule', label: '현설/개찰 일정', count: scheduleItems.length },
    { id: 'result', label: '낙찰/유찰/취소', count: resultItems.length },
    { id: 'convert', label: '현장 전환 대기', count: convertWait.length },
  ];

  const handleTabChange = (tabId: string) => {
    const pathMap: Record<string, string> = {
      'status': '/opportunity', 'schedule': '/opportunity/schedule',
      'result': '/opportunity/result', 'convert': '/opportunity/convert',
    };
    navigate(pathMap[tabId] || '/opportunity');
  };

  const getData = () => {
    switch (activeTab) {
      case 'schedule': return scheduleItems;
      case 'result': return resultItems;
      case 'convert': return convertWait;
      default: return active;
    }
  };

  const totalExpectedRevenue = active.reduce((s, c) => s + c.expectedRevenue, 0);
  const wonRevenue = noticeBids.filter(c => c.noticeStatus === '낙찰').reduce((s, c) => s + c.bidAmount, 0);

  const columns: Column<NoticeBidCase>[] = [
    { key: 'noticeNo', label: '공고번호', width: '120px' },
    { key: 'apartmentName', label: '단지명', render: (item) => <span className="font-medium text-gray-900">{item.apartmentName}</span> },
    { key: 'projectType', label: '공종', width: '90px' },
    { key: 'region', label: '지역', width: '60px' },
    { key: 'noticeStatus', label: '공고상태', width: '100px', render: (item) => <StatusBadge status={item.noticeStatus} /> },
    { key: 'bidStatus', label: '입찰상태', width: '90px', render: (item) => <StatusBadge status={item.bidStatus} /> },
    { key: 'expectedRevenue', label: '예상매출', width: '90px', render: (item) => (
      <span className="text-xs font-medium">{item.expectedRevenue > 0 ? `${(item.expectedRevenue / 100000000).toFixed(1)}억` : '-'}</span>
    )},
    { key: 'briefingDate', label: '현설일', width: '90px' },
    { key: 'bidDate', label: '개찰일', width: '90px' },
    { key: 'winnerCompany', label: '낙찰사', width: '90px', render: (item) => <span className="text-xs">{item.winnerCompany || '-'}</span> },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Opportunity Hub</h1>
        <p className="text-sm text-gray-500 mt-0.5">기회 관리 및 입찰/낙찰/현장 전환</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiCard title="진행중 기회" value={active.length} icon={Target} color="text-violet-600" />
        <KpiCard title="예상 파이프라인" value={`${(totalExpectedRevenue / 100000000).toFixed(0)}억`} icon={Target} color="text-blue-600" />
        <KpiCard title="수주 확정" value={`${(wonRevenue / 100000000).toFixed(0)}억`} icon={Trophy} color="text-emerald-600" />
        <KpiCard title="현장 전환 대기" value={convertWait.length} icon={ArrowRightLeft} color="text-amber-600" />
      </div>

      <TabBar tabs={tabs} activeTab={activeTab} onChange={handleTabChange} />

      <div className="os-card">
        <DataTable columns={columns} data={getData()} />
      </div>
    </div>
  );
}
