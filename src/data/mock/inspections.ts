import { InspectionTask } from '@/types';

export const inspections: InspectionTask[] = [
  {
    id: 'INS001', projectId: 'P002', inspectionType: '중간감리', inspectionStage: '1차',
    assignedTeam: '아파트스퀘어', assigneeId: 'U017', plannedDate: '2026-04-15',
    completedDate: '', status: '예정', resultSummary: '', issueFlag: false,
    nextAction: '현장 방문 예정', note: '둔촌주공 중간감리',
  },
  {
    id: 'INS002', projectId: 'P002', inspectionType: '자재검수', inspectionStage: '수시',
    assignedTeam: '아파트스퀘어', assigneeId: 'U018', plannedDate: '2026-03-20',
    completedDate: '2026-03-20', status: '완료', resultSummary: '자재 품질 적합',
    issueFlag: false, nextAction: '', note: '자재 입고 검수 완료',
  },
  {
    id: 'INS003', projectId: 'P004', inspectionType: '공정점검', inspectionStage: '수시',
    assignedTeam: '아파트스퀘어', assigneeId: 'U017', plannedDate: '2026-03-18',
    completedDate: '2026-03-18', status: '이슈발견', resultSummary: '자재 수급 지연 확인',
    issueFlag: true, nextAction: '자재 수급 대안 검토', note: '잠실 트리지움 공정 점검',
  },
  {
    id: 'INS004', projectId: 'P005', inspectionType: '중간감리', inspectionStage: '1차',
    assignedTeam: '아파트스퀘어', assigneeId: 'U019', plannedDate: '2026-04-10',
    completedDate: '', status: '예정', resultSummary: '', issueFlag: false,
    nextAction: '감리 일정 확정', note: '판교 아브뉴프랑 중간감리',
  },
  {
    id: 'INS005', projectId: 'P006', inspectionType: '품질점검', inspectionStage: '1차',
    assignedTeam: '아파트스퀘어', assigneeId: 'U017', plannedDate: '2026-03-22',
    completedDate: '2026-03-22', status: '이슈발견',
    resultSummary: 'POUR공법 타설 두께 미달 구간 발견', issueFlag: true,
    nextAction: '재시공 범위 확정 및 일정 조율', note: '위례 자이 - 감리 이슈',
  },
  {
    id: 'INS006', projectId: 'P006', inspectionType: '재시공확인', inspectionStage: '후속',
    assignedTeam: '아파트스퀘어', assigneeId: 'U017', plannedDate: '2026-04-05',
    completedDate: '', status: '예정', resultSummary: '', issueFlag: false,
    nextAction: '재시공 후 확인 점검', note: 'INS005 후속',
  },
  {
    id: 'INS007', projectId: 'P007', inspectionType: '중간감리', inspectionStage: '1차',
    assignedTeam: '아파트스퀘어', assigneeId: 'U018', plannedDate: '2026-03-25',
    completedDate: '', status: '진행중', resultSummary: '', issueFlag: false,
    nextAction: '감리 진행중', note: '해운대 자이 중간감리',
  },
  {
    id: 'INS008', projectId: 'P008', inspectionType: '공정점검', inspectionStage: '수시',
    assignedTeam: '아파트스퀘어', assigneeId: 'U019', plannedDate: '2026-03-15',
    completedDate: '2026-03-15', status: '이슈발견',
    resultSummary: '기상 악화로 공정 지연 확인', issueFlag: true,
    nextAction: '일정 재조정 필요', note: '세종 가온마을 공정 점검',
  },
  {
    id: 'INS009', projectId: 'P009', inspectionType: '준공검수', inspectionStage: '최종',
    assignedTeam: '아파트스퀘어', assigneeId: 'U017', plannedDate: '2026-03-18',
    completedDate: '2026-03-18', status: '완료', resultSummary: '준공 검수 통과',
    issueFlag: false, nextAction: '', note: '마포 래미안 준공검수 완료',
  },
  {
    id: 'INS010', projectId: 'P010', inspectionType: '준공검수', inspectionStage: '최종',
    assignedTeam: '아파트스퀘어', assigneeId: 'U018', plannedDate: '2026-03-05',
    completedDate: '2026-03-05', status: '후속필요',
    resultSummary: '일부 구간 보수 필요', issueFlag: true,
    nextAction: '보수 후 재검수 필요', note: '일산 킨텍스 자이 준공검수',
  },
  {
    id: 'INS011', projectId: 'P011', inspectionType: '하자점검', inspectionStage: '사후',
    assignedTeam: '아파트스퀘어', assigneeId: 'U019', plannedDate: '2026-03-10',
    completedDate: '2026-03-10', status: '이슈발견',
    resultSummary: '지하 B2 누수 발생', issueFlag: true,
    nextAction: '하자 보수 방안 수립', note: '분당 파크뷰 사후관리 점검',
  },
  {
    id: 'INS012', projectId: 'P001', inspectionType: '착공전점검', inspectionStage: '사전',
    assignedTeam: '아파트스퀘어', assigneeId: 'U020', plannedDate: '2026-03-28',
    completedDate: '', status: '예정', resultSummary: '', issueFlag: false,
    nextAction: '착공전 현장 상태 확인', note: '래미안 원베일리 착공전 점검',
  },
  {
    id: 'INS013', projectId: 'P002', inspectionType: '안전점검', inspectionStage: '수시',
    assignedTeam: '아파트스퀘어', assigneeId: 'U020', plannedDate: '2026-04-01',
    completedDate: '', status: '예정', resultSummary: '', issueFlag: false,
    nextAction: '안전 점검 실시', note: '둔촌주공 안전 점검',
  },
];
