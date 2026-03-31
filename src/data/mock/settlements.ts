import { SettlementAR } from '@/types';

export const settlements: SettlementAR[] = [
  { id: 'SA001', projectId: 'P001', contractStatus: '계약완료', settlementStatus: '계약완료', receivableAmount: 0, overdueDays: 0, riskLevel: 'low', expectedPaymentDate: '2026-10-30', note: '착공 준비 단계' },
  { id: 'SA002', projectId: 'P002', contractStatus: '계약완료', settlementStatus: '청구예정', receivableAmount: 500000000, overdueDays: 0, riskLevel: 'medium', expectedPaymentDate: '2026-04-30', note: '1차 기성 청구 예정' },
  { id: 'SA003', projectId: 'P003', contractStatus: '계약완료', settlementStatus: '계약완료', receivableAmount: 0, overdueDays: 0, riskLevel: 'low', expectedPaymentDate: '2026-09-30', note: '' },
  { id: 'SA004', projectId: 'P004', contractStatus: '계약완료', settlementStatus: '청구예정', receivableAmount: 350000000, overdueDays: 0, riskLevel: 'high', expectedPaymentDate: '2026-04-15', note: '공정 지연으로 청구 일정 변경 가능' },
  { id: 'SA005', projectId: 'P005', contractStatus: '계약완료', settlementStatus: '계약완료', receivableAmount: 0, overdueDays: 0, riskLevel: 'low', expectedPaymentDate: '2026-08-31', note: '' },
  { id: 'SA006', projectId: 'P006', contractStatus: '계약완료', settlementStatus: '청구예정', receivableAmount: 200000000, overdueDays: 0, riskLevel: 'medium', expectedPaymentDate: '2026-05-15', note: '감리 이슈 해결 후 청구' },
  { id: 'SA007', projectId: 'P007', contractStatus: '계약완료', settlementStatus: '계약완료', receivableAmount: 0, overdueDays: 0, riskLevel: 'low', expectedPaymentDate: '2026-07-31', note: '' },
  { id: 'SA008', projectId: 'P008', contractStatus: '계약완료', settlementStatus: '청구예정', receivableAmount: 150000000, overdueDays: 0, riskLevel: 'high', expectedPaymentDate: '2026-04-30', note: '예산 초과 우려' },
  { id: 'SA009', projectId: 'P009', contractStatus: '계약완료', settlementStatus: '입금대기', receivableAmount: 180000000, overdueDays: 5, riskLevel: 'medium', expectedPaymentDate: '2026-03-20', note: '정산 진행중 - 입금 대기' },
  { id: 'SA010', projectId: 'P010', contractStatus: '계약완료', settlementStatus: '미수금', receivableAmount: 250000000, overdueDays: 25, riskLevel: 'high', expectedPaymentDate: '2026-02-28', note: '장기 연체 우려 - 독촉 진행중' },
];
