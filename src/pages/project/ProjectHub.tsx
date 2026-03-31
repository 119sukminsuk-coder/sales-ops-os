import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TabBar from '@/components/common/TabBar';
import StatusBadge from '@/components/common/StatusBadge';
import TeamBadge from '@/components/common/TeamBadge';
import FilterBar from '@/components/common/FilterBar';
import DataTable, { Column } from '@/components/common/DataTable';
import DetailPanel from '@/components/common/DetailPanel';
import LinkCard from '@/components/common/LinkCard';
import { projects, workPackages, inspections, settlements, getUserById } from '@/data/mock';
import { ProjectSite } from '@/types';

export default function ProjectHub() {
  const params = useParams();
  const navigate = useNavigate();
  const subPath = params['*'] || '';
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<ProjectSite | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');

  const tabMap: Record<string, string> = {
    '': 'all', 'prep': 'prep', 'active': 'active', 'delayed': 'delayed',
    'inspect': 'inspect', 'settle': 'settle', 'aftercare-wait': 'aftercare-wait',
  };
  const activeTab = tabMap[subPath] || 'all';

  const filterByTab = (p: ProjectSite) => {
    switch (activeTab) {
      case 'prep': return ['현장생성대기', '착공준비'].includes(p.projectStatus);
      case 'active': return ['진행중', '일정확정'].includes(p.projectStatus);
      case 'delayed': return p.projectStatus === '지연관리';
      case 'inspect': return true;
      case 'settle': return ['종료확인', '정산대기'].includes(p.projectStatus);
      case 'aftercare-wait': return p.projectStatus === '사후관리대상';
      default: return true;
    }
  };

  const filtered = projects.filter(p => {
    if (!filterByTab(p)) return false;
    if (search && !p.apartmentName.includes(search) && !p.projectNo.includes(search)) return false;
    return true;
  });

  const tabs = [
    { id: 'all', label: '전체 현장', count: projects.length },
    { id: 'prep', label: '착공 준비', count: projects.filter(p => ['현장생성대기', '착공준비'].includes(p.projectStatus)).length },
    { id: 'active', label: '진행 중', count: projects.filter(p => ['진행중', '일정확정'].includes(p.projectStatus)).length },
    { id: 'delayed', label: '지연 현장', count: projects.filter(p => p.projectStatus === '지연관리').length },
    { id: 'inspect', label: '감리/점검', count: inspections.filter(i => ['예정', '진행중'].includes(i.status)).length },
    { id: 'settle', label: '종료/정산 대기', count: projects.filter(p => ['종료확인', '정산대기'].includes(p.projectStatus)).length },
    { id: 'aftercare-wait', label: '사후관리 전환 대기', count: projects.filter(p => p.projectStatus === '사후관리대상').length },
  ];

  const handleTabChange = (tabId: string) => {
    const pathMap: Record<string, string> = {
      'all': '/project', 'prep': '/project/prep', 'active': '/project/active',
      'delayed': '/project/delayed', 'inspect': '/project/inspect',
      'settle': '/project/settle', 'aftercare-wait': '/project/aftercare-wait',
    };
    navigate(pathMap[tabId] || '/project');
  };

  const selectedWps = selected ? workPackages.filter(wp => wp.projectId === selected.id) : [];
  const selectedInsp = selected ? inspections.filter(i => i.projectId === selected.id) : [];
  const selectedSettlement = selected ? settlements.find(s => s.projectId === selected.id) : null;

  // Inspection view
  if (activeTab === 'inspect') {
    return <InspectionView />;
  }

  const columns: Column<ProjectSite>[] = [
    { key: 'projectNo', label: '현장번호', width: '120px', sortable: true },
    { key: 'apartmentName', label: '현장명', render: (item) => <span className="font-medium text-gray-900">{item.apartmentName}</span> },
    { key: 'region', label: '지역', width: '60px' },
    { key: 'marketType', label: '시장', width: '50px' },
    { key: 'projectStatus', label: '상태', width: '110px', render: (item) => <StatusBadge status={item.projectStatus} /> },
    { key: 'riskLevel', label: '위험', width: '70px', render: (item) => <StatusBadge status={item.riskLevel} type="risk" /> },
    { key: 'pmTeam', label: 'PM팀', width: '100px', render: (item) => <TeamBadge team={item.pmTeam} /> },
    { key: 'leadManagerId', label: '책임자', width: '70px', render: (item) => <span className="text-xs">{getUserById(item.leadManagerId)?.name || '-'}</span> },
    { key: 'startDate', label: '착공일', width: '90px' },
    { key: 'expectedEndDate', label: '예정완료', width: '90px' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Project Hub</h1>
          <p className="text-sm text-gray-500 mt-0.5">입찰/수주 이후 현장 운영 관리</p>
        </div>
        <div className="flex gap-1">
          <button onClick={() => setViewMode('table')} className={`px-3 py-1 text-xs rounded ${viewMode === 'table' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>테이블</button>
          <button onClick={() => setViewMode('card')} className={`px-3 py-1 text-xs rounded ${viewMode === 'card' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>카드</button>
        </div>
      </div>
      <TabBar tabs={tabs} activeTab={activeTab} onChange={handleTabChange} />
      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="현장번호, 현장명 검색..."
        filters={[]}
      />

      {viewMode === 'card' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map(p => (
            <div key={p.id} onClick={() => setSelected(p)} className="os-card p-4 hover:shadow-md cursor-pointer transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900 text-sm">{p.apartmentName}</h3>
                <StatusBadge status={p.projectStatus} />
              </div>
              <div className="space-y-1 text-xs text-gray-500">
                <p>{p.projectNo} · {p.region} · {p.marketType}</p>
                <p>PM: <TeamBadge team={p.pmTeam} /> {getUserById(p.leadManagerId)?.name || '-'}</p>
                <p>{p.startDate} ~ {p.expectedEndDate}</p>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <StatusBadge status={p.riskLevel} type="risk" />
                <span className="text-xs text-gray-400">WP {workPackages.filter(wp => wp.projectId === p.id).length}건</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="os-card">
          <DataTable columns={columns} data={filtered} onRowClick={setSelected} />
        </div>
      )}

      <DetailPanel open={!!selected} onClose={() => setSelected(null)} title={selected?.apartmentName || ''}>
        {selected && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <InfoItem label="현장번호" value={selected.projectNo} />
              <InfoItem label="상태" value={<StatusBadge status={selected.projectStatus} size="md" />} />
              <InfoItem label="지역" value={selected.region} />
              <InfoItem label="시장" value={selected.marketType} />
              <InfoItem label="주소" value={selected.address} />
              <InfoItem label="위험등급" value={<StatusBadge status={selected.riskLevel} type="risk" size="md" />} />
              <InfoItem label="PM팀" value={<TeamBadge team={selected.pmTeam} />} />
              <InfoItem label="책임자" value={getUserById(selected.leadManagerId)?.name || '-'} />
              <InfoItem label="착공일" value={selected.startDate || '-'} />
              <InfoItem label="예정완료" value={selected.expectedEndDate || '-'} />
            </div>
            {selected.memo && (
              <div>
                <p className="text-xs text-gray-500 mb-1">메모</p>
                <p className="text-sm bg-gray-50 p-2 rounded text-gray-700">{selected.memo}</p>
              </div>
            )}

            {/* Work Packages */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Work Packages ({selectedWps.length})</h4>
              <div className="space-y-2">
                {selectedWps.map(wp => (
                  <div key={wp.id} className="border border-gray-200 rounded p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{wp.packageName}</p>
                        <p className="text-xs text-gray-500">{wp.workCategory} · {wp.operationMode} · {wp.scope}</p>
                      </div>
                      <div className="flex gap-1">
                        <StatusBadge status={wp.status} />
                        <StatusBadge status={wp.riskLevel} type="risk" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
                      <TeamBadge team={wp.ownerTeam} />
                      <span>{wp.startDate} ~ {wp.endDate}</span>
                    </div>
                    {wp.note && <p className="text-xs text-gray-600 mt-1 bg-gray-50 p-1 rounded">{wp.note}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Inspections */}
            {selectedInsp.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">감리/점검 ({selectedInsp.length})</h4>
                <div className="space-y-2">
                  {selectedInsp.map(ins => (
                    <div key={ins.id} className="border border-gray-200 rounded p-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{ins.inspectionType} ({ins.inspectionStage})</p>
                          <p className="text-xs text-gray-500">{ins.plannedDate} · <TeamBadge team={ins.assignedTeam} /></p>
                        </div>
                        <StatusBadge status={ins.status} />
                      </div>
                      {ins.resultSummary && <p className="text-xs mt-1 text-gray-600">{ins.resultSummary}</p>}
                      {ins.issueFlag && <p className="text-xs mt-1 text-red-600 font-medium">이슈 발견</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settlement */}
            {selectedSettlement && (
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-2">정산/미수금</h4>
                <div className="border border-gray-200 rounded p-3">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={selectedSettlement.settlementStatus} />
                    {selectedSettlement.receivableAmount > 0 && (
                      <span className="text-sm font-bold text-red-600">{(selectedSettlement.receivableAmount / 100000000).toFixed(1)}억</span>
                    )}
                    {selectedSettlement.overdueDays > 0 && (
                      <span className="text-xs text-red-600">연체 {selectedSettlement.overdueDays}일</span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {selected.sourceNoticeId && (
              <LinkCard label="원공고문" targetId={selected.sourceNoticeId} targetType="공고문" targetPath="/intake/notice" />
            )}
          </div>
        )}
      </DetailPanel>
    </div>
  );
}

function InspectionView() {
  const activeInspections = inspections.filter(i => ['예정', '진행중', '이슈발견', '후속필요'].includes(i.status));

  const columns: Column<typeof inspections[0]>[] = [
    { key: 'id', label: 'ID', width: '80px' },
    { key: 'projectId', label: '현장', width: '80px', render: (item) => {
      const p = projects.find(p => p.id === item.projectId);
      return <span className="text-xs font-medium text-blue-600">{p?.apartmentName || item.projectId}</span>;
    }},
    { key: 'inspectionType', label: '점검유형', width: '100px' },
    { key: 'inspectionStage', label: '단계', width: '70px' },
    { key: 'status', label: '상태', width: '90px', render: (item) => <StatusBadge status={item.status} /> },
    { key: 'assignedTeam', label: '담당팀', width: '110px', render: (item) => <TeamBadge team={item.assignedTeam} /> },
    { key: 'assigneeId', label: '담당자', width: '70px', render: (item) => <span className="text-xs">{getUserById(item.assigneeId)?.name || '-'}</span> },
    { key: 'plannedDate', label: '예정일', width: '90px', sortable: true },
    { key: 'issueFlag', label: '이슈', width: '60px', render: (item) => item.issueFlag ? <span className="text-red-600 font-bold text-xs">Y</span> : <span className="text-gray-400 text-xs">-</span> },
    { key: 'resultSummary', label: '결과요약', render: (item) => <span className="text-xs">{item.resultSummary || '-'}</span> },
  ];

  return (
    <div className="space-y-3">
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
        <p className="text-sm text-purple-800">
          <span className="font-semibold">감리/점검 현황:</span> 아파트스퀘어 주도 감리·점검·검수·품질체크 ({activeInspections.length}건 진행/예정)
        </p>
      </div>
      <div className="os-card">
        <DataTable columns={columns} data={activeInspections} />
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <div className="text-sm font-medium text-gray-900 mt-0.5">{value}</div>
    </div>
  );
}
