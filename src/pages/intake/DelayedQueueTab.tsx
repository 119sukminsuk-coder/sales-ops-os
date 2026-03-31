import DataTable, { Column } from '@/components/common/DataTable';
import StatusBadge from '@/components/common/StatusBadge';
import TeamBadge from '@/components/common/TeamBadge';
import { salesCases, techInquiries, noticeBids, getUserById } from '@/data/mock';

interface QueueItem {
  id: string;
  source: string;
  refNo: string;
  name: string;
  reason: string;
  status: string;
  team: string;
  assignee: string;
  createdAt: string;
}

export default function DelayedQueueTab() {
  const items: QueueItem[] = [
    ...salesCases.filter(c => c.status === '누락/지연').map(c => ({
      id: c.id, source: '영업', refNo: c.caseNo, name: c.title,
      reason: c.nextAction, status: c.status,
      team: c.assignedTeam, assignee: getUserById(c.assigneeId)?.name || '-', createdAt: c.createdAt,
    })),
    ...techInquiries.filter(c => c.status === '누락/지연').map(c => ({
      id: c.id, source: '기술문의', refNo: c.inquiryNo, name: c.apartmentName,
      reason: c.note, status: c.status,
      team: c.assignedTeam, assignee: getUserById(c.assigneeId)?.name || '-', createdAt: c.createdAt,
    })),
    ...noticeBids.filter(c => c.noticeStatus === '누락/지연').map(c => ({
      id: c.id, source: '공고문', refNo: c.noticeNo, name: c.apartmentName,
      reason: c.note, status: c.noticeStatus,
      team: '서비스운영2', assignee: getUserById('U008')?.name || '-', createdAt: c.noticeDate,
    })),
  ];

  const columns: Column<QueueItem>[] = [
    { key: 'source', label: '출처', width: '80px', render: (item) => (
      <span className={`text-xs font-medium ${item.source === '영업' ? 'text-blue-600' : item.source === '기술문의' ? 'text-indigo-600' : 'text-violet-600'}`}>{item.source}</span>
    )},
    { key: 'refNo', label: '참조번호', width: '130px' },
    { key: 'name', label: '건명/단지명', render: (item) => <span className="font-medium text-gray-900">{item.name}</span> },
    { key: 'reason', label: '누락/지연 사유' },
    { key: 'status', label: '상태', width: '90px', render: (item) => <StatusBadge status={item.status} /> },
    { key: 'team', label: '담당팀', width: '100px', render: (item) => <TeamBadge team={item.team} /> },
    { key: 'assignee', label: '담당자', width: '80px' },
    { key: 'createdAt', label: '등록일', width: '90px' },
  ];

  return (
    <div className="space-y-3">
      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
        <p className="text-sm text-red-800">
          <span className="font-semibold">누락/지연 큐:</span> 정해진 업데이트/응답/SLA가 늦은 건 ({items.length}건)
        </p>
      </div>
      <div className="os-card">
        <DataTable columns={columns} data={items} />
      </div>
    </div>
  );
}
