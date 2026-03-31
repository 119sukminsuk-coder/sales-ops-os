export const STATUS_COLORS: Record<string, string> = {
  // Common
  '신규접수': 'bg-blue-100 text-blue-700',
  '접수': 'bg-blue-100 text-blue-700',
  '분류중': 'bg-indigo-100 text-indigo-700',
  '배정완료': 'bg-cyan-100 text-cyan-700',
  '응답중': 'bg-sky-100 text-sky-700',
  '견적/지원중': 'bg-teal-100 text-teal-700',
  '후속대기': 'bg-yellow-100 text-yellow-700',
  '종료': 'bg-gray-100 text-gray-600',
  '종결': 'bg-gray-100 text-gray-600',
  '누락/지연': 'bg-red-100 text-red-700',
  '예외': 'bg-orange-100 text-orange-700',

  // TechInquiry
  '기술검토중': 'bg-violet-100 text-violet-700',
  '공고문확인필요': 'bg-amber-100 text-amber-700',
  '공고문매칭완료': 'bg-green-100 text-green-700',
  '후속진행중': 'bg-sky-100 text-sky-700',
  '현장전환': 'bg-emerald-100 text-emerald-700',

  // Notice/Bid
  '공고': 'bg-blue-100 text-blue-700',
  '현설예정': 'bg-indigo-100 text-indigo-700',
  '현설완료': 'bg-cyan-100 text-cyan-700',
  '개찰예정': 'bg-purple-100 text-purple-700',
  '낙찰': 'bg-green-100 text-green-700',
  '유찰': 'bg-red-100 text-red-700',
  '공고취소': 'bg-gray-200 text-gray-600',
  '타공법낙찰': 'bg-orange-100 text-orange-700',
  '확인필요': 'bg-amber-100 text-amber-700',

  // Bid Status
  '미참여': 'bg-gray-100 text-gray-600',
  '참여예정': 'bg-blue-100 text-blue-700',
  '투찰완료': 'bg-indigo-100 text-indigo-700',
  '취소': 'bg-gray-200 text-gray-600',

  // Project
  '현장생성대기': 'bg-yellow-100 text-yellow-700',
  '착공준비': 'bg-blue-100 text-blue-700',
  '일정확정': 'bg-cyan-100 text-cyan-700',
  '진행중': 'bg-green-100 text-green-700',
  '지연관리': 'bg-red-100 text-red-700',
  '종료확인': 'bg-gray-200 text-gray-600',
  '정산대기': 'bg-amber-100 text-amber-700',
  '사후관리대상': 'bg-purple-100 text-purple-700',

  // WorkPackage
  '준비': 'bg-blue-100 text-blue-700',
  '이슈': 'bg-red-100 text-red-700',
  '지연': 'bg-red-100 text-red-700',
  '완료': 'bg-green-100 text-green-700',

  // Inspection
  '예정': 'bg-blue-100 text-blue-700',
  '이슈발견': 'bg-red-100 text-red-700',
  '후속필요': 'bg-amber-100 text-amber-700',

  // Settlement
  '계약전': 'bg-gray-100 text-gray-600',
  '계약완료': 'bg-blue-100 text-blue-700',
  '청구예정': 'bg-indigo-100 text-indigo-700',
  '청구완료': 'bg-cyan-100 text-cyan-700',
  '입금대기': 'bg-yellow-100 text-yellow-700',
  '미수금': 'bg-red-100 text-red-700',
  '장기연체': 'bg-red-200 text-red-800',

  // Aftercare
  '대상등록': 'bg-blue-100 text-blue-700',
  '검토중': 'bg-indigo-100 text-indigo-700',
  '현장조치대기': 'bg-yellow-100 text-yellow-700',
  '조치중': 'bg-cyan-100 text-cyan-700',
  '확인중': 'bg-purple-100 text-purple-700',
  '운영관리중': 'bg-green-100 text-green-700',
};

export const RISK_COLORS: Record<string, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-amber-100 text-amber-700',
  low: 'bg-green-100 text-green-700',
};

export const PRIORITY_COLORS: Record<string, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-amber-100 text-amber-700',
  low: 'bg-green-100 text-green-700',
};

export const TEAM_COLORS: Record<string, string> = {
  '서비스운영1': 'bg-blue-50 text-blue-700 border-blue-200',
  '서비스운영2': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  '서비스운영3': 'bg-violet-50 text-violet-700 border-violet-200',
  '설계적산팀': 'bg-amber-50 text-amber-700 border-amber-200',
  '아파트스퀘어': 'bg-rose-50 text-rose-700 border-rose-200',
  '본부장': 'bg-gray-50 text-gray-700 border-gray-200',
};
