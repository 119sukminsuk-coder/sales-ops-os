import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TabBar from '@/components/common/TabBar';
import StatusBadge from '@/components/common/StatusBadge';
import TeamBadge from '@/components/common/TeamBadge';
import DataTable, { Column } from '@/components/common/DataTable';
import DetailPanel from '@/components/common/DetailPanel';
import LinkCard from '@/components/common/LinkCard';
import { aftercares, projects, inspections, getUserById } from '@/data/mock';
import { AftercareCase } from '@/types';

export default function AftercareHub() {
  const params = useParams();
  const navigate = useNavigate();
  const subPath = params['*'] || '';
  const [selected, setSelected] = useState<AftercareCase | null>(null);

  const tabMap: Record<string, string> = {
    '': 'target', 'defect': 'defect', 'history': 'history', 'crm': 'crm', 'monitor': 'monitor',
  };
  const activeTab = tabMap[subPath] || 'target';

  const tabs = [
    { id: 'target', label: '사후관리 대상', count: aftercares.length },
    { id: 'defect', label: '하자 처리', count: aftercares.filter(a => a.aftercareType === '하자보수').length },
    { id: 'history', label: '후속조치 이력', count: aftercares.length },
    { id: 'crm', label: '관리주체 CRM', count: aftercares.filter(a => a.aftercareType === '관리주체연계').length },
    { id: 'monitor', label: '운영관제', count: aftercares.filter(a => a.futureOpsOwnerTeam).length },
  ];

  const handleTabChange = (tabId: string) => {
    const pathMap: Record<string, string> = {
      'target': '/aftercare', 'defect': '/aftercare/defect', 'history': '/aftercare/history',
      'crm': '/aftercare/crm', 'monitor': '/aftercare/monitor',
    };
    navigate(pathMap[tabId] || '/aftercare');
  };

  const getFilteredData = () => {
    switch (activeTab) {
      case 'defect': return aftercares.filter(a => a.aftercareType === '하자보수');
      case 'crm': return aftercares.filter(a => a.aftercareType === '관리주체연계');
      case 'monitor': return aftercares.filter(a => a.futureOpsOwnerTeam);
      default: return aftercares;
    }
  };

  const data = getFilteredData();
  const selectedProject = selected ? projects.find(p => p.id === selected.projectId) : null;

  const columns: Column<AftercareCase>[] = [
    { key: 'id', label: 'ID', width: '70px' },
    { key: 'projectId', label: '현장', width: '120px', render: (item) => {
      const p = projects.find(p => p.id === item.projectId);
      return <span className="font-medium text-gray-900 text-xs">{p?.apartmentName || item.projectId}</span>;
    }},
    { key: 'aftercareType', label: '유형', width: '90px', render: (item) => (
      <span className="text-xs font-medium bg-purple-50 text-purple-700 px-2 py-0.5 rounded">{item.aftercareType}</span>
    )},
    { key: 'issueStatus', label: '이슈상태', width: '100px', render: (item) => <StatusBadge status={item.issueStatus} /> },
    { key: 'systemOwnerTeam', label: '시스템(체계)', width: '100px', render: (item) => <TeamBadge team={item.systemOwnerTeam} /> },
    { key: 'fieldOwnerTeam', label: '현장(실행)', width: '100px', render: (item) => <TeamBadge team={item.fieldOwnerTeam} /> },
    { key: 'futureOpsOwnerTeam', label: '운영관제', width: '100px', render: (item) => item.futureOpsOwnerTeam ? <TeamBadge team={item.futureOpsOwnerTeam} /> : <span className="text-xs text-gray-400">-</span> },
    { key: 'riskLevel', label: '위험', width: '60px', render: (item) => <StatusBadge status={item.riskLevel} type="risk" /> },
    { key: 'siteManager', label: '현장담당', width: '70px' },
    { key: 'registrationDate', label: '등록일', width: '90px', sortable: true },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Aftercare Hub</h1>
        <p className="text-sm text-gray-500 mt-0.5">사후관리 공동 운영 허브 (시스템/실행/관제)</p>
      </div>

      {/* Role Architecture */}
      <div className="os-card p-4">
        <p className="text-[11px] font-bold mb-3" style={{ color: '#64748b' }}>사후관리 역할 구조 (Aftercare는 단일 팀 전담이 아닌 공동 운영 허브)</p>
        <div className="grid grid-cols-4 gap-2.5">
          <div className="rounded-xl p-3" style={{ background: '#ecfdf5', border: '1.5px solid #a7f3d0' }}>
            <div className="flex items-center gap-1.5 mb-1.5">
              <TeamBadge team="서비스운영2" />
            </div>
            <p className="text-[11px] font-black" style={{ color: '#059669' }}>System Owner</p>
            <p className="text-[10px] mt-1" style={{ color: '#064e3b' }}>시스템 구축 / 기준 수립 / 관리체계 설계</p>
            <p className="text-[18px] font-black mt-1.5" style={{ color: '#059669' }}>{aftercares.filter(a => a.systemOwnerTeam === '서비스운영2').length}<span className="text-[11px]">건</span></p>
          </div>
          <div className="rounded-xl p-3" style={{ background: '#eff6ff', border: '1.5px solid #93c5fd' }}>
            <div className="flex items-center gap-1.5 mb-1.5">
              <TeamBadge team="서비스운영1" />
            </div>
            <p className="text-[11px] font-black" style={{ color: '#2563eb' }}>Field Execution</p>
            <p className="text-[10px] mt-1" style={{ color: '#1e3a5f' }}>현장 실무 실행 / 하자보수 / 외근지원</p>
            <p className="text-[18px] font-black mt-1.5" style={{ color: '#2563eb' }}>{aftercares.filter(a => a.fieldOwnerTeam === '서비스운영1').length}<span className="text-[11px]">건</span></p>
          </div>
          <div className="rounded-xl p-3" style={{ background: '#f5f3ff', border: '1.5px solid #c4b5fd' }}>
            <div className="flex items-center gap-1.5 mb-1.5">
              <TeamBadge team="서비스운영3" />
            </div>
            <p className="text-[11px] font-black" style={{ color: '#7c3aed' }}>Future Ops (관제)</p>
            <p className="text-[10px] mt-1" style={{ color: '#3b0764' }}>향후 운영관리 / 관제 담당 (확장 예정)</p>
            <p className="text-[18px] font-black mt-1.5" style={{ color: '#7c3aed' }}>{aftercares.filter(a => a.futureOpsOwnerTeam).length}<span className="text-[11px]">건</span></p>
          </div>
          <div className="rounded-xl p-3" style={{ background: '#fdf2f8', border: '1.5px solid #f9a8d4' }}>
            <div className="flex items-center gap-1.5 mb-1.5">
              <TeamBadge team="아파트스퀘어" />
            </div>
            <p className="text-[11px] font-black" style={{ color: '#db2777' }}>감리/점검 (별도)</p>
            <p className="text-[10px] mt-1" style={{ color: '#831843' }}>감리·검수·품질체크 — Aftercare가 아닌 Inspection 레이어</p>
            <p className="text-[18px] font-black mt-1.5" style={{ color: '#db2777' }}>{inspections.filter(i => i.assignedTeam === '아파트스퀘어').length}<span className="text-[11px]">건</span></p>
          </div>
        </div>
      </div>

      <TabBar tabs={tabs} activeTab={activeTab} onChange={handleTabChange} />

      <div className="os-card">
        <DataTable columns={columns} data={data} onRowClick={setSelected} />
      </div>

      <DetailPanel open={!!selected} onClose={() => setSelected(null)} title={`사후관리: ${selectedProject?.apartmentName || ''}`}>
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <InfoItem label="ID" value={selected.id} />
              <InfoItem label="유형" value={selected.aftercareType} />
              <InfoItem label="이슈상태" value={<StatusBadge status={selected.issueStatus} size="md" />} />
              <InfoItem label="위험등급" value={<StatusBadge status={selected.riskLevel} type="risk" size="md" />} />
              <InfoItem label="등록일" value={selected.registrationDate} />
              <InfoItem label="현장담당" value={selected.siteManager} />
            </div>

            <div>
              <p className="text-xs text-gray-500 mb-2 font-semibold">역할 구조</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 w-24">시스템(체계)</span>
                  <TeamBadge team={selected.systemOwnerTeam} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 w-24">현장(실행)</span>
                  <TeamBadge team={selected.fieldOwnerTeam} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 w-24">운영관제</span>
                  {selected.futureOpsOwnerTeam ? <TeamBadge team={selected.futureOpsOwnerTeam} /> : <span className="text-xs text-gray-400">미지정</span>}
                </div>
              </div>
            </div>

            <div>
              <InfoItem label="현재 조치 상태" value={selected.actionStatus} />
            </div>
            <div>
              <InfoItem label="최근 조치" value={selected.latestAction} />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">다음 조치</p>
              <p className="text-sm bg-blue-50 p-2 rounded text-blue-800">{selected.nextAction}</p>
            </div>
            {selected.note && (
              <div>
                <p className="text-xs text-gray-500 mb-1">메모</p>
                <p className="text-sm bg-gray-50 p-2 rounded text-gray-700">{selected.note}</p>
              </div>
            )}

            {selectedProject && (
              <LinkCard label={selectedProject.apartmentName} targetId={selectedProject.projectNo} targetType="현장" targetPath="/project" />
            )}
          </div>
        )}
      </DetailPanel>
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
