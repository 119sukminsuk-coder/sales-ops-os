import DataTable, { Column } from '@/components/common/DataTable';
import StatusBadge from '@/components/common/StatusBadge';
import TeamBadge from '@/components/common/TeamBadge';
import { techInquiries, noticeBids, getUserById } from '@/data/mock';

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

export default function ConfirmQueueTab() {
  const items: QueueItem[] = [
    ...techInquiries.filter(c => c.status === '공고문확인필요').map(c => ({
      id: c.id, source: '기술문의', refNo: c.inquiryNo, name: c.apartmentName,
      reason: '공고문 존재 여부 확인 필요', status: c.status,
      team: c.assignedTeam, assignee: getUserById(c.assigneeId)?.name || '-', createdAt: c.createdAt,
    })),
    ...noticeBids.filter(c => c.noticeStatus === '확인필요').map(c => ({
      id: c.id, source: '공고문', refNo: c.noticeNo, name: c.apartmentName,
      reason: '공고 내용 상세 확인 필요', status: c.noticeStatus,
      team: '서비스운영2', assignee: getUserById('U008')?.name || '-', createdAt: c.noticeDate,
    })),
  ];

  const columns: Column<QueueItem>[] = [
    { key: 'source', label: '출처', width: '80px', render: (item) => (
      <span className={`text-xs font-medium ${item.source === '기술문의' ? 'text-indigo-600' : 'text-violet-600'}`}>{item.source}</span>
    )},
    { key: 'refNo', label: '참조번호', width: '130px' },
    { key: 'name', label: '단지/건명', render: (item) => <span className="font-medium text-gray-900">{item.name}</span> },
    { key: 'reason', label: '확인 사유' },
    { key: 'status', label: '상태', width: '110px', render: (item) => <StatusBadge status={item.status} /> },
    { key: 'team', label: '담당팀', width: '100px', render: (item) => <TeamBadge team={item.team} /> },
    { key: 'assignee', label: '담당자', width: '80px' },
    { key: 'createdAt', label: '등록일', width: '90px' },
  ];

  return (
    <div className="space-y-3">
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
        <p className="text-sm text-amber-800">
          <span className="font-semibold">확인필요 큐:</span> 사람이 직접 판단/사실 확인해야 다음 단계로 넘길 수 있는 건 ({items.length}건)
        </p>
      </div>
      <div className="os-card">
        <DataTable columns={columns} data={items} />
      </div>
    </div>
  );
}
