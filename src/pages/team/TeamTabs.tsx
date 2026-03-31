import { useParams, useNavigate } from 'react-router-dom';
import TabBar from '@/components/common/TabBar';
import StatusBadge from '@/components/common/StatusBadge';
import TeamBadge from '@/components/common/TeamBadge';
import DataTable, { Column } from '@/components/common/DataTable';
import { salesCases, techInquiries, noticeBids, projects, workPackages, aftercares, inspections, settlements, getUserById, getUsersByTeam } from '@/data/mock';
import { TeamType } from '@/types';

const TEAM_MAP: Record<string, { team: TeamType; label: string; role: string }> = {
  'svc1': { team: '서비스운영1', label: '서비스운영1', role: '예외/외근/현장 고난도 지원 허브 + 사후관리 현장 실무 실행' },
  'svc2': { team: '서비스운영2', label: '서비스운영2', role: 'B2B/계약/정산/미수금/공고문 운영 축 + 사후관리 시스템 구축/기준 관리' },
  'svc3': { team: '서비스운영3', label: '서비스운영3', role: '인바운드/B2C/영업지원 + 현장운영 PMO 관제 + 향후 사후관리 운영관제' },
  'design': { team: '설계적산팀', label: '설계적산팀', role: '설계와 적산이 통합된 생산 허브' },
  'aptsq': { team: '아파트스퀘어', label: '아파트스퀘어', role: '감리/점검/검수/현장확인/품질체크 중심 조직' },
};

export default function TeamTabs() {
  const { teamId = 'svc1' } = useParams();
  const navigate = useNavigate();
  const config = TEAM_MAP[teamId] || TEAM_MAP['svc1'];

  const tabs = Object.entries(TEAM_MAP).map(([id, cfg]) => ({
    id, label: cfg.label,
  }));

  const members = getUsersByTeam(config.team);

  // Gather team-specific data
  const teamSales = salesCases.filter(c => c.assignedTeam === config.team);
  const teamTech = techInquiries.filter(c => c.assignedTeam === config.team);
  const teamWp = workPackages.filter(wp => wp.ownerTeam === config.team);
  const teamAftercareField = aftercares.filter(a => a.fieldOwnerTeam === config.team);
  const teamAftercareSystem = aftercares.filter(a => a.systemOwnerTeam === config.team);
  const teamInspections = inspections.filter(i => i.assignedTeam === config.team);
  const teamProjects = projects.filter(p => p.pmTeam === config.team || p.ownerTeam === config.team);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-[18px] font-bold" style={{ color: '#1e293b' }}>Team Tabs</h1>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-[12px]" style={{ color: '#94a3b8' }}>공통 데이터의 팀별 필터링된 실행 화면</p>
          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ background: '#eef2ff', color: '#6366f1' }}>FILTERED VIEW — 동일 DB, 팀별 관점</span>
        </div>
      </div>
      <TabBar tabs={tabs} activeTab={teamId} onChange={(id) => navigate(`/team/${id}`)} />

      {/* Team Header */}
      <div className="os-card p-4">
        <div className="flex items-center gap-3 mb-2">
          <TeamBadge team={config.team} />
          <h2 className="text-lg font-bold text-gray-900">{config.label}</h2>
        </div>
        <p className="text-sm text-gray-600">{config.role}</p>
        <div className="flex gap-2 mt-3">
          {members.map(m => (
            <span key={m.id} className="text-xs bg-gray-100 px-2 py-1 rounded">{m.name} ({m.title})</span>
          ))}
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="os-card p-3 text-center">
          <p className="text-xs text-gray-500">영업/인바운드</p>
          <p className="text-xl font-bold text-blue-600">{teamSales.length}</p>
        </div>
        <div className="os-card p-3 text-center">
          <p className="text-xs text-gray-500">기술문의</p>
          <p className="text-xl font-bold text-indigo-600">{teamTech.length}</p>
        </div>
        <div className="os-card p-3 text-center">
          <p className="text-xs text-gray-500">현장/WP</p>
          <p className="text-xl font-bold text-emerald-600">{teamProjects.length} / {teamWp.length}</p>
        </div>
        <div className="os-card p-3 text-center">
          <p className="text-xs text-gray-500">감리/점검</p>
          <p className="text-xl font-bold text-purple-600">{teamInspections.length}</p>
        </div>
        <div className="os-card p-3 text-center">
          <p className="text-xs text-gray-500">사후관리</p>
          <p className="text-xl font-bold text-teal-600">{teamAftercareField.length + teamAftercareSystem.length}</p>
        </div>
      </div>

      {/* Team-specific content */}
      {teamId === 'design' && <DesignTeamView />}
      {teamId === 'aptsq' && <AptSquareView />}
      {teamId !== 'design' && teamId !== 'aptsq' && (
        <GeneralTeamView
          sales={teamSales}
          tech={teamTech}
          wps={teamWp}
          aftercareField={teamAftercareField}
          aftercareSystem={teamAftercareSystem}
          projectList={teamProjects}
        />
      )}
    </div>
  );
}

function GeneralTeamView({ sales, tech, wps, aftercareField, aftercareSystem, projectList }: any) {
  return (
    <div className="space-y-4">
      {sales.length > 0 && (
        <Section title={`영업/인바운드 (${sales.length})`}>
          {sales.map((c: any) => (
            <MiniCard key={c.id} title={c.title} sub={`${c.caseNo} · ${c.customerName}`} status={c.status} />
          ))}
        </Section>
      )}
      {tech.length > 0 && (
        <Section title={`기술문의 (${tech.length})`}>
          {tech.map((c: any) => (
            <MiniCard key={c.id} title={c.apartmentName} sub={`${c.inquiryNo} · ${c.workType1}`} status={c.status} />
          ))}
        </Section>
      )}
      {projectList.length > 0 && (
        <Section title={`관련 현장 (${projectList.length})`}>
          {projectList.map((p: any) => (
            <MiniCard key={p.id} title={p.apartmentName} sub={`${p.projectNo} · ${p.region}`} status={p.projectStatus} />
          ))}
        </Section>
      )}
      {wps.length > 0 && (
        <Section title={`Work Packages (${wps.length})`}>
          {wps.map((wp: any) => (
            <MiniCard key={wp.id} title={wp.packageName} sub={`${wp.workCategory} · ${wp.operationMode}`} status={wp.status} />
          ))}
        </Section>
      )}
      {(aftercareField.length > 0 || aftercareSystem.length > 0) && (
        <Section title={`사후관리 (${aftercareField.length + aftercareSystem.length})`}>
          {[...aftercareField, ...aftercareSystem].map((a: any) => (
            <MiniCard key={a.id} title={a.aftercareType} sub={`${a.actionStatus}`} status={a.issueStatus} />
          ))}
        </Section>
      )}
    </div>
  );
}

function DesignTeamView() {
  const teamTech = techInquiries.filter(c => c.assignedTeam === '설계적산팀');
  const stages = ['접수', '기술검토중', '공고문확인필요', '공고문매칭완료', '후속진행중'];

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
        <p className="text-sm text-amber-800"><span className="font-semibold">설계적산팀 워크플로우:</span> 요청 → 검토 → 작업중 → 검수 → 완료</p>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {stages.map(stage => {
          const items = teamTech.filter(t => t.status === stage);
          return (
            <div key={stage} className="os-card p-3 min-h-[200px]">
              <div className="flex items-center justify-between mb-2">
                <StatusBadge status={stage} />
                <span className="text-xs font-bold text-gray-500">{items.length}</span>
              </div>
              <div className="space-y-2">
                {items.map(item => (
                  <div key={item.id} className="bg-gray-50 rounded p-2 text-xs">
                    <p className="font-medium text-gray-900">{item.apartmentName}</p>
                    <p className="text-gray-500">{item.workType1}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AptSquareView() {
  const teamInsp = inspections.filter(i => i.assignedTeam === '아파트스퀘어');

  return (
    <div className="space-y-4">
      <div className="bg-rose-50 border border-rose-200 rounded-lg p-3">
        <p className="text-sm text-rose-800"><span className="font-semibold">아파트스퀘어:</span> 감리/현장점검/검수/현장확인/품질체크 중심 조직</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {teamInsp.map(ins => {
          const proj = projects.find(p => p.id === ins.projectId);
          return (
            <div key={ins.id} className="os-card p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{ins.inspectionType}</p>
                  <p className="text-xs text-gray-500">{proj?.apartmentName} · {ins.inspectionStage}</p>
                </div>
                <StatusBadge status={ins.status} />
              </div>
              <div className="text-xs text-gray-600 space-y-1">
                <p>예정일: {ins.plannedDate}</p>
                <p>담당: {getUserById(ins.assigneeId)?.name}</p>
                {ins.issueFlag && <p className="text-red-600 font-semibold">이슈 발견: {ins.resultSummary}</p>}
                {ins.nextAction && <p className="text-blue-700">다음: {ins.nextAction}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="os-card p-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">{children}</div>
    </div>
  );
}

function MiniCard({ title, sub, status }: { title: string; sub: string; status: string }) {
  // Extract ID (e.g. SAL-2026-001, TECH-2026-001, PRJ-2026-001) from sub
  const idMatch = sub.match(/(SAL|TECH|NOT|PRJ|WP|AC)-[\d-]+/);
  return (
    <div className="border border-gray-100 rounded-lg p-2.5 hover:bg-gray-50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-semibold truncate" style={{ color: '#1e293b' }}>{title}</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            {idMatch && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded" style={{ background: '#eef2ff', color: '#4f46e5' }}>{idMatch[0]}</span>}
            <p className="text-[10px] truncate" style={{ color: '#94a3b8' }}>{sub.replace(idMatch?.[0] || '', '').replace(' · ', '').trim()}</p>
          </div>
        </div>
        <StatusBadge status={status} />
      </div>
    </div>
  );
}
