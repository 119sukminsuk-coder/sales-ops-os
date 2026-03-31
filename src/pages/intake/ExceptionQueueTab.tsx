import DataTable, { Column } from '@/components/common/DataTable';
import StatusBadge from '@/components/common/StatusBadge';
import TeamBadge from '@/components/common/TeamBadge';
import { salesCases, techInquiries, noticeBids, getUserById } from '@/data/mock';

interface QueueItem {
  id: string;
  source: string;
  refNo: string;
  name: string;
  exceptionType: string;
  reason: string;
  status: string;
  team: string;
  assignee: string;
  createdAt: string;
}

export default function ExceptionQueueTab() {
  const items: QueueItem[] = [
    ...salesCases.filter(c => c.status === '예외').map(c => ({
      id: c.id, source: '영업', refNo: c.caseNo, name: c.title,
      exceptionType: '공법 범위 초과', reason: c.nextAction, status: c.status,
      team: c.assignedTeam, assignee: getUserById(c.assigneeId)?.name || '-', createdAt: c.createdAt,
    })),
    ...techInquiries.filter(c => c.status === '예외').map(c => ({
      id: c.id, source: '기술문의', refNo: c.inquiryNo, name: c.apartmentName,
      exceptionType: '특수공법 요청', reason: c.note, status: c.status,
      team: c.assignedTeam, assignee: getUserById(c.assigneeId)?.name || '-', createdAt: c.createdAt,
    })),
    ...noticeBids.filter(c => ['예외', '타공법낙찰', '공고취소'].includes(c.noticeStatus)).map(c => ({
      id: c.id, source: '공고문', refNo: c.noticeNo, name: c.apartmentName,
      exceptionType: c.noticeStatus === '타공법낙찰' ? '타공법낙찰' : c.noticeStatus === '공고취소' ? '공고취소' : '혼합공사',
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
    { key: 'exceptionType', label: '예외유형', width: '110px', render: (item) => (
      <span className="text-xs font-medium bg-orange-50 text-orange-700 px-2 py-0.5 rounded">{item.exceptionType}</span>
    )},
    { key: 'reason', label: '사유' },
    { key: 'status', label: '상태', width: '90px', render: (item) => <StatusBadge status={item.status} /> },
    { key: 'team', label: '담당팀', width: '100px', render: (item) => <TeamBadge team={item.team} /> },
    { key: 'createdAt', label: '등록일', width: '90px' },
  ];

  return (
    <div className="space-y-3">
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
        <p className="text-sm text-orange-800">
          <span className="font-semibold">예외처리 큐:</span> 유찰/취소/타공법낙찰/혼합운영 등 표준 프로세스 밖의 건 ({items.length}건)
        </p>
      </div>
      <div className="os-card">
        <DataTable columns={columns} data={items} />
      </div>
    </div>
  );
}
