import { useState } from 'react';
import DataTable, { Column } from '@/components/common/DataTable';
import StatusBadge from '@/components/common/StatusBadge';
import FilterBar from '@/components/common/FilterBar';
import DetailPanel from '@/components/common/DetailPanel';
import LinkCard from '@/components/common/LinkCard';
import { noticeBids, techInquiries, projects } from '@/data/mock';
import { NoticeBidCase } from '@/types';

export default function NoticeTab() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [bidFilter, setBidFilter] = useState('');
  const [selected, setSelected] = useState<NoticeBidCase | null>(null);

  const filtered = noticeBids.filter(c => {
    if (search && !c.apartmentName.includes(search) && !c.noticeNo.includes(search)) return false;
    if (statusFilter && c.noticeStatus !== statusFilter) return false;
    if (bidFilter && c.bidStatus !== bidFilter) return false;
    return true;
  });

  const columns: Column<NoticeBidCase>[] = [
    { key: 'noticeNo', label: '공고번호', width: '120px', sortable: true },
    { key: 'apartmentName', label: '단지명', render: (item) => <span className="font-medium text-gray-900">{item.apartmentName}</span> },
    { key: 'projectType', label: '공종', width: '90px' },
    { key: 'region', label: '지역', width: '60px' },
    { key: 'noticeStatus', label: '공고상태', width: '100px', render: (item) => <StatusBadge status={item.noticeStatus} /> },
    { key: 'bidStatus', label: '입찰상태', width: '90px', render: (item) => <StatusBadge status={item.bidStatus} /> },
    { key: 'expectedRevenue', label: '예상매출', width: '100px', render: (item) => (
      <span className="text-xs font-medium">{item.expectedRevenue > 0 ? `${(item.expectedRevenue / 100000000).toFixed(1)}억` : '-'}</span>
    )},
    { key: 'noticeDate', label: '공고일', width: '90px', sortable: true },
    { key: 'briefingDate', label: '현설일', width: '90px' },
    { key: 'bidDate', label: '개찰일', width: '90px' },
    { key: 'linkedProjectId', label: '현장', width: '70px', render: (item) => item.linkedProjectId ? (
      <span className="text-xs text-emerald-600 font-medium">{item.linkedProjectId}</span>
    ) : <span className="text-xs text-gray-400">-</span> },
  ];

  const statuses = [...new Set(noticeBids.map(c => c.noticeStatus))];
  const bidStatuses = [...new Set(noticeBids.map(c => c.bidStatus))];

  const linkedTech = selected?.linkedTechInquiryId ? techInquiries.find(t => t.id === selected.linkedTechInquiryId) : null;
  const linkedProject = selected?.linkedProjectId ? projects.find(p => p.id === selected.linkedProjectId) : null;

  return (
    <div className="space-y-3">
      <FilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="공고번호, 단지명 검색..."
        filters={[
          { key: 'status', label: '공고상태', value: statusFilter, onChange: setStatusFilter, options: statuses.map(s => ({ label: s, value: s })) },
          { key: 'bid', label: '입찰상태', value: bidFilter, onChange: setBidFilter, options: bidStatuses.map(s => ({ label: s, value: s })) },
        ]}
      />
      <div className="os-card">
        <DataTable columns={columns} data={filtered} onRowClick={setSelected} />
      </div>

      <DetailPanel open={!!selected} onClose={() => setSelected(null)} title={selected?.apartmentName || ''}>
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <InfoItem label="공고번호" value={selected.noticeNo} />
              <InfoItem label="공고상태" value={<StatusBadge status={selected.noticeStatus} size="md" />} />
              <InfoItem label="입찰상태" value={<StatusBadge status={selected.bidStatus} size="md" />} />
              <InfoItem label="공종" value={selected.projectType} />
              <InfoItem label="공사내역" value={selected.workDetail} />
              <InfoItem label="지역" value={`${selected.region} ${selected.city}`} />
              <InfoItem label="시장" value={selected.marketType} />
              <InfoItem label="특허번호" value={selected.patentNo || '-'} />
              <InfoItem label="공고일" value={selected.noticeDate} />
              <InfoItem label="현설일" value={selected.briefingDate || '-'} />
              <InfoItem label="개찰일" value={selected.bidDate || '-'} />
              <InfoItem label="예상매출" value={selected.expectedRevenue > 0 ? `${(selected.expectedRevenue / 100000000).toFixed(1)}억원` : '-'} />
              <InfoItem label="낙찰업체" value={selected.winnerCompany || '-'} />
              <InfoItem label="낙찰금액" value={selected.bidAmount > 0 ? `${(selected.bidAmount / 100000000).toFixed(1)}억원` : '-'} />
            </div>
            {selected.note && (
              <div>
                <p className="text-xs text-gray-500 mb-1">메모</p>
                <p className="text-sm text-gray-700 bg-gray-50 p-2 rounded">{selected.note}</p>
              </div>
            )}
            <div className="space-y-2">
              {linkedTech && (
                <LinkCard label={linkedTech.apartmentName} targetId={linkedTech.inquiryNo} targetType="기술문의" targetPath="/intake/tech" />
              )}
              {linkedProject && (
                <LinkCard label={linkedProject.apartmentName} targetId={linkedProject.projectNo} targetType="현장" targetPath="/project" />
              )}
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
