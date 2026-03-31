import { useParams, useNavigate } from 'react-router-dom';
import { ChevronRight, AlertCircle, Clock, FileWarning } from 'lucide-react';
import SalesTab from './SalesTab';
import TechTab from './TechTab';
import NoticeTab from './NoticeTab';
import ConfirmQueueTab from './ConfirmQueueTab';
import DelayedQueueTab from './DelayedQueueTab';
import ExceptionQueueTab from './ExceptionQueueTab';
import { salesCases, techInquiries, noticeBids } from '@/data/mock';

export default function IntakeHub() {
  const params = useParams();
  const nav = useNavigate();
  const subPath = params['*'] || 'sales';
  const activeTab = subPath;

  const confirmCount = techInquiries.filter(c => c.status === '공고문확인필요').length + noticeBids.filter(c => c.noticeStatus === '확인필요').length;
  const delayedCount = salesCases.filter(c => c.status === '누락/지연').length + techInquiries.filter(c => c.status === '누락/지연').length + noticeBids.filter(c => c.noticeStatus === '누락/지연').length;
  const exceptionCount = salesCases.filter(c => c.status === '예외').length + techInquiries.filter(c => c.status === '예외').length + noticeBids.filter(c => ['예외', '타공법낙찰', '공고취소'].includes(c.noticeStatus)).length;

  const techLinked = techInquiries.filter(c => c.linkedNoticeId).length;
  const noticeLanded = noticeBids.filter(c => c.noticeStatus === '낙찰').length;
  const convertWait = noticeBids.filter(c => c.noticeStatus === '낙찰' && !c.linkedProjectId).length;

  const flowStages = [
    { label: '영업/인바운드', count: salesCases.filter(c => !['종료'].includes(c.status)).length, delayed: salesCases.filter(c => c.status === '누락/지연').length, color: '#3b82f6', conv: '' },
    { label: '기술문의', count: techInquiries.filter(c => !['종료'].includes(c.status)).length, delayed: techInquiries.filter(c => c.status === '누락/지연').length, color: '#6366f1', conv: `→공고 ${techLinked}건` },
    { label: '공고/입찰', count: noticeBids.filter(c => !['낙찰','유찰','공고취소','타공법낙찰'].includes(c.noticeStatus)).length, delayed: noticeBids.filter(c => c.noticeStatus === '누락/지연').length, color: '#8b5cf6', conv: `낙찰 ${noticeLanded}건` },
    { label: '현장전환 대기', count: convertWait, delayed: 0, color: '#10b981', conv: '' },
  ];

  const normalTabs = [
    { id: 'sales', label: '영업/인바운드', count: salesCases.length },
    { id: 'tech', label: '기술문의', count: techInquiries.length },
    { id: 'notice', label: '공고문/입찰', count: noticeBids.length },
  ];

  const alertTabs = [
    { id: 'confirm', label: '확인필요', count: confirmCount, icon: AlertCircle, color: '#b45309', bg: '#fffbeb' },
    { id: 'delayed', label: '누락/지연', count: delayedCount, icon: Clock, color: '#991b1b', bg: '#fef2f2' },
    { id: 'exception', label: '예외처리', count: exceptionCount, icon: FileWarning, color: '#9a3412', bg: '#fff7ed' },
  ];

  return (
    <div className="space-y-3 animate-fade-in">
      <div>
        <h1 className="text-[18px] font-bold" style={{ color: '#1e293b' }}>Intake Hub</h1>
        <p className="text-[12px]" style={{ color: '#94a3b8' }}>영업본부 모든 시작 건 접수/분류/관리</p>
      </div>

      {/* ===== DARK BLOCK: Pipeline + Cross Queue ===== */}
      <div className="rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(160deg, #0f172a 0%, #1e293b 100%)' }}>
        {/* Pipeline */}
        <div className="px-4 pt-3 pb-2.5">
          <p className="text-[10px] font-bold mb-2 uppercase tracking-wider" style={{ color: '#64748b' }}>접수 흐름 관제 — Flow Overview</p>
          <div className="flex items-center gap-1">
            {flowStages.map((s, i) => (
              <div key={i} className="flex items-center flex-1 min-w-0">
                <div className="flex-1 px-3 py-2.5 rounded-xl text-center" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p className="text-[10px] font-bold" style={{ color: s.color }}>{s.label}</p>
                  <p className="text-[24px] font-black leading-tight text-white">{s.count}</p>
                  <div className="flex items-center justify-center gap-1.5 mt-0.5">
                    {s.delayed > 0 && <span className="text-[8px] font-bold px-1 rounded" style={{ background: 'rgba(248,113,113,0.2)', color: '#fca5a5' }}>지연 {s.delayed}</span>}
                    {s.conv && <span className="text-[8px] font-bold" style={{ color: '#34d399' }}>{s.conv}</span>}
                  </div>
                </div>
                {i < flowStages.length - 1 && <ChevronRight size={11} style={{ color: '#475569' }} className="mx-0.5 shrink-0" />}
              </div>
            ))}
          </div>
        </div>
        {/* Cross Queue */}
        <div className="px-4 pb-3 flex gap-2">
          {alertTabs.map(t => {
            const Icon = t.icon;
            const isAct = activeTab === t.id;
            return (
              <button key={t.id} onClick={() => nav(`/intake/${t.id}`)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all flex-1"
                style={{
                  background: isAct ? `${t.color}20` : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${isAct ? t.color + '40' : 'rgba(255,255,255,0.06)'}`,
                  color: t.color === '#b45309' ? '#fbbf24' : t.color === '#991b1b' ? '#f87171' : '#c084fc',
                }}>
                <Icon size={14} />
                <span className="text-[10px] font-bold">{t.label}</span>
                <span className="text-[15px] font-black ml-auto">{t.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ===== TIER 3: Tabs (Normal flow left, alert tabs already above) ===== */}
      <div className="flex gap-0" style={{ borderBottom: '2px solid #e5e7eb' }}>
        {normalTabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button key={tab.id} onClick={() => nav(`/intake/${tab.id}`)}
              className="px-4 py-2 text-[12.5px] font-semibold whitespace-nowrap transition-all"
              style={{
                color: isActive ? '#4f46e5' : '#64748b',
                borderBottom: isActive ? '2px solid #4f46e5' : '2px solid transparent',
                marginBottom: '-2px',
              }}>
              {tab.label}
              <span className="ml-1.5 px-1.5 py-[1px] text-[10px] rounded-md font-bold"
                style={{ background: isActive ? '#eef2ff' : '#f1f5f9', color: isActive ? '#4f46e5' : '#64748b' }}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div>
        {activeTab === 'sales' && <SalesTab />}
        {activeTab === 'tech' && <TechTab />}
        {activeTab === 'notice' && <NoticeTab />}
        {activeTab === 'confirm' && <ConfirmQueueTab />}
        {activeTab === 'delayed' && <DelayedQueueTab />}
        {activeTab === 'exception' && <ExceptionQueueTab />}
      </div>
    </div>
  );
}
