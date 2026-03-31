import { STATUS_COLORS, RISK_COLORS, PRIORITY_COLORS } from '@/data/constants/statuses';

interface StatusBadgeProps {
  status: string;
  type?: 'status' | 'risk' | 'priority';
  size?: 'sm' | 'md';
  dot?: boolean;
}

export default function StatusBadge({ status, type = 'status', size = 'sm', dot }: StatusBadgeProps) {
  const colorMap = type === 'risk' ? RISK_COLORS : type === 'priority' ? PRIORITY_COLORS : STATUS_COLORS;
  const color = colorMap[status] || 'bg-gray-100 text-gray-600';
  const sizeClass = size === 'sm' ? 'text-[11px] px-2 py-[2px]' : 'text-xs px-2.5 py-[3px]';

  if (dot) {
    const dotColor = color.includes('red') ? 'bg-red-500' : color.includes('amber') || color.includes('yellow') ? 'bg-amber-500' : color.includes('green') || color.includes('emerald') ? 'bg-emerald-500' : color.includes('blue') ? 'bg-blue-500' : color.includes('purple') || color.includes('violet') ? 'bg-purple-500' : 'bg-gray-400';
    return (
      <span className="inline-flex items-center gap-1 whitespace-nowrap">
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
        <span className="text-[11px] text-gray-700 font-medium">{status}</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center rounded-md font-semibold whitespace-nowrap ${color} ${sizeClass}`} style={{ letterSpacing: '-0.2px' }}>
      {status}
    </span>
  );
}
