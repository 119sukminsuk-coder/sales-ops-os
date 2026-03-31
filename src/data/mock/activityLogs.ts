import { ActivityLog } from '@/types';

export const activityLogs: ActivityLog[] = [
  { id: 'AL001', entityType: 'SalesCase', entityId: 'SC001', actionType: '상태변경', actorId: 'U003', createdAt: '2026-03-25T09:00:00', message: '래미안 원베일리 건 "응답중"으로 상태 변경' },
  { id: 'AL002', entityType: 'SalesCase', entityId: 'SC006', actionType: '긴급배정', actorId: 'U002', createdAt: '2026-03-25T08:30:00', message: '아크로비스타 긴급 누수 건 우선 배정' },
  { id: 'AL003', entityType: 'TechInquiry', entityId: 'TI005', actionType: '신규접수', actorId: 'U016', createdAt: '2026-03-24T16:00:00', message: '판교 푸르지오 기술문의 접수' },
  { id: 'AL004', entityType: 'NoticeBid', entityId: 'NB005', actionType: '투찰완료', actorId: 'U008', createdAt: '2026-03-24T14:00:00', message: '마포 프레스티지자이 투찰 완료' },
  { id: 'AL005', entityType: 'Project', entityId: 'P006', actionType: '감리이슈', actorId: 'U017', createdAt: '2026-03-22T15:00:00', message: '위례 자이 POUR공법 두께 미달 이슈 발견' },
  { id: 'AL006', entityType: 'Project', entityId: 'P004', actionType: '지연보고', actorId: 'U006', createdAt: '2026-03-22T11:00:00', message: '잠실 트리지움 자재 수급 지연으로 2주 지연' },
  { id: 'AL007', entityType: 'Settlement', entityId: 'SA010', actionType: '미수금경고', actorId: 'U007', createdAt: '2026-03-21T10:00:00', message: '일산 킨텍스 자이 미수금 25일 경과 - 독촉 진행' },
  { id: 'AL008', entityType: 'Aftercare', entityId: 'AC001', actionType: '현장착수', actorId: 'U010', createdAt: '2026-03-20T09:00:00', message: '분당 파크뷰 하자보수 현장 작업 착수' },
  { id: 'AL009', entityType: 'NoticeBid', entityId: 'NB010', actionType: '낙찰확정', actorId: 'U008', createdAt: '2026-03-18T16:30:00', message: '광명역 자이 낙찰 확정 - 7.5억원' },
  { id: 'AL010', entityType: 'TechInquiry', entityId: 'TI001', actionType: '공고문매칭', actorId: 'U014', createdAt: '2026-03-18T14:00:00', message: '래미안 원베일리 기술문의 → 공고문 NB001 매칭 완료' },
  { id: 'AL011', entityType: 'Project', entityId: 'P008', actionType: '지연보고', actorId: 'U006', createdAt: '2026-03-17T10:00:00', message: '세종 가온마을 기상 악화로 공정 지연' },
  { id: 'AL012', entityType: 'SalesCase', entityId: 'SC009', actionType: '누락알림', actorId: 'U004', createdAt: '2026-03-20T09:00:00', message: '마포 프레스티지자이 영업건 응답 누락 감지' },
  { id: 'AL013', entityType: 'Inspection', entityId: 'INS005', actionType: '이슈발견', actorId: 'U017', createdAt: '2026-03-22T15:00:00', message: '위례 자이 품질점검 - POUR공법 두께 미달' },
  { id: 'AL014', entityType: 'Aftercare', entityId: 'AC008', actionType: '조치착수', actorId: 'U011', createdAt: '2026-03-23T10:00:00', message: '위례 자이 감리 이슈 → 사후관리 재시공 착수' },
  { id: 'AL015', entityType: 'NoticeBid', entityId: 'NB008', actionType: '타공법낙찰', actorId: 'U008', createdAt: '2026-03-15T16:00:00', message: '용산 파크타워 타공법(일반방수)으로 낙찰 - 예외처리' },
];
