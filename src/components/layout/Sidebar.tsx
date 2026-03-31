import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, Hexagon, PanelLeftClose, PanelLeft } from 'lucide-react';
import { MENU_ITEMS, MenuItem } from '@/data/constants/menu';

interface SidebarProps { collapsed: boolean; onToggle: () => void; mobileOpen?: boolean; }

// Split menu into sections
const HUB_IDS = ['home','intake','opportunity','project','finance','aftercare'];
const TEAM_IDS = ['team'];
const UTIL_IDS = ['knowledge','admin'];

export default function Sidebar({ collapsed, onToggle, mobileOpen }: SidebarProps) {
  const isMobileMode = mobileOpen !== undefined;
  const nav = useNavigate();
  const loc = useLocation();

  // Only expand the currently active section (not all previously visited)
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    MENU_ITEMS.forEach(item => {
      if (item.children?.some(c => loc.pathname === c.path || loc.pathname.startsWith(c.path + '/'))) {
        init[item.id] = true;
      }
    });
    return init;
  });

  useEffect(() => {
    const next: Record<string, boolean> = {};
    MENU_ITEMS.forEach(item => {
      if (item.children?.some(c => loc.pathname === c.path || loc.pathname.startsWith(c.path + '/'))) {
        next[item.id] = true;
      }
    });
    setExpanded(next); // only current section open
  }, [loc.pathname]);

  const toggle = (id: string) => setExpanded(p => ({ ...p, [id]: !p[id] }));
  const isActive = (path: string) => path === '/' ? loc.pathname === '/' : loc.pathname === path || loc.pathname.startsWith(path + '/');
  const w = collapsed ? 56 : 228;

  const hubItems = MENU_ITEMS.filter(m => HUB_IDS.includes(m.id));
  const teamItems = MENU_ITEMS.filter(m => TEAM_IDS.includes(m.id));
  const utilItems = MENU_ITEMS.filter(m => UTIL_IDS.includes(m.id));

  const renderParent = (item: MenuItem) => {
    const Icon = item.icon;
    const active = isActive(item.path);
    const hasKids = !!item.children?.length;
    const isOpen = expanded[item.id];
    const isParentActive = hasKids && item.children!.some(c => isActive(c.path));

    if (collapsed) {
      return (
        <div key={item.id} className="relative group">
          <button onClick={() => nav(item.path)}
            className="w-full flex items-center justify-center p-2 rounded-lg transition-all hover:bg-white/5"
            style={{ background: active || isParentActive ? 'rgba(99,102,241,0.2)' : 'transparent', color: active || isParentActive ? '#a5b4fc' : '#64748b' }}
            title={item.label}><Icon size={18} /></button>
          <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1.5 bg-gray-900 text-white text-[11px] rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 shadow-lg">{item.label}</div>
        </div>
      );
    }

    const isBackbone = item.id === 'intake';

    return (
      <div key={item.id}>
        <button onClick={() => { if (hasKids) toggle(item.id); else nav(item.path); }}
          className="w-full flex items-center gap-2 px-2.5 py-[7px] text-[12px] rounded-lg transition-all hover:text-slate-200"
          style={{
            background: isBackbone
              ? 'linear-gradient(135deg, rgba(99,102,241,0.18), rgba(59,130,246,0.1))'
              : (active && !hasKids ? 'rgba(99,102,241,0.2)' : isParentActive ? 'rgba(255,255,255,0.04)' : 'transparent'),
            color: active || isParentActive || isBackbone ? '#c7d2fe' : '#94a3b8',
            border: isBackbone ? '1px solid rgba(99,102,241,0.2)' : '1px solid transparent',
          }}>
          <Icon size={16} className="shrink-0" />
          <span className={`flex-1 text-left truncate ${active || isParentActive || isBackbone ? 'font-semibold' : 'font-medium'}`}>{item.label}</span>
          {isBackbone && !collapsed && <span className="text-[7px] px-1 py-0.5 rounded" style={{ background: 'rgba(99,102,241,0.25)', color: '#a5b4fc' }}>CORE</span>}
          {hasKids && <span style={{ color: isParentActive ? '#818cf8' : '#475569' }}>{isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}</span>}
        </button>
        {hasKids && isOpen && (
          <div className="mt-0.5 mb-1.5 space-y-[1px]">
            {item.children!.map(child => {
              const CIcon = child.icon;
              const cActive = isActive(child.path);
              return (
                <button key={child.id} onClick={() => nav(child.path)}
                  className="w-full flex items-center gap-1.5 pl-9 pr-2 py-[5px] text-[11.5px] rounded-md transition-all hover:bg-white/5 hover:text-slate-200"
                  style={{ background: cActive ? 'rgba(99,102,241,0.15)' : 'transparent', color: cActive ? '#a5b4fc' : '#94a3b8' }}>
                  <span className={`w-1 h-1 rounded-full shrink-0 ${cActive ? 'bg-indigo-400' : 'bg-slate-600'}`} />
                  <span className={`truncate ${cActive ? 'font-semibold' : ''}`}>{child.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const Divider = ({ label }: { label: string }) => (
    collapsed ? <div className="my-2" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} /> :
    <div className="flex items-center gap-2 px-2.5 pt-3 pb-1">
      <span className="text-[9px] font-bold tracking-widest uppercase" style={{ color: '#475569' }}>{label}</span>
      <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
    </div>
  );

  // Mobile: slide drawer. Desktop: fixed sidebar.
  const sidebarStyle: React.CSSProperties = isMobileMode
    ? { width: 260, background: '#0f172a', transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)', transition: 'transform 0.25s ease' }
    : { width: w, background: '#0f172a', transition: 'width 0.2s ease' };

  return (
    <aside className="fixed left-0 top-0 bottom-0 flex flex-col z-50"
      style={sidebarStyle}>
      {/* Logo */}
      <div className="h-12 flex items-center gap-2 px-3 shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}>
          <Hexagon size={14} className="text-white" />
        </div>
        {!collapsed && (
          <div className="min-w-0 flex-1">
            <h1 className="text-[12px] font-bold text-white leading-tight">넷폼 영업본부</h1>
            <p className="text-[9px] leading-tight" style={{ color: '#64748b' }}>통합운영 OS</p>
          </div>
        )}
        <button onClick={onToggle} className="p-1 rounded transition-colors shrink-0" style={{ color: '#64748b' }}
          onMouseEnter={e => (e.currentTarget.style.color = '#94a3b8')} onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}>
          {collapsed ? <PanelLeft size={15} /> : <PanelLeftClose size={15} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-1.5">
        <Divider label="운영 허브" />
        {hubItems.map(renderParent)}
        <Divider label="팀 실행 뷰" />
        <div style={collapsed ? {} : { background: 'rgba(255,255,255,0.02)', borderRadius: 8, padding: '2px 0', margin: '0 -2px' }}>
          {teamItems.map(renderParent)}
        </div>
        <Divider label="시스템" />
        {utilItems.map(renderParent)}
      </nav>

      {/* User */}
      <div className="px-2 py-2" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className={`flex items-center gap-2 ${collapsed ? 'justify-center' : 'px-1'}`}>
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
            style={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc' }}>김</div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-slate-300 truncate">김본부장</p>
              <p className="text-[9px]" style={{ color: '#475569' }}>본부장</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
