import { User } from '@/types';

export const users: User[] = [
  { id: 'U001', name: '김본부장', team: '본부장', role: 'director', title: '본부장', active: true },
  { id: 'U002', name: '이수석', team: '서비스운영3', role: 'senior-manager', title: '수석매니저', active: true },
  { id: 'U003', name: '박영업', team: '서비스운영3', role: 'manager', title: '매니저', active: true },
  { id: 'U004', name: '정인바', team: '서비스운영3', role: 'manager', title: '매니저', active: true },
  { id: 'U005', name: '한지원', team: '서비스운영3', role: 'staff', title: '주임', active: true },
  { id: 'U006', name: '최계약', team: '서비스운영2', role: 'senior-manager', title: '수석매니저', active: true },
  { id: 'U007', name: '강정산', team: '서비스운영2', role: 'manager', title: '매니저', active: true },
  { id: 'U008', name: '윤공고', team: '서비스운영2', role: 'manager', title: '매니저', active: true },
  { id: 'U009', name: '조미수', team: '서비스운영2', role: 'staff', title: '주임', active: true },
  { id: 'U010', name: '서현장', team: '서비스운영1', role: 'senior-manager', title: '수석매니저', active: true },
  { id: 'U011', name: '임외근', team: '서비스운영1', role: 'manager', title: '매니저', active: true },
  { id: 'U012', name: '배지원', team: '서비스운영1', role: 'manager', title: '매니저', active: true },
  { id: 'U013', name: '오예외', team: '서비스운영1', role: 'staff', title: '주임', active: true },
  { id: 'U014', name: '문설계', team: '설계적산팀', role: 'senior-manager', title: '수석매니저', active: true },
  { id: 'U015', name: '황적산', team: '설계적산팀', role: 'manager', title: '매니저', active: true },
  { id: 'U016', name: '류설계', team: '설계적산팀', role: 'staff', title: '주임', active: true },
  { id: 'U017', name: '송감리', team: '아파트스퀘어', role: 'senior-manager', title: '수석매니저', active: true },
  { id: 'U018', name: '노점검', team: '아파트스퀘어', role: 'manager', title: '매니저', active: true },
  { id: 'U019', name: '하검수', team: '아파트스퀘어', role: 'manager', title: '매니저', active: true },
  { id: 'U020', name: '전품질', team: '아파트스퀘어', role: 'staff', title: '주임', active: true },
];

export const getUserById = (id: string) => users.find(u => u.id === id);
export const getUsersByTeam = (team: string) => users.filter(u => u.team === team);
