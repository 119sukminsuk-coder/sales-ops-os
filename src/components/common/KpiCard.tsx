import { LucideIcon } from 'lucide-react';

interface KpiCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  color?: string;
  trend?: string;
  onClick?: () => void;
}

export default function KpiCard({ title, value, icon: Icon, color = 'text-blue-600', trend, onClick }: KpiCardProps) {
  return (
    <div
      className={`os-card px-3.5 py-3 ${onClick ? 'os-card-clickable' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="os-stat-label truncate">{title}</p>
          <p className={`os-stat-value mt-0.5 ${color}`}>{value}</p>
          {trend && <p className="text-[10px] mt-0.5" style={{ color: '#94a3b8' }}>{trend}</p>}
        </div>
        <div className={`p-1.5 rounded-lg shrink-0 ${color}`} style={{ background: '#f8f9fb' }}>
          <Icon size={16} />
        </div>
      </div>
    </div>
  );
}
