import {
  LayoutDashboard, Inbox, Target, Building2, Wallet, ShieldCheck,
  Users, BookOpen, Settings, AlertTriangle, Clock, FileWarning,
  TrendingUp, CalendarCheck, XCircle, ArrowRightLeft,
  HardHat, Play, AlertCircle, ClipboardCheck, CheckCircle, Timer,
  FileText, CreditCard, Receipt, TriangleAlert,
  ListChecks, Wrench, History, Contact, Activity,
  Gauge, ListTodo, Bell,
} from 'lucide-react';

export interface MenuItem {
  id: string;
  label: string;
  icon: any;
  path: string;
  children?: MenuItem[];
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'home',
    label: 'Home',
    icon: LayoutDashboard,
    path: '/',
    children: [
      { id: 'home-dashboard', label: '본부 대시보드', icon: Gauge, path: '/' },
      { id: 'home-bottleneck', label: '병목 관제', icon: AlertTriangle, path: '/bottleneck' },
      { id: 'home-today', label: '오늘 할 일', icon: ListTodo, path: '/today' },
      { id: 'home-alerts', label: '주요 알림', icon: Bell, path: '/alerts' },
    ],
  },
  {
    id: 'intake',
    label: 'Intake Hub',
    icon: Inbox,
    path: '/intake',
    children: [
      { id: 'intake-sales', label: '영업/인바운드', icon: TrendingUp, path: '/intake/sales' },
      { id: 'intake-tech', label: '기술문의', icon: FileText, path: '/intake/tech' },
      { id: 'intake-notice', label: '공고문/입찰', icon: Target, path: '/intake/notice' },
      { id: 'intake-confirm', label: '확인필요 큐', icon: AlertCircle, path: '/intake/confirm' },
      { id: 'intake-delayed', label: '누락/지연 큐', icon: Clock, path: '/intake/delayed' },
      { id: 'intake-exception', label: '예외처리 큐', icon: FileWarning, path: '/intake/exception' },
    ],
  },
  {
    id: 'opportunity',
    label: 'Opportunity Hub',
    icon: Target,
    path: '/opportunity',
    children: [
      { id: 'opp-status', label: '기회 현황', icon: TrendingUp, path: '/opportunity' },
      { id: 'opp-schedule', label: '현설/개찰 일정', icon: CalendarCheck, path: '/opportunity/schedule' },
      { id: 'opp-result', label: '낙찰/유찰/취소', icon: XCircle, path: '/opportunity/result' },
      { id: 'opp-convert', label: '현장 전환 대기', icon: ArrowRightLeft, path: '/opportunity/convert' },
    ],
  },
  {
    id: 'project',
    label: 'Project Hub',
    icon: Building2,
    path: '/project',
    children: [
      { id: 'proj-all', label: '전체 현장', icon: Building2, path: '/project' },
      { id: 'proj-prep', label: '착공 준비', icon: HardHat, path: '/project/prep' },
      { id: 'proj-active', label: '진행 중', icon: Play, path: '/project/active' },
      { id: 'proj-delayed', label: '지연 현장', icon: AlertCircle, path: '/project/delayed' },
      { id: 'proj-inspect', label: '감리/점검', icon: ClipboardCheck, path: '/project/inspect' },
      { id: 'proj-settle', label: '종료/정산 대기', icon: CheckCircle, path: '/project/settle' },
      { id: 'proj-aftercare', label: '사후관리 전환 대기', icon: Timer, path: '/project/aftercare-wait' },
    ],
  },
  {
    id: 'finance',
    label: 'Finance Hub',
    icon: Wallet,
    path: '/finance',
    children: [
      { id: 'fin-contract', label: '계약', icon: FileText, path: '/finance' },
      { id: 'fin-settle', label: '정산', icon: Receipt, path: '/finance/settlement' },
      { id: 'fin-ar', label: '미수금', icon: CreditCard, path: '/finance/ar' },
      { id: 'fin-risk', label: '리스크 현황', icon: TriangleAlert, path: '/finance/risk' },
    ],
  },
  {
    id: 'aftercare',
    label: 'Aftercare Hub',
    icon: ShieldCheck,
    path: '/aftercare',
    children: [
      { id: 'ac-target', label: '사후관리 대상', icon: ListChecks, path: '/aftercare' },
      { id: 'ac-defect', label: '하자 처리', icon: Wrench, path: '/aftercare/defect' },
      { id: 'ac-history', label: '후속조치 이력', icon: History, path: '/aftercare/history' },
      { id: 'ac-crm', label: '관리주체 CRM', icon: Contact, path: '/aftercare/crm' },
      { id: 'ac-monitor', label: '운영관제', icon: Activity, path: '/aftercare/monitor' },
    ],
  },
  {
    id: 'team',
    label: 'Team Tabs',
    icon: Users,
    path: '/team',
    children: [
      { id: 'team-svc1', label: '서비스운영1', icon: Users, path: '/team/svc1' },
      { id: 'team-svc2', label: '서비스운영2', icon: Users, path: '/team/svc2' },
      { id: 'team-svc3', label: '서비스운영3', icon: Users, path: '/team/svc3' },
      { id: 'team-design', label: '설계적산팀', icon: Users, path: '/team/design' },
      { id: 'team-aptsq', label: '아파트스퀘어', icon: Users, path: '/team/aptsq' },
    ],
  },
  {
    id: 'knowledge',
    label: 'Knowledge',
    icon: BookOpen,
    path: '/knowledge',
    children: [
      { id: 'know-sop', label: 'SOP', icon: FileText, path: '/knowledge/sop' },
      { id: 'know-faq', label: 'FAQ', icon: BookOpen, path: '/knowledge/faq' },
      { id: 'know-template', label: '템플릿', icon: FileText, path: '/knowledge/template' },
    ],
  },
  {
    id: 'admin',
    label: 'Admin',
    icon: Settings,
    path: '/admin',
    children: [
      { id: 'admin-status', label: '상태값 관리', icon: Settings, path: '/admin/status' },
      { id: 'admin-users', label: '사용자/권한 구조', icon: Users, path: '/admin/users' },
      { id: 'admin-logs', label: '로그/설정', icon: Activity, path: '/admin/logs' },
    ],
  },
];
