import { WorkPackage } from '@/types';

export const workPackages: WorkPackage[] = [
  // P001 래미안 원베일리
  { id: 'WP001', projectId: 'P001', packageName: '지하1층 POUR공법 방수', workCategory: 'POUR공법', operationMode: '실행', scope: '지하1층 전체', ownerTeam: '서비스운영2', assigneeId: 'U006', status: '준비', startDate: '2026-04-01', endDate: '2026-06-30', riskLevel: 'low', note: '' },
  { id: 'WP002', projectId: 'P001', packageName: '지하2층 POUR공법 방수', workCategory: 'POUR공법', operationMode: '실행', scope: '지하2층 전체', ownerTeam: '서비스운영2', assigneeId: 'U006', status: '준비', startDate: '2026-05-01', endDate: '2026-07-31', riskLevel: 'low', note: '' },
  { id: 'WP003', projectId: 'P001', packageName: '자재 조달', workCategory: '자재', operationMode: '자재', scope: 'POUR자재 전량', ownerTeam: '서비스운영2', assigneeId: 'U009', status: '진행중', startDate: '2026-03-15', endDate: '2026-04-15', riskLevel: 'low', note: '자재 발주 완료' },

  // P002 둔촌주공
  { id: 'WP004', projectId: 'P002', packageName: '지하 POUR공법 방수', workCategory: 'POUR공법', operationMode: '실행', scope: '지하 전체 12,000㎡', ownerTeam: '서비스운영2', assigneeId: 'U007', status: '진행중', startDate: '2026-02-15', endDate: '2026-08-31', riskLevel: 'medium', note: '대면적 현장' },
  { id: 'WP005', projectId: 'P002', packageName: '옥상 방수', workCategory: '옥상방수', operationMode: '직영', scope: '옥상 전체 3,000㎡', ownerTeam: '서비스운영1', assigneeId: 'U010', status: '준비', startDate: '2026-06-01', endDate: '2026-09-30', riskLevel: 'low', note: '직영 운영' },
  { id: 'WP006', projectId: 'P002', packageName: '자재 관리', workCategory: '자재', operationMode: '자재', scope: '전체 자재', ownerTeam: '서비스운영2', assigneeId: 'U009', status: '진행중', startDate: '2026-02-01', endDate: '2026-12-31', riskLevel: 'medium', note: '대량 발주 관리' },

  // P004 잠실 트리지움 (지연)
  { id: 'WP007', projectId: 'P004', packageName: '지하주차장 방수', workCategory: '지하방수', operationMode: '실행', scope: '지하 B1-B3', ownerTeam: '서비스운영2', assigneeId: 'U006', status: '지연', startDate: '2026-01-10', endDate: '2026-04-30', riskLevel: 'high', note: '자재 수급 지연으로 2주 밀림' },
  { id: 'WP008', projectId: 'P004', packageName: '외벽 보수', workCategory: '외벽방수', operationMode: '직영', scope: '동측 외벽', ownerTeam: '서비스운영1', assigneeId: 'U011', status: '이슈', startDate: '2026-02-01', endDate: '2026-05-31', riskLevel: 'high', note: '기상 악화로 외벽 작업 중단' },

  // P005 판교 아브뉴프랑
  { id: 'WP009', projectId: 'P005', packageName: '외벽 방수', workCategory: '외벽방수', operationMode: '실행', scope: '외벽 전면', ownerTeam: '서비스운영2', assigneeId: 'U007', status: '진행중', startDate: '2026-03-01', endDate: '2026-06-30', riskLevel: 'low', note: '' },
  { id: 'WP010', projectId: 'P005', packageName: '외벽 도장', workCategory: '도장', operationMode: '직영', scope: '외벽 전면 도장', ownerTeam: '서비스운영1', assigneeId: 'U012', status: '준비', startDate: '2026-05-01', endDate: '2026-07-31', riskLevel: 'low', note: '방수 완료 후 착수' },

  // P006 위례 자이
  { id: 'WP011', projectId: 'P006', packageName: 'POUR공법 지하방수', workCategory: 'POUR공법', operationMode: '실행', scope: '지하 전체', ownerTeam: '서비스운영2', assigneeId: 'U008', status: '진행중', startDate: '2026-02-20', endDate: '2026-06-30', riskLevel: 'medium', note: '감리 이슈 발생' },
  { id: 'WP012', projectId: 'P006', packageName: '자재 조달', workCategory: '자재', operationMode: '자재', scope: 'POUR 자재', ownerTeam: '서비스운영2', assigneeId: 'U009', status: '완료', startDate: '2026-02-01', endDate: '2026-03-15', riskLevel: 'low', note: '조달 완료' },
  { id: 'WP013', projectId: 'P006', packageName: '옥상 POUR공법', workCategory: 'POUR공법', operationMode: '혼합', scope: '옥상 2,000㎡', ownerTeam: '서비스운영1', assigneeId: 'U010', status: '준비', startDate: '2026-05-01', endDate: '2026-07-15', riskLevel: 'low', note: '혼합 운영 - 실행+직영' },

  // P007 해운대 자이
  { id: 'WP014', projectId: 'P007', packageName: '지하주차장 방수', workCategory: '지하방수', operationMode: '실행', scope: '지하 전체', ownerTeam: '서비스운영1', assigneeId: 'U010', status: '진행중', startDate: '2026-02-10', endDate: '2026-05-31', riskLevel: 'low', note: '부산 현장' },

  // P008 세종시 가온마을 (지연)
  { id: 'WP015', projectId: 'P008', packageName: 'POUR공법 지하방수', workCategory: 'POUR공법', operationMode: '실행', scope: '지하 전체', ownerTeam: '서비스운영2', assigneeId: 'U006', status: '지연', startDate: '2026-02-25', endDate: '2026-06-30', riskLevel: 'high', note: '기상 악화 지연' },
  { id: 'WP016', projectId: 'P008', packageName: '자재 추가 발주', workCategory: '자재', operationMode: '자재', scope: '추가 자재', ownerTeam: '서비스운영2', assigneeId: 'U009', status: '이슈', startDate: '2026-03-15', endDate: '2026-04-15', riskLevel: 'high', note: '추가 자재 필요 - 예산 초과 우려' },

  // P009 마포 래미안 (종료)
  { id: 'WP017', projectId: 'P009', packageName: '지하방수', workCategory: '지하방수', operationMode: '실행', scope: '지하 전체', ownerTeam: '서비스운영2', assigneeId: 'U007', status: '완료', startDate: '2025-10-01', endDate: '2026-03-15', riskLevel: 'low', note: '완료' },
  { id: 'WP018', projectId: 'P009', packageName: '옥상방수', workCategory: '옥상방수', operationMode: '직영', scope: '옥상', ownerTeam: '서비스운영1', assigneeId: 'U011', status: '완료', startDate: '2025-11-01', endDate: '2026-02-28', riskLevel: 'low', note: '완료' },

  // P011 분당 파크뷰 (사후관리)
  { id: 'WP019', projectId: 'P011', packageName: '지하방수', workCategory: '지하방수', operationMode: '실행', scope: '지하 전체', ownerTeam: '서비스운영2', assigneeId: 'U006', status: '완료', startDate: '2025-05-01', endDate: '2025-12-31', riskLevel: 'low', note: '하자 발생 구역 있음' },

  // P010 일산 킨텍스 자이
  { id: 'WP020', projectId: 'P010', packageName: '옥상방수', workCategory: '옥상방수', operationMode: '실행', scope: '옥상 전체', ownerTeam: '서비스운영2', assigneeId: 'U008', status: '완료', startDate: '2025-08-01', endDate: '2026-02-28', riskLevel: 'low', note: '완료 - 정산 대기' },
  { id: 'WP021', projectId: 'P010', packageName: '외벽 보수', workCategory: '외벽방수', operationMode: '직영', scope: '남측 외벽', ownerTeam: '서비스운영1', assigneeId: 'U012', status: '완료', startDate: '2025-09-01', endDate: '2026-01-31', riskLevel: 'low', note: '완료' },
];
