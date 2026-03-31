import { useState } from 'react';
import DataTable, { Column } from '@/components/common/DataTable';
import StatusBadge from '@/components/common/StatusBadge';
import TeamBadge from '@/components/common/TeamBadge';
import FilterBar from '@/components/common/FilterBar';
import DetailPanel from '@/components/common/DetailPanel';
import { salesCases, getUserById } from '@/data/mock';
import { SalesCase } from '@/types';

export default function SalesTab() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [marketFilter, setMarketFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [selected, setSelected] = useState<SalesCase | null>(null);

  const filtered = salesCases.filter(c => {
    if (search && !c.title.includes(search) && !c.caseNo.includes(search) && !c.customerName.includes(search)) return false;
    if (statusFilter && c.status !== statusFilter) return false;
    if (marketFilter && c.marketType !== marketFilter) return false;
    if (priorityFilter && c.priority !== priorityFilter) return false;
    return true;
  });

  const columns: Column<SalesCase>[] = [
    { key: 'caseNo', label: '건번호', width: '120px', sortable: true },
    { key: 'title', label: '제목', render: (item) => <span className="font-medium text-gray-900">{item.title}</span> },
    { key: 'customerName', label: '고객사', width: '130px', sortable: true },
    { key: 'sourceType', label: '유형', width: '90px', render: (item) => (
      <span className="text-xs">{item.sourceType === 'inbound' ? '인바운드' : item.sourceType === 'outbound' ? '아웃바운드' : '영업보고'}</span>
    )},
    { key: 'marketType', label: '시장', width: '60px' },
    { key: 'region', label: '지역', width: '60px', sortable: true },
    { key: 'status', label: '상태', width: '100px', render: (item) => <StatusBadge status={item.status} /> },
    { key: 'priority', label: '우선순위', width: '80px', render: (item) => <StatusBadge status={item.priority} type="priority" /> },
    { key: 'assignedTeam', label: '담당팀', width: '100px', render: (item) => <TeamBadge team={item.assignedTeam} /> },
    { key: 'assigneeId', label: '담당자', width: '80px', render: (item) => <span className="text-xs">{getUserById(item.assigneeId)?.name || '-'}</span> },
    { key: 'createdAt', label: '접수일', width: '90px', sortable: true },
  ];

  const statuses = [...new Set(salesCases.map(c => c.status))];

  return (
    <div className="space-y-3">
      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="건번호, 제목, 고객사 검색..."
        filters={[
          { key: 'status', label: '상태', value: statusFilter, onChange: setStatusFilter, options: statuses.map(s => ({ label: s, value: s })) },
          { key: 'market', label: '시장', value: marketFilter, onChange: setMarketFilter, options: [{ label: 'B2B', value: 'B2B' }, { label: 'B2C', value: 'B2C' }] },
          { key: 'priority', label: '우선순위', value: priorityFilter, onChange: setPriorityFilter, options: [{ label: '높음', value: 'high' }, { label: '중간', value: 'medium' }, { label: '낮음', value: 'low' }] },
        ]}
      />
      <div className="os-card">
        <DataTable columns={columns} data={filtered} onRowClick={setSelected} />
      </div>

      <DetailPanel
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title || ''}
        subtitle={selected ? `${selected.caseNo} · ${selected.customerName}` : ''}
        steps={selected ? [
          { label: '접수', status: ['신규접수','분류중'].includes(selected.status) ? 'current' as const : 'done' as const },
          { label: '배정/응답', status: ['배정완료','응답중'].includes(selected.status) ? 'current' as const : ['견적/지원중','후속대기','종료'].includes(selected.status) ? 'done' as const : 'pending' as const },
          { label: '견적/지원', status: selected.status === '견적/지원중' ? 'current' as const : ['후속대기','종료'].includes(selected.status) ? 'done' as const : 'pending' as const },
          { label: '후속/전환', status: ['후속대기'].includes(selected.status) ? 'current' as const : selected.status === '종료' ? 'done' as const : 'pending' as const },
          { label: '종료', status: selected.status === '종료' ? 'done' as const : 'pending' as const },
        ] : undefined}
      >
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <InfoItem label="건번호" value={selected.caseNo} />
              <InfoItem label="상태" value={<StatusBadge status={selected.status} size="md" />} />
              <InfoItem label="고객사" value={selected.customerName} />
              <InfoItem label="시장" value={selected.marketType} />
              <InfoItem label="유형" value={selected.sourceType === 'inbound' ? '인바운드' : selected.sourceType === 'outbound' ? '아웃바운드' : '영업보고'} />
              <InfoItem label="우선순위" value={<StatusBadge status={selected.priority} type="priority" size="md" />} />
              <InfoItem label="지역" value={selected.region} />
              <InfoItem label="채널" value={selected.channel} />
              <InfoItem label="담당팀" value={<TeamBadge team={selected.assignedTeam} />} />
              <InfoItem label="담당자" value={getUserById(selected.assigneeId)?.name || '-'} />
              <InfoItem label="접수일" value={selected.createdAt} />
              <InfoItem label="마감일" value={selected.dueAt} />
            </div>
            {/* Next Action CTA */}
            <div className="rounded-xl p-3" style={{ background: '#eef2ff', border: '1.5px solid #c7d2fe' }}>
              <p className="text-[10px] font-bold mb-1" style={{ color: '#6366f1' }}>👉 다음 조치 (Next Action)</p>
              <p className="text-[13px] font-bold" style={{ color: '#1e293b' }}>{selected.nextAction}</p>
              <button className="mt-2 px-4 py-1.5 rounded-lg text-[11px] font-bold text-white transition-all hover:shadow-md"
                style={{ background: '#4f46e5' }}>
                다음 단계로 전환 →
              </button>
            </div>
            <div>
              <p className="text-[11px] font-semibold mb-1" style={{ color: '#64748b' }}>요약</p>
              <p className="text-[12px]" style={{ color: '#334155' }}>{selected.summary}</p>
            </div>
            <div className="flex flex-wrap gap-1">
              {selected.tags.map(tag => (
                <span key={tag} className="text-[10px] font-medium px-2 py-0.5 rounded-md" style={{ background: '#f1f5f9', color: '#64748b' }}>{tag}</span>
              ))}
            </div>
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
