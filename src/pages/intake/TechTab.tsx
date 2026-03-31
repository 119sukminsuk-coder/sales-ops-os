import { useState } from 'react';
import DataTable, { Column } from '@/components/common/DataTable';
import StatusBadge from '@/components/common/StatusBadge';
import TeamBadge from '@/components/common/TeamBadge';
import FilterBar from '@/components/common/FilterBar';
import DetailPanel from '@/components/common/DetailPanel';
import LinkCard from '@/components/common/LinkCard';
import { techInquiries, noticeBids, getUserById } from '@/data/mock';
import { TechInquiryCase } from '@/types';

export default function TechTab() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [teamFilter, setTeamFilter] = useState('');
  const [selected, setSelected] = useState<TechInquiryCase | null>(null);

  const filtered = techInquiries.filter(c => {
    if (search && !c.apartmentName.includes(search) && !c.inquiryNo.includes(search)) return false;
    if (statusFilter && c.status !== statusFilter) return false;
    if (teamFilter && c.assignedTeam !== teamFilter) return false;
    return true;
  });

  const columns: Column<TechInquiryCase>[] = [
    { key: 'inquiryNo', label: '문의번호', width: '130px', sortable: true },
    { key: 'apartmentName', label: '단지명', render: (item) => <span className="font-medium text-gray-900">{item.apartmentName}</span> },
    { key: 'region', label: '지역', width: '60px', sortable: true },
    { key: 'workType1', label: '공종1', width: '100px' },
    { key: 'workType2', label: '공종2', width: '90px' },
    { key: 'status', label: '상태', width: '110px', render: (item) => <StatusBadge status={item.status} /> },
    { key: 'announcementCheckStatus', label: '공고확인', width: '80px', render: (item) => (
      <span className={`text-xs font-medium ${item.announcementCheckStatus === '확인완료' ? 'text-green-600' : item.announcementCheckStatus === '확인필요' ? 'text-amber-600' : 'text-gray-400'}`}>
        {item.announcementCheckStatus}
      </span>
    )},
    { key: 'assignedTeam', label: '담당팀', width: '100px', render: (item) => <TeamBadge team={item.assignedTeam} /> },
    { key: 'assigneeId', label: '담당자', width: '70px', render: (item) => <span className="text-xs">{getUserById(item.assigneeId)?.name || '-'}</span> },
    { key: 'createdAt', label: '접수일', width: '90px', sortable: true },
    { key: 'linkedNoticeId', label: '연결공고', width: '80px', render: (item) => item.linkedNoticeId ? (
      <span className="text-xs text-blue-600 font-medium">{item.linkedNoticeId}</span>
    ) : <span className="text-xs text-gray-400">-</span> },
  ];

  const statuses = [...new Set(techInquiries.map(c => c.status))];
  const teams = [...new Set(techInquiries.map(c => c.assignedTeam))];

  const linkedNotice = selected?.linkedNoticeId ? noticeBids.find(n => n.id === selected.linkedNoticeId) : null;

  return (
    <div className="space-y-3">
      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="문의번호, 단지명 검색..."
        filters={[
          { key: 'status', label: '상태', value: statusFilter, onChange: setStatusFilter, options: statuses.map(s => ({ label: s, value: s })) },
          { key: 'team', label: '담당팀', value: teamFilter, onChange: setTeamFilter, options: teams.map(t => ({ label: t, value: t })) },
        ]}
      />
      <div className="os-card">
        <DataTable columns={columns} data={filtered} onRowClick={setSelected} />
      </div>

      <DetailPanel open={!!selected} onClose={() => setSelected(null)} title={selected?.apartmentName || ''}>
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <InfoItem label="문의번호" value={selected.inquiryNo} />
              <InfoItem label="상태" value={<StatusBadge status={selected.status} size="md" />} />
              <InfoItem label="단지명" value={selected.apartmentName} />
              <InfoItem label="지역" value={selected.region} />
              <InfoItem label="주소" value={selected.address} />
              <InfoItem label="공종1" value={selected.workType1} />
              <InfoItem label="공종2" value={selected.workType2 || '-'} />
              <InfoItem label="공종3" value={selected.workType3 || '-'} />
              <InfoItem label="공고확인" value={selected.announcementCheckStatus} />
              <InfoItem label="담당팀" value={<TeamBadge team={selected.assignedTeam} />} />
              <InfoItem label="담당자" value={getUserById(selected.assigneeId)?.name || '-'} />
              <InfoItem label="접수일" value={selected.createdAt} />
            </div>
            {selected.note && (
              <div>
                <p className="text-xs text-gray-500 mb-1">메모</p>
                <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">{selected.note}</p>
              </div>
            )}
            {linkedNotice && (
              <div>
                <p className="text-xs text-gray-500 mb-2">연결된 공고문</p>
                <LinkCard
                  label={linkedNotice.apartmentName}
                  targetId={linkedNotice.noticeNo}
                  targetType="공고문"
                  targetPath="/intake/notice"
                />
              </div>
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
