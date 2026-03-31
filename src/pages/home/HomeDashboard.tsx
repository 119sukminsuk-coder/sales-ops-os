import { useNavigate } from 'react-router-dom';
import {
  FileText, Target, AlertCircle, Clock, FileWarning,
  Building2, AlertTriangle, CreditCard, ShieldCheck,
  TrendingUp, Activity, ChevronRight, Zap, Inbox, ArrowRight
} from 'lucide-react';
import StatusBadge from '@/components/common/StatusBadge';
import TeamBadge from '@/components/common/TeamBadge';
import { salesCases, techInquiries, noticeBids, projects, inspections, settlements, aftercares, activityLogs, getUserById } from '@/data/mock';

export default function HomeDashboard() {
  const nav = useNavigate();

  const salesActive = salesCases.filter(c => !['종료'].includes(c.status)).length;
  const techActive = techInquiries.filter(c => !['종료'].includes(c.status)).length;
  const noticeActive = noticeBids.filter(c => !['낙찰','유찰','공고취소','타공법낙찰'].includes(c.noticeStatus)).length;
  const convertWait = noticeBids.filter(c => c.noticeStatus === '낙찰' && !c.linkedProjectId).length;
  const activePrj = projects.filter(p => ['진행중','착공준비','일정확정'].includes(p.projectStatus)).length;
  const delayedPrj = projects.filter(p => p.projectStatus === '지연관리').length;
  const confirmNeeded = techInquiries.filter(c => c.status === '공고문확인필요').length + noticeBids.filter(c => c.noticeStatus === '확인필요').length;
  const delayed = salesCases.filter(c => c.status === '누락/지연').length + techInquiries.filter(c => c.status === '누락/지연').length + noticeBids.filter(c => c.noticeStatus === '누락/지연').length;
  const exceptions = salesCases.filter(c => c.status === '예외').length + techInquiries.filter(c => c.status === '예외').length + noticeBids.filter(c => ['예외','타공법낙찰'].includes(c.noticeStatus)).length;
  const totalAR = settlements.reduce((s,v) => s + v.receivableAmount, 0);
  const settlementRisk = settlements.filter(s => ['미수금','장기연체'].includes(s.settlementStatus)).length;
  const aftercareCount = aftercares.filter(a => a.issueStatus !== '종료').length;
  const inspIssues = inspections.filter(i => i.issueFlag);
  const techLinked = techInquiries.filter(c => c.linkedNoticeId).length;
  const noticeLanded = noticeBids.filter(c => c.noticeStatus === '낙찰').length;

  const steps = [
    { label: '영업/인바운드', val: salesActive, delayed: salesCases.filter(c=>c.status==='누락/지연').length, color: '#3b82f6', path: '/intake/sales' },
    { label: '기술문의', val: techActive, delayed: techInquiries.filter(c=>c.status==='누락/지연').length, color: '#a78bfa', conv: `${techLinked}건→공고`, path: '/intake/tech' },
    { label: '공고/입찰', val: noticeActive, delayed: noticeBids.filter(c=>c.noticeStatus==='누락/지연').length, color: '#60a5fa', conv: `${noticeLanded}건 낙찰`, path: '/intake/notice' },
    { label: '현장전환대기', val: convertWait, delayed: 0, color: '#34d399', path: '/opportunity/convert' },
    { label: '현장운영', val: activePrj, delayed: delayedPrj, color: '#818cf8', path: '/project/active' },
  ];

  const risks = [
    { label: '확인필요', val: confirmNeeded, color: '#fbbf24', path: '/intake/confirm' },
    { label: '누락·지연', val: delayed, color: '#f87171', path: '/intake/delayed' },
    { label: '예외처리', val: exceptions, color: '#c084fc', path: '/intake/exception' },
    { label: '현장대기', val: convertWait, color: '#34d399', path: '/opportunity/convert' },
  ];

  const urgents = [
    { type: '지연', text: '잠실 트리지움 자재 수급 2주 지연', team: '서비스운영2', path: '/project', sev: 'h' },
    { type: '감리', text: '위례 자이 POUR공법 두께 미달', team: '아파트스퀘어', path: '/project/inspect', sev: 'h' },
    { type: '미수금', text: '일산 킨텍스 자이 25일 연체', team: '서비스운영2', path: '/finance/ar', sev: 'h' },
    { type: '누락', text: '마포 프레스티지자이 응답 누락', team: '서비스운영3', path: '/intake/delayed', sev: 'm' },
    { type: '기상', text: '세종 가온마을 기상악화 공정 지연', team: '서비스운영2', path: '/project/delayed', sev: 'm' },
  ];

  const teamRows = [
    { team: '서비스운영3', slug: 'svc3', active: 5, urgent: 1, role: '인바운드/PMO', color: '#a78bfa' },
    { team: '설계적산팀', slug: 'design', active: 4, urgent: 1, role: '설계/적산', color: '#fbbf24' },
    { team: '서비스운영2', slug: 'svc2', active: 8, urgent: 2, role: '계약/정산', color: '#34d399' },
    { team: '서비스운영1', slug: 'svc1', active: 3, urgent: 1, role: '현장/외근', color: '#60a5fa' },
    { team: '아파트스퀘어', slug: 'aptsq', active: 6, urgent: 2, role: '감리/점검', color: '#f472b6' },
  ];

  return (
    <div className="flex flex-col gap-3 animate-fade-in" style={{ minHeight: 'calc(100vh - 80px)' }}>

      {/* ══════ 1. PIPELINE ══════ */}
      <div className="rounded-2xl" style={{ background: 'linear-gradient(160deg, #0f172a, #1e3a5f)', padding: '18px 20px 14px' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Zap size={15} style={{ color: '#93c5fd' }} />
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#93c5fd' }}>넷폼 영업 파이프라인</span>
          </div>
          <span className="text-xs hidden lg:block" style={{ color: '#475569' }}>접수 → 검토 → 입찰 → 전환 → 현장</span>
        </div>
        <div className="grid grid-cols-3 lg:grid-cols-5 gap-2">
          {steps.map((s, i) => (
            <button key={i} onClick={() => nav(s.path)} className="rounded-xl px-3 py-3 text-center transition-all cursor-pointer"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <p className="text-xs font-bold truncate" style={{ color: s.color }}>{s.label}</p>
              <p className="text-3xl font-black text-white leading-none my-1">{s.val}</p>
              <div className="flex items-center justify-center gap-1.5 flex-wrap">
                {s.delayed > 0 && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: 'rgba(248,113,113,0.2)', color: '#fca5a5' }}>지연 {s.delayed}</span>}
                {s.conv && <span className="text-[10px] font-bold" style={{ color: '#34d399' }}>{s.conv}</span>}
              </div>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mt-3">
          {risks.map((r, i) => (
            <button key={i} onClick={() => nav(r.path)} className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all"
              style={{ background: `${r.color}15`, border: `1px solid ${r.color}30` }}>
              <span className="w-2 h-2 rounded-full" style={{ background: r.color }} />
              <span className="text-xs font-semibold" style={{ color: r.color }}>{r.label}</span>
              <span className="text-base font-black ml-auto" style={{ color: r.color }}>{r.val}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ══════ 2. INTAKE CTA ══════ */}
      <button onClick={() => nav('/intake/sales')} className="w-full rounded-xl px-5 py-3 flex items-center gap-3 transition-all hover:shadow-lg"
        style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)' }}>
        <Inbox size={20} className="text-white/80" />
        <div className="text-left flex-1">
          <p className="text-sm font-bold text-white">Intake & Routing Hub</p>
          <p className="text-xs text-white/70">모든 업무의 시작점 — 접수·분류·라우팅 엔진</p>
        </div>
        <ArrowRight size={18} className="text-white/60" />
      </button>

      {/* ══════ 3. KPI 4열 ══════ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiBox accent="#3b82f6" icon={Inbox} label="통합 활성 건" val={salesActive + techActive + noticeActive} sub={`오늘 신규 +${salesCases.filter(c=>c.createdAt==='2026-03-25').length}`} onClick={() => nav('/intake/sales')} />
        <KpiBox accent="#ef4444" icon={AlertTriangle} label="긴급 처리" val={urgents.filter(u=>u.sev==='h').length} sub={`누적 이슈 ${urgents.length}건`} onClick={() => nav('/intake/delayed')} />
        <KpiBox accent="#f59e0b" icon={CreditCard} label="미수금" val={`${(totalAR/100000000).toFixed(1)}억`} sub={`위험 ${settlementRisk}건`} onClick={() => nav('/finance/ar')} />
        <KpiBox accent="#10b981" icon={Building2} label="진행 현장" val={activePrj} sub={`지연 ${delayedPrj} · 감리 ${inspections.filter(i=>['예정','진행중'].includes(i.status)).length}`} onClick={() => nav('/project/active')} />
      </div>

      {/* ══════ 4. BOTTOM 3열 (4:5:3 비율) ══════ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3 flex-1">

        {/* COL 1: 긴급 이슈 (4/12) */}
        <div className="os-card p-4 flex flex-col lg:col-span-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={16} style={{ color: '#ef4444' }} />
            <span className="text-[15px] font-bold" style={{ color: '#1e293b' }}>긴급 이슈</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded ml-auto" style={{ background: '#fef2f2', color: '#ef4444' }}>{urgents.length}</span>
          </div>
          <div className="space-y-2 flex-1">
            {urgents.map((u, i) => (
              <div key={i} onClick={() => nav(u.path)} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg cursor-pointer transition-all"
                style={{ border: '1px solid #f0f1f3', background: u.sev === 'h' ? '#fffbfb' : '#fff' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = '#fca5a5')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = '#f0f1f3')}>
                <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${u.sev === 'h' ? 'bg-red-500' : 'bg-amber-400'}`} />
                <span className="text-[13px] font-semibold flex-1 truncate" style={{ color: '#1e293b' }}>{u.text}</span>
                <StatusBadge status={u.type} />
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3" style={{ borderTop: '1px solid #f0f1f3' }}>
            <p className="text-xs font-bold mb-2" style={{ color: '#ef4444' }}>감리 이슈 현장</p>
            {inspIssues.slice(0,2).map(ins => {
              const p = projects.find(x => x.id === ins.projectId);
              return (
                <div key={ins.id} className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs mb-1.5" style={{ background: '#fef2f2' }}>
                  <span className="font-bold" style={{ color: '#1e293b' }}>{p?.apartmentName}</span>
                  <span style={{ color: '#64748b' }}>{ins.inspectionType}</span>
                  <div className="ml-auto"><StatusBadge status={ins.status} /></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* COL 2: 팀별 현황 (5/12) */}
        <div className="os-card p-4 flex flex-col lg:col-span-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[15px] font-bold" style={{ color: '#1e293b' }}>팀별 현황</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full ml-auto" style={{ background: '#eef2ff', color: '#6366f1' }}>HANDOFF</span>
          </div>
          <table className="w-full flex-1">
            <thead>
              <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                {['팀','활성','긴급','역할'].map((h,i) => (
                  <th key={i} className="text-left text-xs font-semibold py-1.5 px-2" style={{ color: '#94a3b8' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {teamRows.map(t => (
                <tr key={t.team} className="cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => nav(`/team/${t.slug}`)}
                  style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td className="py-2 px-2"><TeamBadge team={t.team} /></td>
                  <td className="py-2.5 px-2 text-sm font-black" style={{ color: t.color }}>{t.active}</td>
                  <td className="py-2 px-2">
                    {t.urgent > 0 ? <span className="text-xs font-bold px-1.5 py-0.5 rounded" style={{ background: '#fef2f2', color: '#ef4444' }}>{t.urgent}</span> : <span style={{ color: '#d1d5db' }}>—</span>}
                  </td>
                  <td className="py-2.5 px-2 text-xs" style={{ color: '#64748b' }}>{t.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 pt-3" style={{ borderTop: '1px solid #f0f1f3' }}>
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: '낙찰', val: noticeLanded, color: '#10b981' },
                { label: '진행중', val: noticeActive, color: '#3b82f6' },
                { label: '유찰', val: noticeBids.filter(c=>c.noticeStatus==='유찰').length, color: '#ef4444' },
                { label: '확인필요', val: noticeBids.filter(c=>c.noticeStatus==='확인필요').length, color: '#f59e0b' },
              ].map((c,i) => (
                <div key={i} className="text-center py-1.5 rounded-lg" style={{ background: `${c.color}08` }}>
                  <p className="text-lg font-black" style={{ color: c.color }}>{c.val}</p>
                  <p className="text-[10px] font-medium" style={{ color: '#94a3b8' }}>{c.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* COL 3: 최근 활동 (3/12) */}
        <div className="os-card p-4 flex flex-col lg:col-span-3">
          <div className="flex items-center gap-2 mb-3">
            <Activity size={16} style={{ color: '#64748b' }} />
            <span className="text-[15px] font-bold" style={{ color: '#1e293b' }}>최근 활동</span>
          </div>
          <div className="space-y-1 flex-1">
            {activityLogs.slice(0,8).map(log => {
              const a = getUserById(log.actorId);
              const tc = log.actionType.includes('긴급') || log.actionType.includes('미수금') || log.actionType.includes('이슈') ? '#ef4444' : log.actionType.includes('지연') || log.actionType.includes('누락') ? '#f59e0b' : log.actionType.includes('낙찰') || log.actionType.includes('완료') ? '#10b981' : '#6366f1';
              return (
                <div key={log.id} className="flex items-start gap-2.5 py-2" style={{ borderBottom: '1px solid #f8f9fb' }}>
                  <span className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: tc }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] leading-relaxed line-clamp-1" style={{ color: '#334155' }}>{log.message}</p>
                    <p className="text-[11px] mt-0.5" style={{ color: '#94a3b8' }}>{a?.name} · {new Date(log.createdAt).toLocaleDateString('ko-KR',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiBox({ accent, icon: Icon, label, val, sub, onClick }: any) {
  return (
    <button onClick={onClick} className="os-card p-4 text-left transition-all hover:shadow-md relative overflow-hidden"
      style={{ borderTop: `3px solid ${accent}` }}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-3xl font-black leading-none" style={{ color: accent }}>{val}</p>
          <p className="text-sm font-semibold mt-1.5" style={{ color: '#1e293b' }}>{label}</p>
          <p className="text-xs mt-0.5" style={{ color: '#94a3b8' }}>{sub}</p>
        </div>
        <Icon size={20} style={{ color: `${accent}40` }} />
      </div>
    </button>
  );
}
