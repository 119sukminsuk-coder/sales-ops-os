// ===== User =====
export interface User {
  id: string;
  name: string;
  team: TeamType;
  role: string;
  title: string;
  avatar?: string;
  active: boolean;
}

export type TeamType =
  | '서비스운영1'
  | '서비스운영2'
  | '서비스운영3'
  | '설계적산팀'
  | '아파트스퀘어'
  | '본부장';

// ===== Organization =====
export interface Organization {
  id: string;
  name: string;
  type: '고객사' | '협약사' | '시공사' | '관리사무소' | '내부조직';
  contactName: string;
  contactPhone: string;
  address: string;
  memo: string;
}

// ===== SalesCase =====
export type SalesCaseStatus =
  | '신규접수' | '분류중' | '배정완료' | '응답중' | '견적/지원중'
  | '후속대기' | '종료' | '누락/지연' | '예외';

export interface SalesCase {
  id: string;
  caseNo: string;
  sourceType: 'inbound' | 'outbound' | 'sales-report';
  marketType: 'B2B' | 'B2C';
  title: string;
  customerName: string;
  relatedOrgId: string;
  region: string;
  channel: string;
  assignedTeam: TeamType;
  assigneeId: string;
  status: SalesCaseStatus;
  priority: 'high' | 'medium' | 'low';
  createdAt: string;
  dueAt: string;
  nextAction: string;
  summary: string;
  tags: string[];
}

// ===== TechInquiryCase =====
export type TechInquiryStatus =
  | '접수' | '기술검토중' | '공고문확인필요' | '공고문매칭완료'
  | '후속진행중' | '현장전환' | '종료' | '누락/지연' | '예외';

export interface TechInquiryCase {
  id: string;
  inquiryNo: string;
  apartmentName: string;
  normalizedName: string;
  region: string;
  address: string;
  workType1: string;
  workType2: string;
  workType3: string;
  announcementCheckStatus: string;
  assignedTeam: TeamType;
  assigneeId: string;
  status: TechInquiryStatus;
  createdAt: string;
  note: string;
  linkedNoticeId: string | null;
}

// ===== NoticeBidCase =====
export type NoticeStatus =
  | '공고' | '현설예정' | '현설완료' | '개찰예정' | '낙찰'
  | '유찰' | '공고취소' | '타공법낙찰' | '확인필요' | '누락/지연' | '예외';

export type BidStatus =
  | '미참여' | '참여예정' | '투찰완료' | '낙찰' | '유찰' | '취소';

export interface NoticeBidCase {
  id: string;
  noticeNo: string;
  noticeStatus: NoticeStatus;
  bidStatus: BidStatus;
  projectType: string;
  workDetail: string;
  apartmentName: string;
  normalizedName: string;
  patentNo: string;
  noticeDate: string;
  briefingDate: string;
  bidDate: string;
  marketType: 'B2B' | 'B2C';
  region: string;
  city: string;
  expectedProjectType: string;
  expectedRevenue: number;
  winnerCompany: string;
  bidAmount: number;
  note: string;
  linkedTechInquiryId: string | null;
  linkedProjectId: string | null;
}

// ===== ProjectSite =====
export type ProjectStatus =
  | '현장생성대기' | '착공준비' | '일정확정' | '진행중'
  | '지연관리' | '종료확인' | '정산대기' | '사후관리대상' | '종결';

export interface ProjectSite {
  id: string;
  projectNo: string;
  apartmentName: string;
  marketType: 'B2B' | 'B2C';
  region: string;
  address: string;
  projectStatus: ProjectStatus;
  startDate: string;
  expectedEndDate: string;
  actualEndDate: string;
  ownerTeam: TeamType;
  pmTeam: TeamType;
  leadManagerId: string;
  sourceNoticeId: string;
  sourceCaseId: string;
  settlementStatus: string;
  aftercareStatus: string;
  riskLevel: 'high' | 'medium' | 'low';
  memo: string;
}

// ===== WorkPackage =====
export type WorkPackageStatus = '준비' | '진행중' | '이슈' | '지연' | '완료';
export type OperationMode = '실행' | '직영' | '자재' | '혼합';

export interface WorkPackage {
  id: string;
  projectId: string;
  packageName: string;
  workCategory: string;
  operationMode: OperationMode;
  scope: string;
  ownerTeam: TeamType;
  assigneeId: string;
  status: WorkPackageStatus;
  startDate: string;
  endDate: string;
  riskLevel: 'high' | 'medium' | 'low';
  note: string;
}

// ===== InspectionTask =====
export type InspectionStatus = '예정' | '진행중' | '완료' | '이슈발견' | '후속필요';

export interface InspectionTask {
  id: string;
  projectId: string;
  inspectionType: string;
  inspectionStage: string;
  assignedTeam: TeamType;
  assigneeId: string;
  plannedDate: string;
  completedDate: string;
  status: InspectionStatus;
  resultSummary: string;
  issueFlag: boolean;
  nextAction: string;
  note: string;
}

// ===== SettlementAR =====
export type SettlementStatus =
  | '계약전' | '계약완료' | '청구예정' | '청구완료'
  | '입금대기' | '미수금' | '장기연체' | '종결';

export interface SettlementAR {
  id: string;
  projectId: string;
  contractStatus: string;
  settlementStatus: SettlementStatus;
  receivableAmount: number;
  overdueDays: number;
  riskLevel: 'high' | 'medium' | 'low';
  expectedPaymentDate: string;
  note: string;
}

// ===== AftercareCase =====
export type AftercareIssueStatus =
  | '대상등록' | '검토중' | '현장조치대기' | '조치중'
  | '확인중' | '운영관리중' | '종료';

export interface AftercareCase {
  id: string;
  projectId: string;
  aftercareType: string;
  registrationDate: string;
  systemOwnerTeam: TeamType;
  fieldOwnerTeam: TeamType;
  futureOpsOwnerTeam: TeamType | null;
  issueStatus: AftercareIssueStatus;
  actionStatus: string;
  siteManager: string;
  latestAction: string;
  nextAction: string;
  riskLevel: 'high' | 'medium' | 'low';
  note: string;
}

// ===== ActivityLog =====
export interface ActivityLog {
  id: string;
  entityType: string;
  entityId: string;
  actionType: string;
  actorId: string;
  createdAt: string;
  message: string;
}
