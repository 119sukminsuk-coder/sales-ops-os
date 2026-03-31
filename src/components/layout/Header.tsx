import { Search, Bell, Settings, ChevronDown, Menu, Hexagon } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const VIEWS = [
  { id: 'hq', label: '본부 공통 뷰', desc: '전체 흐름 관제', color: '#6366f1' },
  { id: 'svc1', label: '서비스운영1', desc: '예외/외근/현장지원', color: '#3b82f6', path: '/team/svc1' },
  { id: 'svc2', label: '서비스운영2', desc: 'B2B/계약/정산', color: '#10b981', path: '/team/svc2' },
  { id: 'svc3', label: '서비스운영3', desc: '인바운드/PMO', color: '#8b5cf6', path: '/team/svc3' },
  { id: 'design', label: '설계적산팀', desc: '설계/적산 생산', color: '#f59e0b', path: '/team/design' },
  { id: 'aptsq', label: '아파트스퀘어', desc: '감리/점검/검수', color: '#ec4899', path: '/team/aptsq' },
];

interface HeaderProps {
  onMenuClick?: () => void;
  isMobile?: boolean;
}

export default function Header({ onMenuClick, isMobile }: HeaderProps) {
  const [search, setSearch] = useState('');
  const [viewOpen, setViewOpen] = useState(false);
  const [activeView, setActiveView] = useState('hq');
  const nav = useNavigate();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setViewOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const current = VIEWS.find(v => v.id === activeView) || VIEWS[0];

  return (
    <header className="h-12 bg-white flex items-center gap-2 px-3 lg:px-5 shrink-0" style={{ borderBottom: '1px solid var(--border)' }}>
      {/* Mobile hamburger */}
      {isMobile && (
        <button onClick={onMenuClick} className="p-2 rounded-lg" style={{ color: '#64748b' }}>
          <Menu size={20} />
        </button>
      )}

      {/* Mobile: logo */}
      {isMobile && (
        <div className="flex items-center gap-1.5 mr-1" onClick={() => nav('/')}>
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#6366f1,#4f46e5)' }}>
            <Hexagon size={11} className="text-white" />
          </div>
          <span className="text-[11px] font-bold" style={{ color: '#1e293b' }}>영업본부 OS</span>
        </div>
      )}

      {/* Context Switcher — hide on small mobile */}
      {!isMobile && (
        <div ref={ref} className="relative shrink-0">
          <button onClick={() => setViewOpen(!viewOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all hover:shadow-sm"
            style={{ border: '1px solid var(--border)', background: '#fafbfc' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: current.color }} />
            <span className="text-[12px] font-bold" style={{ color: '#1e293b' }}>{current.label}</span>
            <ChevronDown size={13} style={{ color: '#94a3b8' }} />
          </button>
          {viewOpen && (
            <div className="absolute top-full left-0 mt-1.5 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-1.5 z-50 animate-fade-in">
              <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider" style={{ color: '#94a3b8' }}>뷰 전환</p>
              {VIEWS.map(v => (
                <button key={v.id} onClick={() => { setActiveView(v.id); setViewOpen(false); if (v.path) nav(v.path); else nav('/'); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-gray-50 transition-colors"
                  style={{ background: v.id === activeView ? '#f8f9fb' : 'transparent' }}>
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: v.color }} />
                  <div className="text-left">
                    <p className="text-[12px] font-semibold" style={{ color: '#1e293b' }}>{v.label}</p>
                    <p className="text-[10px]" style={{ color: '#94a3b8' }}>{v.desc}</p>
                  </div>
                  {v.id === activeView && <span className="ml-auto text-[10px] font-bold" style={{ color: v.color }}>●</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Search */}
      <div className="flex-1 min-w-0 max-w-lg">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94a3b8' }} />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder={isMobile ? "검색..." : "건번호, 현장명, 고객사, 담당자 통합검색..."}
            className="w-full pl-9 pr-3 py-1.5 text-[12px] rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all"
            style={{ border: '1px solid var(--border)', background: '#f8f9fb' }} />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-1 ml-auto shrink-0">
        {!isMobile && <span className="text-[11px] font-medium mr-1" style={{ color: '#94a3b8' }}>2026.03.25</span>}
        <button className="relative p-1.5 rounded-lg" style={{ color: '#64748b' }}>
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>
        {!isMobile && (
          <button onClick={() => nav('/admin')} className="p-1.5 rounded-lg" style={{ color: '#64748b' }}>
            <Settings size={16} />
          </button>
        )}
      </div>
    </header>
  );
}
