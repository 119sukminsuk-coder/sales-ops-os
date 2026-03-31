interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface TabBarProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
}

export default function TabBar({ tabs, activeTab, onChange }: TabBarProps) {
  return (
    <div className="flex overflow-x-auto" style={{ borderBottom: '2px solid #e5e7eb' }}>
      {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className="px-3.5 py-2 text-[12.5px] font-medium whitespace-nowrap transition-all relative"
            style={{
              color: isActive ? '#4f46e5' : '#64748b',
              borderBottom: isActive ? '2px solid #4f46e5' : '2px solid transparent',
              marginBottom: '-2px',
            }}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className="ml-1.5 px-1.5 py-[1px] text-[10px] rounded-md font-semibold"
                style={{
                  background: isActive ? '#eef2ff' : '#f1f5f9',
                  color: isActive ? '#4f46e5' : '#64748b',
                }}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
